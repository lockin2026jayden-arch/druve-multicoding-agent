// Regression tests for defects found in the 2026-09 adversarial audit.
// Each one failed before the fix it guards.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import {
  handleMessage, orchestrate, rebuildPatchedFiles, sweepRunning,
  TaskStore, createTask, delegate, __internals,
} from '../index.mjs';
import { startMockProvider } from './mock-provider.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const CART = readFileSync(join(HERE, 'fixtures/sample-repo/src/cart.mjs'), 'utf8');

const repairEnvelope = (over = {}) => JSON.stringify({
  mode: 'repair', scope: 'cart subtotal correctness',
  repo: { root: '/r', revision: 'r1', workingState: 'clean' },
  files: [{ path: 'src/cart.mjs', content: CART }],
  checks: [],
  authorization: { repair: true, allowedTargets: ['src/cart.mjs'] },
  ...over,
});

function stateOf(report) {
  const m = report.match(/## Machine-readable state\s*```json\s*([\s\S]*?)```/);
  assert.ok(m, 'report must carry machine-readable state');
  return JSON.parse(m[1]);
}

// ---- P1-A: the reviewer's rejection must actually stop the patch ----------

test('P1-A a patch rejected by independent review is NOT emitted to the caller', async () => {
  const mock = await startMockProvider({ scenario: 'reviewer-rejects-patch' });
  try {
    const report = await handleMessage(repairEnvelope(), mock.providerConfig);
    const state = stateOf(report);

    assert.equal(state.edits.length, 0, 'a rejected patch must never reach the caller');
    assert.equal(state.withdrawnEdits.length, 1);
    assert.equal(state.independentReview.status, 'completed');
    assert.equal(state.independentReview.withdrawnCount, 1);
    assert.equal(state.independentReview.upheldCount, 0);

    const worker = state.taskLedger.find((t) => t.role === 'worker');
    assert.equal(worker.status, 'failed', 'the worker whose patch was rejected did not succeed');
    assert.match(worker.blocker, /withdrawn by independent review/);
    assert.match(report, /Patches withdrawn by independent review/);
  } finally { await mock.close(); }
});

test('P1-A an upheld patch is still emitted normally', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const state = stateOf(await handleMessage(repairEnvelope(), mock.providerConfig));
    assert.equal(state.edits.length, 1, 'upholding must not withdraw anything');
    assert.equal(state.withdrawnEdits.length, 0);
    assert.equal(state.independentReview.upheldCount, 1);
  } finally { await mock.close(); }
});

test('P1-A withdrawing an edit also withdraws a later edit that depended on it', () => {
  // Edit 2's anchor only exists because edit 1 created it. Remove edit 1 and
  // edit 2 must not be silently mis-applied against the original text.
  const original = new Map([['a.mjs', 'let x = 1;\n']]);
  const edits = [
    { taskId: 'T4-fix-1', path: 'a.mjs', find: 'let x = 1;', replace: 'let x = 2; // stage1' },
    { taskId: 'T4-fix-2', path: 'a.mjs', find: 'let x = 2; // stage1', replace: 'let x = 3; // stage2' },
  ];
  const both = rebuildPatchedFiles(original, edits);
  assert.equal(both.kept.length, 2, 'both apply when the chain is intact');

  const withoutFirst = rebuildPatchedFiles(original, [edits[1]]);
  assert.equal(withoutFirst.kept.length, 0, 'the dependent edit cannot apply alone');
  assert.equal(withoutFirst.dropped.length, 1);
  assert.match(withoutFirst.dropped[0].reason, /anchor no longer applies/);
  assert.equal(original.get('a.mjs'), 'let x = 1;\n', 'the original map is never mutated');
});

// ---- P1-B (LATENT, not a proven live crash) ------------------------------
// Honesty note from the audit: `delegate` catches provider errors, malformed
// output and validator failures, so I could NOT demonstrate a reachable crash
// through the public surface. The defect proven by reading is narrower: IF
// anything escapes the phases, the old catch discarded the entire ledger and
// returned one generic line. These cover the recovery path itself.

test('P1-B orchestrate attaches the partial ledger to anything that escapes', async () => {
  // A prompt builder is evaluated OUTSIDE delegate's try block, so this is the
  // shape of escape the recovery path exists for.
  const original = __internals.prompts.debugger;
  __internals.prompts.debugger = () => { throw new Error('prompt construction blew up'); };
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    await assert.rejects(
      () => orchestrate({
        mode: 'review', scope: 's', repo: {}, files: [{ path: 'src/cart.mjs', content: CART, truncated: false }],
        checks: [], authorization: { repair: false, allowedTargets: [] }, priorEdits: [], droppedFiles: 0,
      }, { async complete() { return JSON.stringify({
          components: [], risks: [], acceptanceCriteria: [],
          focusAreas: [{ id: 'fa-1', title: 'a', rationale: 'r', paths: ['src/cart.mjs'], priority: 1 }], notes: '',
        }); } }),
      (err) => {
        assert.ok(err.partial, 'the error must carry the partial run state');
        assert.ok(err.partial.store, 'including the task ledger');
        const planner = err.partial.store.all().find((t) => t.role === 'planner');
        assert.equal(planner.status, 'completed', 'completed work survives the crash');
        return true;
      });
  } finally {
    __internals.prompts.debugger = original;
    await mock.close();
  }
});

