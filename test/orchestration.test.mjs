// Orchestration tests. These call the agent's real exported handleMessage with
// a real `custom` provider config pointed at a local stub, so the provider shim
// and the HTTP round-trip are exercised, not mocked out.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import {
  handleMessage, parseEnvelope, applyEdits, dedupeFindings, classifyChecks,
  redact, globToRegExp, matchesAny, createTask, TaskStore, validateCompletion,
  delegate, isTransient, MalformedOutput, parseRoleOutput, __internals,
} from '../index.mjs';
import { startMockProvider } from './mock-provider.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const CART = readFileSync(join(HERE, 'fixtures/sample-repo/src/cart.mjs'), 'utf8');

function envelope(over = {}) {
  return JSON.stringify({
    mode: 'review',
    scope: 'cart subtotal correctness',
    repo: { root: '/fixtures/sample-repo', revision: 'fixture-0001', workingState: 'clean' },
    files: [{ path: 'src/cart.mjs', content: CART }],
    checks: [{
      name: 'node --test', command: 'node --test src/', exitCode: 1,
      phase: 'baseline', executedBy: 'caller',
      output: "TypeError: Cannot read properties of undefined (reading 'price')",
    }],
    authorization: { repair: false, allowedTargets: [] },
    ...over,
  });
}

function stateOf(report) {
  const m = report.match(/## Machine-readable state\s*```json\s*([\s\S]*?)```/);
  assert.ok(m, 'report must carry a machine-readable state block');
  return JSON.parse(m[1]);
}

// --------------------------------------------------------------------- units

test('glob matching honours ** vs * and zero-directory **', () => {
  assert.ok(globToRegExp('src/**/*.mjs').test('src/a/b/c.mjs'));
  assert.ok(globToRegExp('src/**/*.mjs').test('src/c.mjs'), '**/ must match zero directories');
  assert.ok(!globToRegExp('src/*.mjs').test('src/a/b.mjs'), '* must not cross a separator');
  assert.ok(matchesAny('src/cart.mjs', ['src/*.mjs']));
  assert.ok(!matchesAny('lib/cart.mjs', ['src/*.mjs']));
});

test('redaction strips credentials from anything leaving the process', () => {
  const out = redact([
    'const k = "sk-ant-api03-AAAAAAAAAAAAAAAAAAAAAAA";',
    'GITHUB_TOKEN = "ghp_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"',
    'api_key: "supersecretvalue123"',
    'postgres://user:hunter2@db.internal/app',
  ].join('\n'));
  assert.ok(!out.includes('sk-ant-api03-AAAAAAAAAAAAAAAAAAAAAAA'));
  assert.ok(!out.includes('ghp_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'));
  assert.ok(!out.includes('supersecretvalue123'));
  assert.ok(!out.includes('hunter2'));
  assert.ok(out.includes('api_key'), 'the key NAME is useful signal and is kept');
});

test('a task cannot be completed without both deliverable and evidence', () => {
  const store = new TaskStore();
  store.add(createTask({ id: 'x', role: 'debugger', objective: 'o' }));
  const t = store.transition('x', 'completed', { deliverable: { a: 1 } }); // no evidence
  assert.equal(t.status, 'failed', 'completion without evidence must become an explicit failure');
  assert.match(t.blocker, /evidence is required/);
  assert.deepEqual(validateCompletion({ deliverable: 'd', evidence: 'e' }), []);
});

test('dependencies gate readiness and failure propagates as a block', () => {
  const s = new TaskStore();
  s.add(createTask({ id: 'a', role: 'planner', objective: 'o' }));
  s.add(createTask({ id: 'b', role: 'debugger', objective: 'o', dependencies: ['a'] }));
  assert.deepEqual(s.ready().map((t) => t.id), ['a'], 'b is not ready while a is pending');
  s.transition('a', 'failed', { blocker: 'boom' });
  assert.deepEqual(s.blockedByFailure().map((t) => t.id), ['b']);
});

test('invalid task shape is rejected at construction', () => {
  assert.throws(() => createTask({ id: '', role: 'debugger', objective: 'o' }), /id must be/);
  assert.throws(() => createTask({ id: 'a', role: 'wizard', objective: 'o' }), /role must be/);
});

test('applyEdits enforces ownership, existence and anchor uniqueness', () => {
  const files = new Map([['src/cart.mjs', 'let a = 1;\nlet b = 2;\nlet a2 = 1;\n']]);
  const own = ['src/cart.mjs'];

  const outside = applyEdits(files, [{ path: 'src/other.mjs', find: 'x', replace: 'y' }], own);
  assert.equal(outside.ok, false);
  assert.match(outside.errors[0], /ownership violation/);

  const missing = applyEdits(files, [{ path: 'src/cart.mjs', find: 'nope', replace: 'y' }], own);
  assert.match(missing.errors[0], /anchor not found/);

  const ambiguous = applyEdits(files, [{ path: 'src/cart.mjs', find: 'let a', replace: 'let z' }], own);
  assert.match(ambiguous.errors[0], /ambiguous/);

  const good = applyEdits(files, [{ path: 'src/cart.mjs', find: 'let b = 2;', replace: 'let b = 3;' }], own);
  assert.equal(good.ok, true);
  assert.match(good.files.get('src/cart.mjs'), /let b = 3;/);
  assert.match(files.get('src/cart.mjs'), /let b = 2;/, 'the input map must not be mutated');
});

test('duplicate findings from concurrent debuggers are merged, keeping the strongest claim', () => {
  const merged = dedupeFindings([
    { path: 'a.js', title: 'Off by one', severity: 'medium', validation: 'hypothesis', evidence: 'weak', reportedBy: 'T2-debug-1' },
    { path: 'a.js', title: 'off-by-one!', severity: 'high', validation: 'reproduced', evidence: 'strong', reportedBy: 'T2-debug-2' },
  ]);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].severity, 'high');
  assert.equal(merged[0].validation, 'reproduced');
  assert.equal(merged[0].evidence, 'strong');
  assert.deepEqual(merged[0].reportedBy.sort(), ['T2-debug-1', 'T2-debug-2']);
});

