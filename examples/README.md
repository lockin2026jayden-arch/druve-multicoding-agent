# Examples: the standard each subagent is held to

These are reference outputs for the Druve multicoder agent: what "good" looks like for each
subagent, built from real work on this project wherever possible. They are the yardstick for
prompts, quality checks and the manager's scorecard, and the place your feedback lands first.

| Folder | Subagent | First example | Status |
|---|---|---|---|
| [frontend/](frontend/) | Frontend | Keyform: exploded 3D keyboard built on the scene kit | built by the agent (replayed model), browser-checked |
| [backend/](backend/) | Backend | Orders API, before and after an audit-driven rewrite | runs, 4 tests pass |
| [research/](research/) | Research | Two evidence-backed answers from this project | sources quoted by line |
| [context/](context/) | Context | A compaction of this project's sessions | template plus filled example |
| [debugging/](debugging/) | Debugging | Two real bugs, symptom to regression check | evidence-backed |
| [manager/](manager/) | Manager | Scorecard of the Keyform build, plus a metrics script | measured, not estimated |

`ninefold-atelier/` and `oktav/` are earlier frontend references. They are frozen and are not
edited by later work.

## How the loop works

1. I build or revise one example at a time.
2. You review it and say what is wrong or missing, as specifically as you can.
3. Each piece of feedback becomes an agent change: a prompt rule, deterministic code, or a
   quality check with a test. Each example's README has a "Feedback so far" section recording
   what changed.
4. The example is rebuilt to show the change took effect.

Feedback that only fixes an example, without changing the agent, does not count as done.
