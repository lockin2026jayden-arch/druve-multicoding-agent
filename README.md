# Codebase Review Team — a Druve agent

A coordinated code-review team for a Druve hire: a main **orchestrator** plus five
specialist roles (**debugger**, **planner**, **workflow organizer**, **worker/coder**,
**independent reviewer**). It inspects an authorized codebase, reports evidence-backed
defects, and — when you authorize it — produces verified patches and gets them
independently checked.

```
index.mjs                 the Druve agent (single file, publishable)
tools/druve-review.mjs    local harness: reads files, runs checks, applies patches
tools/check-policy.mjs    pre-publish gate against Druve's review rules
test/                     56 tests, including full runs through the real Druve CLI
```

---

## What Druve actually gives an agent

Everything below was read from the installed `@druve/cli@0.6.0` source, not assumed.
It shapes the whole design, so it is worth stating up front.

| Fact | Where it is enforced |
|---|---|
| The entire contract is `handleMessage(input, providerConfig, context)` returning a string | `bin/druve.mjs:243-247`, `src/mcp.mjs:38-41` |
| `input` is a single **string** | `bin/druve.mjs:355` |
| `context` is **exactly** `{ getBrowser }` — no filesystem, no exec, no storage | `bin/druve.mjs:102` |
| The model client is single-turn: `complete(string) → Promise<string>`. No tool loop, no history, no model choice | `src/providers.mjs` |
| A **published agent is one file** — `fetchGithubAgent` downloads a single raw file into an empty temp dir and vendors only `@druve/cli/providers`, so relative imports cannot resolve | `src/github.mjs` |
| Agents get **no durable storage** — `src/storage.mjs` is CLI-internal and absent from `package.json` `exports` | `package.json`, `src/storage.mjs` |
| Review policy forbids `child_process`, `eval`, `new Function`, raw `fs`/`net`/`http`/`https`, `process.env` | druve.ai/build/guide |

### Three consequences, stated plainly

1. **This agent cannot read your disk or run your tests.** It has no filesystem and no
   process execution. The caller supplies file contents and check results; the agent
   reasons over them. Every check line in a report is attributed to whoever ran it, and
   the agent never claims an execution it did not perform — it cannot perform any.

2. **Druve has no subagent primitive.** "Delegation" here means each role runs as a
   **separate, context-isolated model call**, built from only the context that role is
   entitled to, dispatched concurrently where the dependency graph allows. That is real
   per-role inference isolation with real concurrency. It is **not** independently
   executing subagent processes with their own tools, and nothing in the code or the
   report describes it as such.

3. **Task state has nowhere durable to live.** The authoritative ledger is held in an
   explicit `TaskStore` for the run and emitted in the report's machine-readable tail, so
   the caller can persist it (`--state`). It is never reconstructed from prose.

---

## The roles

Each role is a prompt builder in `index.mjs` (`prompts.*`) plus a schema validator. A
role's output is only accepted if it parses and matches its schema.

| Role | Gets | Returns | Never |
|---|---|---|---|
| **Orchestrator** (the file itself) | everything | the final report | delegates outside the ledger |
| **Planner** | path inventory + check summaries — **no file bodies** | focus areas, risks, acceptance criteria | authorizes changes or widens scope |
| **Debugger** | only its own focus area's source | findings with trigger / expected / observed / evidence / validation / smallest fix | cites a file outside its assigned targets |
| **Workflow organizer** | the task ledger — **never any code** | duplicates, ownership conflicts, stalls, missing evidence | overrides the orchestrator (advisory only) |
| **Worker/coder** | one finding + only the file it owns | exact-match edits, behaviour change, remaining concerns | edits a path it does not own |
| **Independent reviewer** | the artifact (patch or findings) + source — **not the author's reasoning** | upheld / downgraded / rejected, regression risk, verification limits | claims a test passed that nobody ran |

The orchestrator skips roles that would be ceremony: a single investigation with no
detected coordination issue does not summon the workflow organizer.

---

## Modes

**Review** — inspect and report. Cannot mutate. No worker is ever dispatched, and a hard
invariant throws if a review run somehow produced an edit.

**Repair** — requires `authorization.repair === true` *and* a non-empty
`authorization.allowedTargets`. The envelope is rejected otherwise.

A repair request that already carries `priorEdits` is treated as a **verification pass**:
it re-reads the patched source and verifies those edits rather than attempting to repair
already-repaired code.

---

## Running it

```bash
npm install
npm run verify          # policy scan + 56 tests
```

Point the harness at a repository. It collects files, runs your checks, calls the agent
through the real `druve dev test`, and prints the report:

```bash
node tools/druve-review.mjs \
  --repo /path/to/repo \
  --scope "auth middleware and session handling" \
  --check "unit=npm test" \
  --state ./ledger.json
```