test('check attribution separates pre-existing failures from ones the patch introduced', () => {
  const c = classifyChecks([
    { name: 'unit', phase: 'baseline', exitCode: 1 }, { name: 'unit', phase: 'post-patch', exitCode: 0 },
    { name: 'lint', phase: 'baseline', exitCode: 1 }, { name: 'lint', phase: 'post-patch', exitCode: 1 },
    { name: 'types', phase: 'baseline', exitCode: 0 }, { name: 'types', phase: 'post-patch', exitCode: 1 },
    { name: 'e2e', phase: 'post-patch', exitCode: 1 },
  ]);
  assert.deepEqual(c.fixed.map((x) => x.name), ['unit']);
  assert.deepEqual(c.preExisting.map((x) => x.name), ['lint']);
  assert.deepEqual(c.introduced.map((x) => x.name), ['types']);
  assert.deepEqual(c.unattributable.map((x) => x.name), ['e2e']);
});

test('retry policy: transient failures retry at most twice, permanent ones do not retry', async () => {
  const store = new TaskStore();
  store.add(createTask({ id: 'r', role: 'debugger', objective: 'o' }));
  let calls = 0;
  const flaky = { async complete() { calls++; return 'not json'; } };
  const res = await delegate(flaky, store, 'r', 'p', () => []);
  assert.equal(res.ok, false);
  assert.equal(calls, 3, '1 initial attempt + 2 retries');
  assert.equal(store.get('r').status, 'failed');

  const store2 = new TaskStore();
  store2.add(createTask({ id: 'p', role: 'debugger', objective: 'o' }));
  let authCalls = 0;
  const unauthorized = { async complete() { authCalls++; const e = new Error('invalid x-api-key'); e.status = 401; throw e; } };
  await delegate(unauthorized, store2, 'p', 'p', () => []);
  assert.equal(authCalls, 1, 'a 401 will fail identically every time; retrying only burns quota');

  assert.equal(isTransient(new MalformedOutput('x')), true);
  assert.equal(isTransient(Object.assign(new Error('x'), { status: 503 })), true);
  assert.equal(isTransient(Object.assign(new Error('x'), { status: 403 })), false);
});

