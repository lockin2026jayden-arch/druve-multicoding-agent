---
name: verify
description: Build, run and drive the Druve Codebase Review Team agent to capture runtime evidence. Use when verifying a change to index.mjs, tools/druve-review.mjs, or tools/check-policy.mjs.
---

# Verifying this repo

The surface is a **CLI**, twice over: the published agent runs under `npx @druve/cli dev test`,
and the local harness (`tools/druve-review.mjs`) drives that same path. Verify by running them,
not by importing functions.

## Environment

Node is not always on PATH here: `export PATH="$HOME/.local/node/bin:$PATH"` (v22+).

`node --test <dir>` is broken on this Node version — it resolves the directory as a *module* and
fails with `MODULE_NOT_FOUND`, which looks like a test failure. Always name files:
`node --test test/*.test.mjs`. The same trap applies to any `--check` command you pass the harness;
`node --test src/` will report a false red.

## Drive the agent directly

```bash
npx @druve/cli dev test index.mjs '<json envelope>'
```

With no provider env var this hits Druve's `echo` provider and the agent refuses up front. For a
deterministic run, start the stub and export it:

```bash
node test/serve-mock.mjs <scenario> > /tmp/mock.json &   # prints DRUVE_DEV_PROVIDER JSON
export DRUVE_DEV_PROVIDER="$(cat /tmp/mock.json)"
```

Scenarios live in `test/mock-provider.mjs` (`healthy`, `no-findings`, `coupled-signature`,
`malicious-worker`, `one-debugger-fails`, `reviewer-rejects-patch`, `bad-patch-anchor`,
`report-injection`, …). The stub is a real OpenAI-compatible endpoint reached through the genuine
`custom` provider — only the model is substituted.

## Drive the whole lifecycle

```bash
cp -R test/fixtures/sample-repo/src /tmp/play/          # defective fixture
node tools/druve-review.mjs --repo /tmp/play --mode repair --apply \
  --allow "src/cart.mjs" --scope "cart subtotal" \
  --check "unit=node --test src/cart.test.mjs" --state /tmp/ledger.json
```

Expect `exit=1` → `applied edit` → `exit=0` → post-patch verification pass.

`test/fixtures/coupled-repo/` is the multi-file fixture: patching only `api.mjs` still fails, so a
green check there proves genuine cross-file coordination.

## Reading the evidence

Every report ends with a ```json block. Parse it — that is the machine-readable truth:

```bash
node -e 'const fs=require("fs");const j=JSON.parse(fs.readFileSync(process.argv[1],"utf8")
  .match(/## Machine-readable state\s*```json\s*([\s\S]*?)```/)[1]);console.log(j)' report.md
```

Check `edits`, `withdrawnEdits`, `independentReview.status`, `taskLedger[].status`, `modelCalls`.
Backticks inside it are escaped as ``` and round-trip through `JSON.parse`.

## Gotchas

- `pkill -f serve-mock.mjs` after each run or the port lingers.
- `npm run verify` = policy scan + tests. The policy scan does a **raw-text** scan: never write
  the literal forbidden API names in `index.mjs`, even in a comment — Druve's real reviewer
  rejected a build for exactly that.