Authorized repair, scoped by file ownership, writing only with `--apply`:

```bash
node tools/druve-review.mjs \
  --repo /path/to/repo --mode repair --apply \
  --allow "src/**/*.mjs" \
  --scope "fix the failing cart tests" \
  --check "unit=npm test"
```

The harness then re-runs the checks and calls the agent again for independent post-patch
verification. Without `--apply` it prints the proposed edits and writes nothing.

`--check "name=command"` is executed **by the harness**, on your machine, and reported to
the agent as evidence. The agent never runs it.

### Provider

The agent never sees an API key. `druve dev test` resolves a provider from
`DRUVE_DEV_PROVIDER` → `ANTHROPIC_API_KEY` → `OPENAI_API_KEY`, falling back to Druve's
built-in `echo` provider. `echo` returns its input unchanged and cannot analyse code, so
the agent refuses it up front with a pointer to `druve setup <hire-id>` rather than
running every role into failure and reporting "no findings".

For a customer hire, `druve setup <hire-id>` stores the provider in
`~/.druve/providers/<hire-id>.json` and it never leaves the machine.

---

## Calling the agent directly

`input` is a JSON envelope string:

```json
{
  "mode": "review",
  "scope": "cart totals",
  "repo": { "root": "/path", "revision": "<sha>", "workingState": "clean" },
  "files": [{ "path": "src/cart.mjs", "content": "…" }],
  "checks": [{ "name": "unit", "exitCode": 1, "phase": "baseline",
               "executedBy": "caller", "output": "…" }],
  "authorization": { "repair": false, "allowedTargets": [] },
  "priorEdits": []
}
```

Anything that is not an envelope gets a usage response, never a guessed review.

---

## Safety properties, each covered by a test

- **Review mode cannot mutate.** No worker dispatched; a hard invariant throws if edits appear.
- **Repair needs explicit authorization** plus a file-ownership scope, or the envelope is refused.
- **File ownership is enforced in code.** An edit outside a worker's owned path fails the task.
- **Patches must apply cleanly and uniquely.** The agent holds the file text, so it verifies each
  anchor matches exactly once before emitting anything. Ambiguous or missing anchors fail the task.
- **Truncated files are never patched** — uniqueness proven against truncated text proves nothing
  about the real file.
- **Path traversal is refused at both layers.** `src/**` textually matches
  `src/../../../etc/passwd`; glob matching alone is not containment, so paths are validated and the
  harness re-checks containment against the repo root before any write.
- **Dependencies are enforced, not decorative.** A task with incomplete upstream work is blocked
  before it costs a model call.
- **A task cannot complete without both a deliverable and evidence** — the transition is refused and
  becomes an explicit failure.
- **Malformed or invalid role output is a failure**, retried at most twice for transient causes.
  A provider 401/403 is not retried, because it will fail identically and only burns your quota.
- **The report is not forgeable by its own input.** Model-supplied text is collapsed to a single
  line before rendering, so planted content cannot forge a heading; backticks in the JSON tail are
  escaped as ```, which is valid JSON that round-trips losslessly and cannot close the fence.
- **Secrets are redacted** from every prompt and from the report. The harness never collects
  `.env`, `*.pem`, `*.key`, `credentials.json` or `secrets.*` at all.

---

## What has and has not been exercised

**Executed successfully:**

- `npm run verify` — policy scan clean, 56/56 tests pass.
- Full runs through the **real Druve CLI** (`npx @druve/cli dev test index.mjs …`), including the
  harness driving that same path.
- A controlled defect (off-by-one in `test/fixtures/sample-repo/src/cart.mjs`) produced an
  evidence-backed `reproduced` finding; authorized repair emitted a verified patch; the harness
  applied it; the check went `exit=1` → `exit=0`; the independent verification pass upheld it and
  attributed the result as *fixed by the patch*.
- Failure paths: invalid role output, a role declaring its own error, bad patch anchors, ownership
  violations, out-of-scope findings, unmet dependencies — all produce explicit `failed`/`blocked`
  states with recorded blockers.

**Not exercised:**

- **A real model provider.** No `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` is set in this environment,
  and running against a hire's stored key would spend real money. Every end-to-end run above used a
  local OpenAI-compatible stub (`test/mock-provider.mjs`) through the genuine `custom` provider
  path — real CLI, real provider shim, real HTTP, real orchestration; only the model is substituted.
  To exercise it for real:

  ```bash
  ANTHROPIC_API_KEY=... node tools/druve-review.mjs --repo . --scope "..." --check "unit=npm test"
  ```

- **Publishing.** Nothing has been published or deployed. `druve publish` and the Build wizard were
  not run, and no marketplace listing exists. The agent passes the local policy gate, but "passes
  Druve review" is a claim only Druve's own reviewers can make.
- **Browser scopes.** This agent declares none and never calls `context.getBrowser()`.