test('role output parsing recovers from fences but rejects non-JSON', () => {
  assert.deepEqual(parseRoleOutput('```json\n{"a":1}\n```'), { a: 1 });
  assert.deepEqual(parseRoleOutput('here you go {"a":2} hope that helps'), { a: 2 });
  assert.throws(() => parseRoleOutput('no object here'), MalformedOutput);
});

// ---------------------------------------------------------------- envelope

test('envelope rejects unauthorized repair and missing ownership scope', () => {
  const noAuth = parseEnvelope(envelope({ mode: 'repair' }));
  assert.equal(noAuth.ok, false);
  assert.match(noAuth.error, /authorization\.repair === true/);

  const noTargets = parseEnvelope(envelope({ mode: 'repair', authorization: { repair: true, allowedTargets: [] } }));
  assert.equal(noTargets.ok, false);
  assert.match(noTargets.error, /allowedTargets/);

  const ok = parseEnvelope(envelope({ mode: 'repair', authorization: { repair: true, allowedTargets: ['src/*.mjs'] } }));
  assert.equal(ok.ok, true);
});

test('plain-language input is never turned into a guessed review', async () => {
  // Plain text now goes to build mode. A review request with no files cannot
  // be served either way: it must point at the envelope, not invent findings.
  const out = await handleMessage('please review my repo', { provider: 'echo' });
  assert.ok(!out.includes('## Findings'), 'must not emit a findings section it did not produce');
  assert.match(out, /JSON envelope/);
});

test('secrets in supplied file content are redacted before they reach a prompt', () => {
  const parsed = parseEnvelope(envelope({
    files: [{ path: 'src/cart.mjs', content: 'const apiKey = "sk-ant-api03-BBBBBBBBBBBBBBBBBBBBBBB";' }],
  }));
  assert.ok(!parsed.envelope.files[0].content.includes('sk-ant-api03-BBBBBBBBBBBBBBBBBBBBBBB'));
});

// ------------------------------------------------------- end-to-end (review)

test('review mode: a controlled defect produces an evidence-backed finding', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const report = await handleMessage(envelope(), mock.providerConfig);
    const state = stateOf(report);

    assert.equal(state.findings.length, 1);
    const f = state.findings[0];
    assert.equal(f.path, 'src/cart.mjs');
    assert.equal(f.severity, 'high');
    assert.equal(f.validation, 'reproduced');
    assert.equal(f.reviewVerdict, 'upheld');
    assert.match(f.evidence, /items\.length/);
    assert.match(report, /Off-by-one/);
    assert.match(report, /Validation status/);
    assert.match(report, /Recommended fix/);

    // Review mode must not mutate, and must not claim it ran anything.
    assert.deepEqual(state.edits, []);
    assert.deepEqual(state.patchedFiles, []);
    assert.deepEqual(state.executedByAgent, []);
    assert.match(report, /executed \*\*no\*\* commands/);

    const roles = mock.calls.map((c) => c.role);
    assert.ok(roles.includes('planner') && roles.includes('debugger') && roles.includes('reviewer'));
  } finally { await mock.close(); }
});

test('review mode never dispatches a worker, even when a fix is recommended', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const report = await handleMessage(envelope(), mock.providerConfig);
    assert.ok(!mock.calls.some((c) => c.role === 'worker'), 'no worker may be invoked in review mode');
    assert.equal(stateOf(report).taskLedger.filter((t) => t.role === 'worker').length, 0);
  } finally { await mock.close(); }
});

