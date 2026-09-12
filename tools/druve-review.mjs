#!/usr/bin/env node
// tools/druve-review.mjs — LOCAL HARNESS. **This is not the Druve agent.**
//
// The Druve agent (../index.mjs) is deliberately incapable of touching your
// disk or running your tests: the marketplace contract forbids `fs`,
// `child_process` and `process.env` in agent code, and the runner passes a
// context containing only `getBrowser`. So the hands live here, on your
// machine, outside the published artifact:
//
//   collect files -> run checks -> call the agent through the real Druve CLI
//   -> receive findings (review) or verified patches (repair) -> optionally
//   write those patches -> re-run checks -> ask the agent to verify the result.
//
// Review mode never writes. Repair mode writes only with --apply, and only to
// paths inside --allow.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join, relative, resolve, sep, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const DEFAULT_IGNORES = new Set([
  'node_modules', '.git', 'dist', 'build', 'coverage', '.next', '.cache',
  'vendor', '__pycache__', '.venv', 'venv', '.turbo', 'target',
]);
const CODE_EXT = new Set([
  '.js', '.mjs', '.cjs', '.jsx', '.ts', '.tsx', '.py', '.rb', '.go', '.rs',
  '.java', '.kt', '.php', '.cs', '.swift', '.sh', '.sql',
]);
// Never shipped off this machine, even to the customer's own model provider.
const SENSITIVE = /(^|\/)(\.env(\..*)?|.*\.pem|.*\.key|id_rsa.*|credentials(\.json)?|secrets?\.(json|ya?ml))$/i;

const MAX_FILE_BYTES = 24000;
const NUL = String.fromCharCode(0);

export function parseArgs(argv) {
  const a = {
    mode: 'review', repo: process.cwd(), include: [], checks: [],
    allow: [], apply: false, allowUnverified: false, scope: null, state: null, max: 40,
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const next = () => argv[++i];
    if (k === '--mode') a.mode = next();
    else if (k === '--repo') a.repo = resolve(next());
    else if (k === '--scope') a.scope = next();
    else if (k === '--include') a.include.push(...next().split(',').map((s) => s.trim()).filter(Boolean));
    else if (k === '--check') a.checks.push(next());
    else if (k === '--allow') a.allow.push(...next().split(',').map((s) => s.trim()).filter(Boolean));
    else if (k === '--state') a.state = next();
    else if (k === '--max-files') a.max = Number(next());
    else if (k === '--apply') a.apply = true;
    else if (k === '--allow-unverified') a.allowUnverified = true;
    else if (k === '--help' || k === '-h') a.help = true;
    else if (k.startsWith('--')) throw new Error(`unknown flag: ${k}`);
  }
  return a;
}

function usage() {
  return `druve-review — local harness for the Codebase Review Team Druve agent

  node tools/druve-review.mjs --repo <path> --scope "<what to review>" [options]

  --mode review|repair     review (default) never writes. repair needs --allow.
  --repo <path>            repository root to read (default: cwd)
  --include <globs>        comma-separated path prefixes/extensions to include
  --check "name=command"   a check to RUN LOCALLY and report to the agent (repeatable)
  --allow <globs>          repair only: file-ownership scope handed to the agent
  --apply                  repair only: actually write the agent's verified patches
  --allow-unverified       write patches even when independent review did not
                           complete (refused by default)
  --state <file>           persist the authoritative task ledger as JSON
  --max-files <n>          cap files collected (default 40)

The agent itself never reads your disk and never runs a command. Everything under
--check is executed by THIS script and reported to the agent as evidence.`;
}

