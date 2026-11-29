# Manager subagent (proposed)

Goal: decide whether code is good, measure how efficient it is, and judge how the agent itself
is working, with numbers wherever a number exists.

## The scorecard: five dimensions, each with evidence

| Dimension | Question | Evidence it uses |
|---|---|---|
| Correctness | Does it do what was asked, including at the edges? | tests run, a real browser or server run, edge probes (bottom of the page, bad input, reduced motion) |
| Efficiency of the code | Is it cheap at runtime? | draw calls, bytes shipped, render-on-demand, instancing, how many requests or queries |
| Efficiency of the agent | Was it cheap to produce? | model calls vs the plan, follow-up calls, characters generated, quality-check findings |
| Auditability | Can a reviewer read it fast? | `metrics.mjs`: function length, parameters, nesting, long lines |
| Standards and process | Did it follow the house rules and verify its own work? | quality-check findings, rules broken, whether verification ran, whether claims match evidence |

Each dimension gets **pass**, **concern** or **fail**, the number behind it, and one fix. The
verdict is ship, ship with fixes, or redo. Any fail is a redo unless the owner accepts it.

## Rules for the manager itself

- **Measure before judging.** "Looks efficient" is not a finding; "16 draw calls" is.
- **Check one claim per report against its evidence.** A report that claims a verification it
  did not run fails the process dimension outright.
- **Compare against the last comparable run**, so the trend is visible (Oktav to Keyform below).
- **Feed findings back** as an agent change, the same way as owner feedback.

## Tools

[`metrics.mjs`](metrics.mjs) is a dependency-free code-metrics script:

```bash
node examples/manager/metrics.mjs <file>...
```

It caught a 4-parameter function and a 121-character line in my own backend example before it
shipped.

## Example

[scorecard-keyform.md](scorecard-keyform.md) is the scorecard for the first scene-kit build,
against the watch build before it.