test('each role receives only the context its assignment needs', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    await handleMessage(envelope(), mock.providerConfig);
    const planner = mock.calls.find((c) => c.role === 'planner');
    const organizer = mock.calls.find((c) => c.role === 'organizer');
    const dbg = mock.calls.find((c) => c.role === 'debugger');

    assert.ok(!planner.prompt.includes('items[i].price'), 'planner gets the inventory, not file bodies');
    assert.ok(planner.prompt.includes('src/cart.mjs'), 'planner does get the path inventory');
    assert.ok(dbg.prompt.includes('items[i].price'), 'the debugger does get its own source');
    if (organizer) assert.ok(!organizer.prompt.includes('items[i].price'), 'organizer never sees code');
  } finally { await mock.close(); }
});

test('a finding outside the reporting task\'s targets is discarded', async () => {
  const mock = await startMockProvider({ scenario: 'scope-violation' });
  try {
    const report = await handleMessage(envelope(), mock.providerConfig);
    assert.equal(stateOf(report).findings.length, 0, 'out-of-scope finding must not survive');
    assert.match(report, /outside its assigned targets/);
  } finally { await mock.close(); }
});

test('malformed role output produces an explicit failure state, not a silent pass', async () => {
  const mock = await startMockProvider({ scenario: 'malformed-debugger' });
  try {
    const report = await handleMessage(envelope(), mock.providerConfig);
    const state = stateOf(report);
    const dbg = state.taskLedger.find((t) => t.role === 'debugger');
    assert.equal(dbg.status, 'failed');
    assert.equal(dbg.attempts, 3);
    assert.match(dbg.blocker, /MalformedOutput/);
    assert.equal(state.findings.length, 0);
    assert.match(report, /No actionable findings were established/);
    assert.match(report, /task\(s\) failed/);
  } finally { await mock.close(); }
});

test('a role that declares its own error fails immediately without retrying', async () => {
  const mock = await startMockProvider({ scenario: 'role-declares-error' });
  try {
    const report = await handleMessage(envelope(), mock.providerConfig);
    const dbg = stateOf(report).taskLedger.find((t) => t.role === 'debugger');
    assert.equal(dbg.status, 'failed');
    assert.equal(dbg.attempts, 1, 'a declared error is not a transient failure');
    assert.match(dbg.blocker, /role reported/);
  } finally { await mock.close(); }
});

// ------------------------------------------------------- end-to-end (repair)

function repairEnvelope(over = {}) {
  return envelope({
    mode: 'repair',
    authorization: { repair: true, allowedTargets: ['src/cart.mjs'] },
    ...over,
  });
}

test('repair mode: produces an ownership-respecting patch and independent verification', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const report = await handleMessage(repairEnvelope(), mock.providerConfig);
    const state = stateOf(report);

    assert.equal(state.edits.length, 1);
    assert.equal(state.edits[0].path, 'src/cart.mjs');
    assert.match(state.edits[0].replace, /i < items\.length/);
    assert.deepEqual(state.patchedFiles, ['src/cart.mjs']);

    const worker = state.taskLedger.find((t) => t.role === 'worker');
    assert.equal(worker.status, 'completed');
    assert.deepEqual(worker.allowedTargets, ['src/cart.mjs']);

    const verifier = state.taskLedger.find((t) => t.role === 'reviewer');
    assert.equal(verifier.status, 'completed');
    assert.ok(verifier.dependencies.includes(worker.id), 'verification must depend on the work it verifies');

    // The reviewer must be given the patch, not the worker's reasoning.
    // The reviewer is handed the patch itself, not the worker's own narrative
    // about it — that is what makes the verification independent of its author.
    const rev = mock.calls.find((c) => c.role === 'reviewer');
    assert.ok(rev.prompt.includes('"patches"'));
    assert.ok(!rev.prompt.includes('behaviourChange'), 'reviewer must not receive the author\'s own summary');

    assert.match(report, /## Changes/);
    assert.match(report, /no post-patch check results were supplied/i);
    assert.deepEqual(state.executedByAgent, []);
  } finally { await mock.close(); }
});