test('P1-B the recovery path renders the real ledger, not a generic failure line', async () => {
  const original = __internals.prompts.debugger;
  __internals.prompts.debugger = () => { throw new Error('prompt construction blew up'); };
  try {
    const report = await handleMessage(JSON.stringify({
      mode: 'review', scope: 's', repo: { root: '/r' },
      files: [{ path: 'src/cart.mjs', content: CART }], checks: [],
      authorization: { repair: false, allowedTargets: [] },
    }), { provider: 'custom', credential: 'x', customEndpoint: 'http://127.0.0.1:9/v1' });

    // Old behaviour was the bare string "# Review failed" with no ledger.
    assert.match(report, /This run failed before it finished/);
    assert.match(report, /## Task ledger/, 'the ledger must survive');
    assert.match(report, /Nothing was applied/);
  } finally { __internals.prompts.debugger = original; }
});

// ---- P2-F: no task may be left mid-flight --------------------------------

test('P2-F sweepRunning turns a stranded running task into an explicit failure', () => {
  const store = new TaskStore();
  store.add(createTask({ id: 'stuck', role: 'debugger', objective: 'o' }));
  store.transition('stuck', 'running');
  assert.equal(store.byStatus('running').length, 1);

  const swept = sweepRunning(store);
  assert.deepEqual(swept, ['stuck']);
  assert.equal(store.get('stuck').status, 'failed');
  assert.match(store.get('stuck').blocker, /terminal state/);
});

test('P2-F no real run ever leaves a task running', async () => {
  for (const scenario of ['healthy', 'malformed-debugger', 'reviewer-rejects-patch', 'bad-patch-anchor']) {
    const mock = await startMockProvider({ scenario });
    try {
      const state = stateOf(await handleMessage(repairEnvelope(), mock.providerConfig));
      const running = state.taskLedger.filter((t) => t.status === 'running');
      assert.deepEqual(running, [], `${scenario} left a task running`);
      for (const t of state.taskLedger) {
        assert.ok(['pending', 'blocked', 'completed', 'failed'].includes(t.status),
          `${scenario}: ${t.id} ended in ${t.status}`);
      }
    } finally { await mock.close(); }
  }
});

// ---- P2-D: the reviewer must be able to judge cause vs symptom -----------

test('P2-D the reviewer receives the originating defect, not just the diff', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    await handleMessage(repairEnvelope(), mock.providerConfig);
    const rev = mock.calls.find((c) => c.role === 'reviewer');
    assert.ok(rev.prompt.includes('"defect"'), 'the defect must be in the payload');
    assert.ok(/observed|trigger/.test(rev.prompt), 'with enough of it to judge cause vs symptom');
    assert.ok(!rev.prompt.includes('behaviourChange'),
      "but still not the author's own narrative — verification stays independent");
  } finally { await mock.close(); }
});

// ---- P1-C: coupled files must not be edited blind ------------------------

test('P1-C a worker on a coupled change sees its siblings read-only', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    await handleMessage(JSON.stringify({
      mode: 'repair', scope: 'coupled change', repo: { root: '/r' },
      files: [
        { path: 'src/api.mjs', content: 'export function fetchUser(id) {\n  return { id };\n}\n' },
        { path: 'src/caller.mjs', content: 'export const u = fetchUser(1);\n' },
      ],
      checks: [], authorization: { repair: true, allowedTargets: ['src/**'] },
    }), mock.providerConfig);

    const workers = mock.calls.filter((c) => c.role === 'worker');
    assert.equal(workers.length, 2);
    for (const w of workers) {
      const owns = (w.prompt.match(/may edit ONLY these paths: (.+)/) || [])[1];
      const siblings = [...w.prompt.matchAll(/--- SIBLING \(READ ONLY\): (\S+)/g)].map((m) => m[1]);
      assert.equal(siblings.length, 1, 'must see the other coupled file');
      assert.ok(!siblings.includes(owns.trim()), 'a sibling is never the file it owns');
      assert.match(w.prompt, /You may NOT edit these/);
    }
  } finally { await mock.close(); }
});

// ---- P2-E: spend must be bounded ----------------------------------------

test('P2-E the model-call budget is enforced and reported', async () => {
  const store = new TaskStore();
  store.add(createTask({ id: 'a', role: 'debugger', objective: 'o' }));
  const budget = { used: 5, limit: 5 };
  let called = 0;
  const model = { async complete() { called++; return '{}'; } };

  const res = await delegate(model, store, 'a', 'p', () => [], budget);
  assert.equal(called, 0, 'an exhausted budget must not spend another call');
  assert.equal(res.ok, false);
  assert.equal(store.get('a').status, 'blocked');
  assert.match(store.get('a').blocker, /budget exhausted/);
});

test('P2-E a normal run stays well inside the ceiling and reports its spend', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const report = await handleMessage(repairEnvelope(), mock.providerConfig);
    const state = stateOf(report);
    assert.ok(state.modelCalls.used > 0);
    assert.ok(state.modelCalls.used <= state.modelCalls.limit);
    assert.equal(state.modelCalls.limit, __internals.LIMITS.maxModelCalls);
    assert.equal(state.modelCalls.used, mock.calls.length, 'reported spend must match reality');
    assert.match(report, /model call\(s\) \(ceiling/);
  } finally { await mock.close(); }
});
