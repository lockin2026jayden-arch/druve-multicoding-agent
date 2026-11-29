# Backend subagent (proposed)

Goal: server code a reviewer can audit quickly. Concise functions, few parameters, one obvious
place for each rule.

## The standard, as checkable rules

| Rule | Why it helps an audit | Checked by |
|---|---|---|
| A pure core and a thin shell: rules in pure functions, I/O only at the edge | A rule can be read and tested without a server | layout review |
| Functions of 30 lines or fewer | Fits on one screen | `manager/metrics.mjs` |
| 3 parameters or fewer; pass one object for more | Call sites stay readable; no argument-order bugs | `manager/metrics.mjs` |
| Nesting of 3 or less, using guard clauses | No arrow-shaped code to trace | `manager/metrics.mjs` |
| Errors as return values (`{ error }` or `{ status, error }`) at boundaries; throw only for bugs | Every failure path is visible in the code | review |
| Money in integer cents, time passed in (`now`), no hidden globals | Arithmetic and tests are deterministic | review, tests |
| Named constants for every business number | Rates and limits are found in one place | review |
| Every rule has a test named for the behaviour | The test list reads like the spec | `node --test` |

## Example: orders API

[`orders-api/before/server.mjs`](orders-api/before/server.mjs) works but resists review.
[`orders-api/after/`](orders-api/after/) has the same behaviour, plus fixes:

| | Before | After |
|---|---|---|
| Longest function | 41 lines | 10 lines |
| Most parameters | 9 | 3 |
| Deepest nesting | 6 | 3 |
| Lines over 120 characters | 2 | 0 |
| Tests | none | 4, all passing |

Bugs the rewrite removed:
- **Float money.** The before version prices 189.99 as a float and rounds at the end.
- **Fragile ordering.** The before version only avoids partial reservations because the
  decrement loop happens to come after the check-and-price loop. After the rewrite, "check every
  line, then reserve" is a named step with its own test.
- **Hidden parameters.** Two parameters (`sendEmail`, `debug`) do nothing.

The metrics script also caught two slips in my own first "after" draft: a 4-parameter function
and a 121-character line. That is the manager working as intended.

Run it:

```bash
node --test examples/backend/orders-api/after/orders.test.mjs
```

## How the subagent should work (brainstorm)

1. **Read before writing.** Map the existing modules, conventions and tests. Match them unless
   they break a rule above, and say so when they do.
2. **Spec as tests first.** One test per behaviour, named in plain language, before the
   implementation.
3. **Write the core, then the shell.**
4. **Self-audit with the metrics script.** Fix anything over the limits before returning.
5. **Report.** What changed, which rules it follows, and what it did not check (load, security,
   concurrency).
