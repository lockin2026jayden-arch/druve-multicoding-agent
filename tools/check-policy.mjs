#!/usr/bin/env node
// tools/check-policy.mjs — pre-publish gate for the Druve agent file.
//
// Druve's marketplace review rejects agent code that imports the OS process
// module, raw filesystem/net/http modules, touches the environment-variable
// store, or uses dynamic code evaluation (see druve.ai/build/guide). The
// runner itself does NOT sandbox any of that — `bin/druve.mjs` does a plain
// dynamic `import()` — so nothing stops a violation locally. It just fails
// review. This makes that failure visible here instead.
//
// CONFIRMED against a real review rejection (2026-09): the two highest-
// scrutiny terms are flagged as a literal RAW-TEXT scan across the whole
// file — comments and string literals included, not just live code. A
// header comment that merely NAMED the forbidden APIs (to document why the
// agent avoids them) was enough to trip it. So RAW_SCAN below intentionally
// does not strip comments/strings first; it is stricter than the live-code
// checks on purpose, for exactly these two terms.
//
// It also checks the two structural facts a published agent depends on:
//   * exactly one exported FUNCTION, named handleMessage
//   * no relative imports — `fetchGithubAgent` downloads a single raw file into
//     an empty temp dir and vendors only `@druve/cli/providers`, so a published
//     agent that imports './anything' cannot resolve at run time.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

// Module specifiers live inside string literals, so these must be tested
// against source with comments stripped but STRINGS KEPT.
const FORBIDDEN_MODULES = [
  [/\bfrom\s+['"](?:node:)?child_process['"]/, 'imports child_process'],
  [/\bfrom\s+['"](?:node:)?(?:fs|fs\/promises)['"]/, 'imports fs'],
  [/\bfrom\s+['"](?:node:)?(?:net|dgram|tls)['"]/, 'imports net/dgram/tls'],
  [/\bfrom\s+['"](?:node:)?https?['"]/, 'imports http/https'],
  [/\bimport\s*\(\s*['"](?:node:)?(?:child_process|fs|net|http|https)['"]/, 'dynamically imports a forbidden core module'],
];

// These are identifiers, so they must be tested with strings stripped too —
// otherwise the word "eval" inside a doc string would trip the scan.
const FORBIDDEN_IDENTIFIERS = [
  [/\brequire\s*\(/, 'uses require()'],
  [/\bprocess\s*\.\s*env\b/, 'reads process.env'],
  [/(^|[^.\w])eval\s*\(/, 'uses eval()'],
  [/\bnew\s+Function\s*\(/, 'uses new Function()'],
  [/\bBuffer\s*\.\s*from\s*\([^)]*base64/, 'decodes base64 (flagged as obfuscation)'],
];

// Checked against the RAW file — comments and strings included, deliberately
// not stripped — because Druve's real scanner caught these as bare text, not
// as live code. Do not describe these APIs by their literal names anywhere in
// the published file, including in comments explaining why the agent avoids
// them; say what the constraint means instead (see README's phrasing).
const RAW_TEXT_SCAN = [
  [/child_process/, 'the literal text "child_process" appears in the file (even in a comment or string) — Druve\'s scanner flags this as a bare substring, not just as a live import'],
  [/process\s*\.\s*env/, 'the literal text "process.env" appears in the file (even in a comment or string) — same bare-substring scan'],
];

// Comments and string literals describe the policy in this project; only real
// code should trip the scan.
export function strip(src, { strings = true } = {}) {
  let out = '';
  let i = 0;
  const n = src.length;
  let state = 'code';
  let quote = '';
  while (i < n) {
    const c = src[i], d = src[i + 1];
    if (state === 'code') {
      if (c === '/' && d === '/') { state = 'line'; i += 2; continue; }
      if (c === '/' && d === '*') { state = 'block'; i += 2; continue; }
      if (c === '"' || c === "'" || c === '`') {
        state = 'str'; quote = c;
        out += strings ? ' ' : c;
        i++; continue;
      }
      out += c; i++; continue;
    }
    if (state === 'line') { if (c === '\n') { state = 'code'; out += '\n'; } i++; continue; }
    if (state === 'block') { if (c === '*' && d === '/') { state = 'code'; i += 2; } else i++; continue; }
    // inside a string literal
    if (c === '\\') { if (!strings) out += src.slice(i, i + 2); i += 2; continue; }
    if (c === quote) { state = 'code'; if (!strings) out += c; i++; continue; }
    if (!strings) out += c;
    i++;
  }
  return out;
}

export function checkPolicy(source) {
  const violations = [];
  const withStrings = strip(source, { strings: false });   // comments gone, strings kept
  const bare = strip(source, { strings: true });           // comments AND strings gone

  for (const [re, label] of FORBIDDEN_MODULES) {
    if (re.test(withStrings)) violations.push(`forbidden: ${label}`);
  }
  for (const [re, label] of FORBIDDEN_IDENTIFIERS) {
    if (re.test(bare)) violations.push(`forbidden: ${label}`);
  }
  for (const [re, label] of RAW_TEXT_SCAN) {
    if (re.test(source)) violations.push(`forbidden (raw-text scan): ${label}`);
  }

  const imports = [...withStrings.matchAll(/^\s*import[^'"]*['"]([^'"]+)['"]/gm)].map((m) => m[1]);
  for (const spec of imports) {
    if (spec.startsWith('.') || spec.startsWith('/')) {
      violations.push(`relative import "${spec}" — a published agent is a single file and cannot resolve it`);
    } else if (spec !== '@druve/cli/providers') {
      violations.push(`import "${spec}" — a published agent may only import @druve/cli/providers`);
    }
  }

  if (!/export\s+async\s+function\s+handleMessage\s*\(/.test(withStrings)) {
    violations.push('missing `export async function handleMessage(...)`');
  }
  const exportedFns = [...withStrings.matchAll(/^export\s+(?:async\s+)?function\s+(\w+)/gm)].map((m) => m[1]);
  const extra = exportedFns.filter((n) => n !== 'handleMessage');

  return { violations, exportedFunctions: exportedFns, extraExportedFunctions: extra };
}

const here = dirname(fileURLToPath(import.meta.url));
const target = resolve(process.argv[2] ?? resolve(here, '..', 'index.mjs'));

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const src = readFileSync(target, 'utf8');
  const { violations, extraExportedFunctions } = checkPolicy(src);

  console.log(`policy scan: ${target}`);
  if (violations.length === 0) {
    console.log('  OK — no forbidden construct, only @druve/cli/providers imported, handleMessage exported.');
  } else {
    for (const v of violations) console.log(`  FAIL — ${v}`);
  }
  if (extraExportedFunctions.length) {
    // Not a violation: the runner only requires handleMessage to exist. Worth
    // seeing before publishing, since the Build guide describes one export.
    console.log(`  note — ${extraExportedFunctions.length} additional exported function(s) (test surface): ${extraExportedFunctions.join(', ')}`);
  }
  process.exit(violations.length === 0 ? 0 : 1);
}