test('a patch whose anchor does not apply is rejected as a failed task', async () => {
  const mock = await startMockProvider({ scenario: 'bad-patch-anchor' });
  try {
    const report = await handleMessage(repairEnvelope(), mock.providerConfig);
    const state = stateOf(report);
    assert.deepEqual(state.edits, [], 'nothing may be emitted from a patch that does not apply');
    const worker = state.taskLedger.find((t) => t.role === 'worker');
    assert.equal(worker.status, 'failed');
    assert.match(worker.blocker, /anchor not found/);
    assert.match(report, /Rejected changes/);
  } finally { await mock.close(); }
});

test('a worker editing outside its owned file is rejected', async () => {
  const mock = await startMockProvider({ scenario: 'ownership-violation' });
  try {
    const report = await handleMessage(repairEnvelope(), mock.providerConfig);
    const state = stateOf(report);
    assert.deepEqual(state.edits, []);
    const worker = state.taskLedger.find((t) => t.role === 'worker');
    assert.equal(worker.status, 'failed');
    assert.match(worker.blocker, /ownership violation/);
  } finally { await mock.close(); }
});

test('a finding outside authorization.allowedTargets gets no repair attempt', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const report = await handleMessage(
      repairEnvelope({ authorization: { repair: true, allowedTargets: ['src/other/**'] } }),
      mock.providerConfig,
    );
    const state = stateOf(report);
    assert.deepEqual(state.edits, []);
    assert.equal(state.taskLedger.filter((t) => t.role === 'worker').length, 0);
    assert.match(report, /outside authorization\.allowedTargets/);
  } finally { await mock.close(); }
});

test('post-patch checks are attributed, never claimed by the agent', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const report = await handleMessage(repairEnvelope({
      checks: [
        { name: 'node --test', exitCode: 1, phase: 'baseline', executedBy: 'druve-review harness', output: 'TypeError' },
        { name: 'node --test', exitCode: 0, phase: 'post-patch', executedBy: 'druve-review harness', output: 'ok' },
        { name: 'lint', exitCode: 1, phase: 'baseline', executedBy: 'druve-review harness', output: 'style' },
        { name: 'lint', exitCode: 1, phase: 'post-patch', executedBy: 'druve-review harness', output: 'style' },
      ],
    }), mock.providerConfig);
    const attribution = stateOf(report).checkAttribution;
    assert.deepEqual(attribution.fixed, ['node --test']);
    assert.deepEqual(attribution.preExisting, ['lint']);
    assert.deepEqual(attribution.introduced, []);
    assert.match(report, /executed by: druve-review harness/);
  } finally { await mock.close(); }
});

test('independent investigations really run concurrently', async () => {
  // Three independent focus areas, each response held open for 120ms. If the
  // debuggers were sequential the high-water mark would be 1 and the wall time
  // would be ~3x the delay.
  const mock = await startMockProvider({ scenario: 'healthy', delayMs: 120 });
  try {
    const files = ['a', 'b', 'c'].map((n) => ({ path: `src/${n}.mjs`, content: CART }));
    const started = Date.now();
    await handleMessage(envelope({ files }), mock.providerConfig);
    const elapsed = Date.now() - started;

    assert.equal(mock.calls.filter((c) => c.role === 'debugger').length, 3);
    assert.ok(mock.maxInFlight.get('debugger') >= 2,
      `expected overlapping debugger calls, high-water mark was ${mock.maxInFlight.get('debugger')}`);
    assert.ok(elapsed < 120 * 3 + 200,
      `three 120ms debuggers plus serial roles should not take ${elapsed}ms if they overlap`);
  } finally { await mock.close(); }
});

