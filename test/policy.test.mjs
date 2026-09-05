// The published agent must stay inside Druve's marketplace review rules. The
// runner does not enforce them (bin/druve.mjs does a plain dynamic import), so
// this is the only thing standing between a violation and a rejected listing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { checkPolicy, strip } from '../tools/check-policy.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const AGENT = readFileSync(join(ROOT, 'index.mjs'), 'utf8');

test('the shipped agent passes the Druve policy scan', () => {
  const { violations } = checkPolicy(AGENT);
  assert.deepEqual(violations, [], `policy violations: ${violations.join(' | ')}`);
});

test('the shipped agent imports only the provider shim', () => {
  const imports = [...AGENT.matchAll(/^import[^'"]*['"]([^'"]+)['"]/gm)].map((m) => m[1]);
  assert.deepEqual(imports, ['@druve/cli/providers'],
    'a published agent is a single file vendored with only @druve/cli/providers');
});

test('the scan catches each forbidden construct', () => {
  const cases = [
    ['import { x } from "node:child_process";', /child_process/],
    ['import { readFileSync } from "node:fs";', /imports fs/],
    ['import http from "node:https";', /http\/https/],
    ['const m = await import("node:child_process");', /dynamically imports/],
    ['const h = process.env.HOME;', /process\.env/],
    ['const r = eval("1+1");', /eval/],
    ['const f = new Function("return 1");', /new Function/],
    ['const x = require("fs");', /require/],
  ];
  for (const [src, expected] of cases) {
    const { violations } = checkPolicy(`${src}\nexport async function handleMessage(){return "";}`);
    assert.ok(violations.some((v) => expected.test(v)),
      `expected a violation matching ${expected} for: ${src} (got ${JSON.stringify(violations)})`);
  }
});

test('the scan does not fire on the same words inside comments or strings', () => {
  const benign = [
    '// this agent never touches process.env or child_process',
    '/* eval() and new Function() are forbidden by review */',
    'const doc = "do not use require() or import fs";',
    'export async function handleMessage(i, p) { return doc; }',
  ].join('\n');
  const { violations } = checkPolicy(benign);
  assert.deepEqual(violations, [], `false positives: ${violations.join(' | ')}`);
});

test('a relative import is refused because a published agent is one file', () => {
  const { violations } = checkPolicy(
    'import { a } from "./helper.mjs";\nexport async function handleMessage(){return "";}');
  assert.ok(violations.some((v) => /single file/.test(v)));
});

test('a missing handleMessage export is a violation', () => {
  const { violations } = checkPolicy('export function somethingElse() {}');
  assert.ok(violations.some((v) => /handleMessage/.test(v)));
});

test('strip keeps strings when asked and removes them otherwise', () => {
  const src = 'const a = "process.env"; // process.env\nconst b = 1;';
  assert.ok(strip(src, { strings: false }).includes('process.env'), 'string kept');
  assert.ok(!strip(src, { strings: true }).includes('process.env'), 'string removed');
  assert.ok(!strip(src, { strings: false }).includes('// process.env'), 'comment removed either way');
});