export function walk(root, out = [], depth = 0) {
  if (depth > 8) return out;
  let entries;
  try { entries = readdirSync(root, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    if (e.name.startsWith('.') && e.name !== '.github') continue;
    if (DEFAULT_IGNORES.has(e.name)) continue;
    const p = join(root, e.name);
    if (e.isDirectory()) walk(p, out, depth + 1);
    else if (e.isFile()) out.push(p);
  }
  return out;
}

export function collectFiles(repo, include, max) {
  const all = walk(repo)
    .map((p) => relative(repo, p).split(sep).join('/'))
    .filter((rel) => !SENSITIVE.test(rel))
    .filter((rel) => CODE_EXT.has(extname(rel)))
    .filter((rel) => include.length === 0 || include.some((i) => rel.startsWith(i) || rel.endsWith(i)))
    .sort();

  const files = [];
  for (const rel of all) {
    if (files.length >= max) break;
    let content;
    try { content = readFileSync(join(repo, rel), 'utf8'); } catch { continue; }
    if (content.includes(NUL)) continue;                        // binary
    if (Buffer.byteLength(content) > MAX_FILE_BYTES) continue;  // agent truncates anyway
    files.push({ path: rel, content });
  }
  return { files, skipped: all.length - files.length };
}

export function runCheck(spec, cwd) {
  const eq = spec.indexOf('=');
  const name = eq === -1 ? spec : spec.slice(0, eq);
  const command = eq === -1 ? spec : spec.slice(eq + 1);
  return new Promise((res) => {
    const child = spawn(command, { cwd, shell: true });
    let out = '';
    const cap = (d) => { if (out.length < 20000) out += d.toString(); };
    child.stdout.on('data', cap);
    child.stderr.on('data', cap);
    child.on('error', (e) => res({
      name, command, exitCode: null,
      output: `failed to start: ${e.message}`, executedBy: 'druve-review harness',
    }));
    child.on('close', (code) => res({
      name, command, exitCode: code,
      output: out.slice(-4000), executedBy: 'druve-review harness',
    }));
  });
}

// Drive the REAL Druve CLI, so this exercises the same loadAgent ->
// handleMessage path a customer's `druve run` uses, not a private shortcut.
function callAgent(envelope, agentPath) {
  const payload = JSON.stringify(envelope);
  return new Promise((res, rej) => {
    const child = spawn('npx', ['--yes', '@druve/cli', 'dev', 'test', agentPath, payload], {
      cwd: dirname(agentPath),
    });
    let out = '', err = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.on('error', rej);
    child.on('close', (code) => (code === 0 ? res(out) : rej(new Error(`druve dev test exited ${code}: ${err || out}`))));
  });
}

export function extractState(report) {
  const m = report.match(/## Machine-readable state\s*```json\s*([\s\S]*?)```/);
  if (!m) return null;
  try { return JSON.parse(m[1]); } catch { return null; }
}

// Glob matching is NOT containment: `src/**` matches `src/../../../etc/passwd`.
// This is the layer that actually writes, so it checks the path itself, not
// just the pattern — and then re-checks containment against the repo root.
export function isSafeRelPath(p) {
  if (typeof p !== 'string' || p.length === 0) return false;
  if (p.includes(NUL)) return false;
  if (p.startsWith('/') || p.startsWith('\\')) return false;
  if (/^[A-Za-z]:[\\/]/.test(p)) return false;
  return !p.split(/[\\/]/).some((seg) => seg === '..');
}

export function isInsideRepo(repo, relPath) {
  const root = resolve(repo);
  const abs = resolve(root, relPath);
  return abs === root || abs.startsWith(root + sep);
}

export function globToRegExp(pattern) {
  let re = '';
  for (let i = 0; i < pattern.length; i++) {
    const c = pattern[i];
    if (c === '*') {
      if (pattern[i + 1] === '*') {
        if (pattern[i + 2] === '/') { re += '(?:.*/)?'; i += 2; } else { re += '.*'; i += 1; }
      } else re += '[^/]*';
    } else if (c === '?') re += '[^/]';
    else if ('\\^$+.()|{}[]'.includes(c)) re += '\\' + c;
    else re += c;
  }
  return new RegExp(`^${re}$`);
}
export const matchesAny = (p, pats) => isSafeRelPath(p) && pats.some((x) => globToRegExp(x).test(p));

function gitRevision(repo) {
  return new Promise((res) => {
    const p = spawn('git', ['rev-parse', 'HEAD'], { cwd: repo });
    let o = '';
    p.stdout.on('data', (d) => { o += d; });
    p.on('error', () => res(null));
    p.on('close', (c) => res(c === 0 ? o.trim() : null));
  });
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) { console.log(usage()); return; }
  if (!['review', 'repair'].includes(args.mode)) throw new Error('--mode must be review or repair');
  if (args.mode === 'repair' && args.allow.length === 0) {
    throw new Error('repair mode requires --allow <globs>: the agent will not mutate without an explicit ownership scope');
  }

  const agentPath = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'index.mjs');
  const { files, skipped } = collectFiles(args.repo, args.include, args.max);
  if (files.length === 0) throw new Error(`no reviewable source files found under ${args.repo}`);
  console.error(`[harness] collected ${files.length} file(s), skipped ${skipped}`);

  console.error(`[harness] running ${args.checks.length} baseline check(s)`);
  const baseline = [];
  for (const c of args.checks) {
    const r = await runCheck(c, args.repo);
    console.error(`[harness]   ${r.name}: exit=${r.exitCode}`);
    baseline.push({ ...r, phase: 'baseline' });
  }

  const revision = await gitRevision(args.repo);

  const envelope = {
    mode: args.mode,
    scope: args.scope ?? 'whole supplied file set',
    repo: { root: args.repo, revision, workingState: null },
    files,
    checks: baseline,
    authorization: { repair: args.mode === 'repair', allowedTargets: args.allow },
  };

  console.error('[harness] calling agent via `druve dev test`…');
  const report = await callAgent(envelope, agentPath);
  process.stdout.write(report);

  const state = extractState(report);
  if (args.state && state) {
    mkdirSync(dirname(resolve(args.state)), { recursive: true });
    writeFileSync(resolve(args.state), JSON.stringify(state, null, 2));
    console.error(`[harness] task ledger written to ${args.state}`);
  }

  if (args.mode !== 'repair') return;
  const edits = state?.edits ?? [];
  if (edits.length === 0) { console.error('[harness] agent produced no edits; nothing to apply'); return; }
  if (!args.apply) {
    console.error(`[harness] ${edits.length} edit(s) proposed. Re-run with --apply to write them.`);
    return;
  }

  // Independent review is only meaningful if a failed or rejecting review can
  // actually stop a write. `edits` already excludes patches the reviewer
  // rejected; this refuses the case where review never completed at all.
  const review = state?.independentReview ?? { status: 'not-run' };
  if (review.status !== 'completed' && !args.allowUnverified) {
    console.error(`[harness] REFUSING to apply: independent review did not complete (status: ${review.status}).`);
    console.error('[harness] Re-run with --allow-unverified to write these patches anyway.');
    return;
  }
  if (review.withdrawnCount > 0) {
    console.error(`[harness] note: ${review.withdrawnCount} patch(es) were withdrawn by independent review and are not in this set.`);
  }

  // Apply, re-verifying ownership and uniqueness here too. The agent already
  // checked both; this is the layer that actually touches disk, so it does not
  // take that on trust.
  const written = new Set();
  for (const e of edits) {
    if (!isSafeRelPath(e.path)) { console.error(`[harness] REFUSED (unsafe path): ${e.path}`); continue; }
    if (!matchesAny(e.path, args.allow)) { console.error(`[harness] REFUSED (outside --allow): ${e.path}`); continue; }
    // Last line before a write: the resolved path must still be inside the repo.
    if (!isInsideRepo(args.repo, e.path)) { console.error(`[harness] REFUSED (escapes repo root): ${e.path}`); continue; }
    const abs = join(args.repo, e.path);
    const before = readFileSync(abs, 'utf8');
    const n = before.split(e.find).length - 1;
    if (n !== 1) { console.error(`[harness] REFUSED (${n} anchor matches): ${e.path}`); continue; }
    writeFileSync(abs, before.replace(e.find, () => e.replace));
    written.add(e.path);
    console.error(`[harness] applied edit to ${e.path}`);
  }
  if (written.size === 0) { console.error('[harness] no edits applied'); return; }

  console.error('[harness] re-running checks post-patch…');
  const post = [];
  for (const c of args.checks) {
    const r = await runCheck(c, args.repo);
    console.error(`[harness]   ${r.name}: exit=${r.exitCode}`);
    post.push({ ...r, phase: 'post-patch' });
  }

  // Second, independent pass: the agent verifies the patched source against
  // the original request, now with real post-patch check results.
  const verifyEnvelope = {
    ...envelope,
    files: files.map((f) => (written.has(f.path)
      ? { ...f, content: readFileSync(join(args.repo, f.path), 'utf8') }
      : f)),
    checks: [...baseline, ...post],
    priorEdits: edits,
  };
  console.error('[harness] calling agent for independent post-patch verification…');
  const verifyReport = await callAgent(verifyEnvelope, agentPath);
  process.stdout.write('\n\n---\n\n# Post-patch verification pass\n\n');
  process.stdout.write(verifyReport);
}

// Only run when invoked as a script, so the safety logic above can be imported
// and tested without the harness executing a review as a side effect.
const invokedDirectly = process.argv[1]
  && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedDirectly) {
  main().catch((e) => { console.error(`[harness] ${e.message}`); process.exit(1); });
}

export { main };