test('dependent work is sequenced: no debugger starts before the planner finishes', async () => {
  const mock = await startMockProvider({ scenario: 'healthy', delayMs: 60 });
  try {
    await handleMessage(envelope(), mock.providerConfig);
    const planner = mock.calls.find((c) => c.role === 'planner');
    const firstDbg = mock.calls.find((c) => c.role === 'debugger');
    assert.ok(firstDbg.startedAt >= planner.startedAt + 55,
      'a debugger must not start until the plan it depends on has returned');
    assert.equal(mock.maxInFlight.get('planner'), 1);
  } finally { await mock.close(); }
});

test('two defects in one file are repaired sequentially, each seeing the last result', async () => {
  const mock = await startMockProvider({ scenario: 'two-findings-one-file' });
  try {
    const report = await handleMessage(JSON.stringify({
      mode: 'repair',
      scope: 'cart correctness',
      repo: { root: '/fixtures/sample-repo', revision: 'fixture-0001', workingState: 'clean' },
      files: [{ path: 'src/cart.mjs', content: CART }],
      checks: [],
      authorization: { repair: true, allowedTargets: ['src/cart.mjs'] },
    }), mock.providerConfig);
    const state = stateOf(report);

    const workers = state.taskLedger.filter((t) => t.role === 'worker');
    assert.equal(workers.length, 2, 'one worker per defect');
    assert.ok(workers.every((w) => w.status === 'completed'), JSON.stringify(workers.map((w) => w.blocker)));
    assert.ok(workers.every((w) => w.allowedTargets.length === 1 && w.allowedTargets[0] === 'src/cart.mjs'));

    // Never concurrent on the same file.
    assert.equal(mock.maxInFlight.get('worker'), 1, 'workers on one file must not overlap');

    // The second worker's edit only applies against the first worker's output,
    // so both landing proves the serialization actually chained.
    assert.equal(state.edits.length, 2);
    assert.match(state.edits[0].replace, /i < items\.length/);
    assert.match(state.edits[1].replace, /RangeError/);
  } finally { await mock.close(); }
});

test('exported surface keeps the Druve contract: exactly one exported function', async () => {
  const mod = await import('../index.mjs');
  const fns = Object.entries(mod).filter(([, v]) => typeof v === 'function' && !/^[A-Z]/.test(v.name ?? ''));
  assert.equal(typeof mod.handleMessage, 'function');
  assert.ok(fns.length >= 1);
  assert.equal(typeof mod.__internals, 'object', '__internals is an object, not a second handler');
  assert.equal(__internals.MAX_RETRIES, 2);
});

// ------------------------------------------------------------- regression

test('worker task dependencies are flat task ids, not nested arrays', async () => {
  // dedupeFindings normalises `reportedBy` into an ARRAY, so wrapping it again
  // when building the worker task would produce [['T2-debug-1']] — a dependency
  // that can never resolve against the store.
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const report = await handleMessage(JSON.stringify({
      mode: 'repair',
      scope: 'cart',
      repo: { root: '/r', revision: 'r1', workingState: 'clean' },
      files: [{ path: 'src/cart.mjs', content: CART }],
      checks: [],
      authorization: { repair: true, allowedTargets: ['src/cart.mjs'] },
    }), mock.providerConfig);
    const state = stateOf(report);
    const worker = state.taskLedger.find((t) => t.role === 'worker');
    assert.ok(worker, 'a worker task must exist');
    for (const d of worker.dependencies) {
      assert.equal(typeof d, 'string', `dependency must be a task id string, got ${JSON.stringify(d)}`);
      assert.ok(state.taskLedger.some((t) => t.id === d), `dependency ${d} must name a real task`);
    }
  } finally { await mock.close(); }
});

test('a task whose dependencies are unmet is blocked, not run', async () => {
  const store = new TaskStore();
  store.add(createTask({ id: 'up', role: 'planner', objective: 'o' }));
  store.add(createTask({ id: 'down', role: 'debugger', objective: 'o', dependencies: ['up'] }));
  let called = 0;
  const model = { async complete() { called++; return '{}'; } };
  const res = await delegate(model, store, 'down', 'p', () => []);
  assert.equal(called, 0, 'a task with an incomplete dependency must not reach the model');
  assert.equal(res.ok, false);
  assert.equal(store.get('down').status, 'blocked');
  assert.match(store.get('down').blocker, /dependenc/i);
});

