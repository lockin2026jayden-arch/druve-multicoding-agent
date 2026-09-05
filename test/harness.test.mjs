// Tests for tools/druve-review.mjs — the local harness. This is the layer that
// actually touches disk and runs commands, so its refusals matter as much as
// the agent's.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  parseArgs, collectFiles, extractState, matchesAny, runCheck,
  isSafeRelPath, isInsideRepo,
} from '../tools/druve-review.mjs';

function makeRepo() {
  const root = mkdtempSync(join(tmpdir(), 'druve-harness-'));
  mkdirSync(join(root, 'src'), { recursive: true });
  mkdirSync(join(root, 'node_modules', 'left-pad'), { recursive: true });
  writeFileSync(join(root, 'src', 'a.mjs'), 'export const a = 1;\n');
  writeFileSync(join(root, 'src', 'b.ts'), 'export const b = 2;\n');
  writeFileSync(join(root, '.env'), 'ANTHROPIC_API_KEY=sk-ant-api03-SHOULDNEVERBESENT\n');
  writeFileSync(join(root, 'server.pem'), '-----BEGIN PRIVATE KEY-----\nxx\n-----END PRIVATE KEY-----\n');
  writeFileSync(join(root, 'secrets.json'), '{"token":"nope"}');
  writeFileSync(join(root, 'README.md'), '# not code\n');
  writeFileSync(join(root, 'node_modules', 'left-pad', 'index.js'), 'module.exports = 1;\n');
  return root;
}

test('collectFiles never picks up secrets, dependencies, or non-code files', () => {
  const root = makeRepo();
  const { files } = collectFiles(root, [], 40);
  const paths = files.map((f) => f.path).sort();

  assert.deepEqual(paths, ['src/a.mjs', 'src/b.ts']);
  for (const bad of ['.env', 'server.pem', 'secrets.json', 'README.md']) {
    assert.ok(!paths.includes(bad), `${bad} must never be collected`);
  }
  assert.ok(!paths.some((p) => p.startsWith('node_modules')), 'dependencies are not the review target');
  const blob = JSON.stringify(files);
  assert.ok(!blob.includes('sk-ant-api03-SHOULDNEVERBESENT'), 'a key must never reach the envelope');
  assert.ok(!blob.includes('BEGIN PRIVATE KEY'));
});

test('collectFiles honours --include and --max-files', () => {
  const root = makeRepo();
  assert.deepEqual(collectFiles(root, ['.ts'], 40).files.map((f) => f.path), ['src/b.ts']);
  assert.deepEqual(collectFiles(root, ['src/a'], 40).files.map((f) => f.path), ['src/a.mjs']);
  assert.equal(collectFiles(root, [], 1).files.length, 1);
});

test('parseArgs defaults to the non-mutating mode and rejects unknown flags', () => {
  assert.equal(parseArgs([]).mode, 'review', 'the safe mode is the default');
  assert.equal(parseArgs([]).apply, false);
  assert.deepEqual(parseArgs(['--allow', 'src/*.mjs,lib/**']).allow, ['src/*.mjs', 'lib/**']);
  assert.equal(parseArgs(['--mode', 'repair', '--apply']).apply, true);
  assert.throws(() => parseArgs(['--destroy-everything']), /unknown flag/);
});

test('the harness glob refuses paths outside the authorized scope', () => {
  assert.ok(matchesAny('src/cart.mjs', ['src/*.mjs']));
  assert.ok(!matchesAny('src/nested/cart.mjs', ['src/*.mjs']));
  assert.ok(matchesAny('src/nested/cart.mjs', ['src/**/*.mjs']));
  assert.ok(!matchesAny('../../etc/passwd', ['src/**']), 'traversal must not match an allow rule');
  assert.ok(!matchesAny('/etc/passwd', ['**']), 'an absolute path must not match any rule');
  // The dangerous case: a glob alone would accept this, because it really does
  // start with "src/".
  assert.ok(!matchesAny('src/../../../etc/passwd', ['src/**']),
    'a traversing path must be refused even though it matches the glob textually');
});

test('a traversing or absolute edit path can never resolve outside the repo', () => {
  const root = makeRepo();
  for (const bad of ['src/../../../etc/passwd', '../escape.mjs', '/etc/passwd', 'a/../../b']) {
    assert.equal(isSafeRelPath(bad), false, `${bad} must be rejected as unsafe`);
    assert.equal(isInsideRepo(root, bad) && isSafeRelPath(bad), false, `${bad} must never be written`);
  }
  assert.ok(isSafeRelPath('src/a.mjs') && isInsideRepo(root, 'src/a.mjs'));
});

test('extractState parses the agent report tail, including escaped backticks', () => {
  const payload = JSON.stringify({ findings: [{ evidence: 'see `code` here' }] }, null, 2);
  const report = ['## Machine-readable state', '', '```json', payload.replace(/`/g, '\\u0060'), '```'].join('\n');
  const state = extractState(report);
  assert.equal(state.findings[0].evidence, 'see `code` here', 'backticks must round-trip');
  assert.equal(extractState('no state block here'), null);
});

test('runCheck reports a nonzero exit and attributes execution to the harness', async () => {
  const root = makeRepo();
  const pass = await runCheck('ok=node -e "process.exit(0)"', root);
  assert.equal(pass.exitCode, 0);
  assert.equal(pass.executedBy, 'druve-review harness');

  const fail = await runCheck('bad=node -e "console.error(\'boom\'); process.exit(3)"', root);
  assert.equal(fail.exitCode, 3);
  assert.match(fail.output, /boom/);
});

test('a check that cannot start is a null exit code, not a silent pass', async () => {
  const res = await runCheck('missing=this-command-does-not-exist-xyz', makeRepo());
  assert.notEqual(res.exitCode, 0, 'a missing command must never look like a pass');
});