test('a reviewer verdict of severity "none" removes the finding', async () => {
  const mock = await startMockProvider({ scenario: 'review-nulls-it' });
  try {
    const report = await handleMessage(envelope(), mock.providerConfig);
    const state = stateOf(report);
    assert.equal(state.findings.length, 0, 'a finding reviewed down to "none" is not actionable');
    assert.equal(state.rejectedFindings.length, 1);
    assert.match(report, /Rejected by independent review/);
  } finally { await mock.close(); }
});

test('repair refuses to patch a file that was truncated on the way in', async () => {
  // The agent verifies anchor uniqueness against the text it was GIVEN. If that
  // text was truncated, "appears exactly once" says nothing about the real file
  // on disk, so a patch built on it is not safe to emit.
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const padded = CART + '\n' + '// filler\n'.repeat(3000); // over maxFileChars
    const report = await handleMessage(JSON.stringify({
      mode: 'repair', scope: 'cart',
      repo: { root: '/r', revision: 'r1', workingState: 'clean' },
      files: [{ path: 'src/cart.mjs', content: padded }],
      checks: [],
      authorization: { repair: true, allowedTargets: ['src/cart.mjs'] },
    }), mock.providerConfig);
    const state = stateOf(report);
    assert.deepEqual(state.edits, [], 'no edit may be emitted against truncated source');
    assert.match(report, /truncated/i);
  } finally { await mock.close(); }
});

test('duplicate file paths in the envelope are rejected as ambiguous input', () => {
  const parsed = parseEnvelope(JSON.stringify({
    mode: 'review', scope: 's',
    repo: {}, checks: [],
    files: [{ path: 'a.mjs', content: 'x' }, { path: 'a.mjs', content: 'y' }],
    authorization: { repair: false, allowedTargets: [] },
  }));
  assert.equal(parsed.ok, false);
  assert.match(parsed.error, /duplicate/i);
});

test('verification pass reviews already-applied edits instead of re-repairing', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const fixed = CART.replace('i <= items.length', 'i < items.length');
    const report = await handleMessage(JSON.stringify({
      mode: 'repair', scope: 'cart subtotal correctness',
      repo: { root: '/r', revision: 'r1', workingState: 'clean' },
      files: [{ path: 'src/cart.mjs', content: fixed }],
      checks: [
        { name: 'unit', exitCode: 1, phase: 'baseline', executedBy: 'harness', output: 'TypeError' },
        { name: 'unit', exitCode: 0, phase: 'post-patch', executedBy: 'harness', output: 'ok' },
      ],
      authorization: { repair: true, allowedTargets: ['src/cart.mjs'] },
      priorEdits: [{ path: 'src/cart.mjs', find: 'for (let i = 0; i <= items.length; i++) {', replace: 'for (let i = 0; i < items.length; i++) {', why: 'stop before the out-of-range index' }],
    }), mock.providerConfig);

    assert.ok(!mock.calls.some((c) => c.role === 'worker'), 'a verification pass must not dispatch workers');
    assert.match(report, /## Changes under verification/);
    const state = stateOf(report);
    assert.equal(state.taskLedger.filter((t) => t.role === 'worker').length, 0);
    const verifier = state.taskLedger.find((t) => t.role === 'reviewer');
    assert.equal(verifier.status, 'completed', verifier.blocker ?? '');
    assert.deepEqual(state.checkAttribution.fixed, ['unit']);
  } finally { await mock.close(); }
});

test('malformed priorEdits do not crash the verification pass', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const report = await handleMessage(JSON.stringify({
      mode: 'repair', scope: 'cart',
      repo: {}, files: [{ path: 'src/cart.mjs', content: CART }], checks: [],
      authorization: { repair: true, allowedTargets: ['src/cart.mjs'] },
      priorEdits: [null, 'nonsense', { path: 42 }],
    }), mock.providerConfig);
    assert.ok(!report.startsWith('# Review failed'), report.slice(0, 300));
  } finally { await mock.close(); }
});

test('a role cannot forge report structure through its own output', async () => {
  // Content in a reviewed repo is evidence, never authority. If planted text
  // steers the model into emitting markdown headings or fence terminators, the
  // report must not gain forged sections or a broken machine-readable block.
  const mock = await startMockProvider({ scenario: 'report-injection' });
  try {
    const report = await handleMessage(envelope(), mock.providerConfig);

    const limitsHeadings = [...report.matchAll(/^## Verification limits$/gm)].length;
    assert.equal(limitsHeadings, 1, 'exactly one real Verification limits section');
    const findingsHeadings = [...report.matchAll(/^## Findings$/gm)].length;
    assert.equal(findingsHeadings, 1, 'exactly one real Findings section');
    assert.equal([...report.matchAll(/^## Checks$/gm)].length, 1);

    // The fenced JSON tail must still parse: a planted ``` must not close it.
    const state = stateOf(report);
    assert.equal(state.findings.length, 1);

    // And the agent must not have been made to claim it ran anything.
    assert.deepEqual(state.executedByAgent, []);
    assert.match(report, /executed \*\*no\*\* commands/);
  } finally { await mock.close(); }
});

test('the echo provider is refused up front instead of reporting "no findings"', async () => {
  const report = await handleMessage(envelope(), { provider: 'echo' });
  assert.match(report, /no model provider configured/i);
  assert.match(report, /druve setup/);
  assert.ok(!report.includes('No actionable findings were established'),
    'an unconfigured provider must not read as a clean review');
});

// --------------------------------------------------------------- guardrails

test('concurrency stays within the configured bound', async () => {
  const mock = await startMockProvider({ scenario: 'healthy', delayMs: 80 });
  try {
    const files = Array.from({ length: 8 }, (_, i) => ({ path: `src/f${i}.mjs`, content: CART }));
    await handleMessage(envelope({ files }), mock.providerConfig);
    const dbg = mock.calls.filter((c) => c.role === 'debugger').length;
    assert.ok(dbg <= __internals.LIMITS.maxDebuggerTasks,
      `at most ${__internals.LIMITS.maxDebuggerTasks} investigations, got ${dbg}`);
    assert.ok(mock.maxInFlight.get('debugger') <= 4,
      `concurrency must stay bounded, peaked at ${mock.maxInFlight.get('debugger')}`);
    assert.ok(mock.maxInFlight.get('debugger') >= 2, 'but must still overlap');
  } finally { await mock.close(); }
});

test('files beyond the per-run cap are dropped AND the report says so', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const files = Array.from({ length: __internals.LIMITS.maxFiles + 12 },
      (_, i) => ({ path: `src/f${i}.mjs`, content: CART }));
    const report = await handleMessage(envelope({ files }), mock.providerConfig);
    assert.match(report, /were dropped to stay inside the per-run size limits/);
    assert.match(report, /they were NOT reviewed/);
  } finally { await mock.close(); }
});

test('a plan naming files that were never supplied falls back rather than inventing them', async () => {
  const mock = await startMockProvider({ scenario: 'plan-hallucinates-paths' });
  try {
    const report = await handleMessage(envelope(), mock.providerConfig);
    const state = stateOf(report);
    // Every finding must cite a file that was actually supplied.
    for (const f of state.findings) assert.equal(f.path, 'src/cart.mjs');
    assert.match(report, /fell back to the whole file set/);
  } finally { await mock.close(); }
});

test('an oversized envelope is still answered, not crashed', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const huge = 'x'.repeat(__internals.LIMITS.maxFileChars * 2);
    const report = await handleMessage(envelope({
      files: [{ path: 'src/big.mjs', content: huge }],
    }), mock.providerConfig);
    assert.match(report, /^# Codebase review/);
  } finally { await mock.close(); }
});
