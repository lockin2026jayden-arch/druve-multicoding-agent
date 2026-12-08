# Examples: the standard each subagent is held to

These are reference outputs for the Druve multicoder agent: what "good" looks like for each
subagent, built from real work on this project wherever possible. They are the yardstick for
prompts, quality checks and the manager's scorecard, and the place your feedback lands first.

| Folder | Subagent | First example | Status |
|---|---|---|---|
| [frontend/](frontend/) | Frontend | Keyform v2: two-tone 61-key keyboard, outward-labelled exploded view, mirror portal; plus a physics example | built by the agent (replayed model), browser-checked |
| [backend/](backend/) | Backend | Orders API, before and after an audit-driven rewrite | runs, 4 tests pass |
| [research/](research/) | Research | Three evidence-backed answers, including the Lusion and Immersive Garden breakdown | sources quoted by line or measured |
| [context/](context/) | Context | A compaction of this project's sessions | template plus filled example |
| [debugging/](debugging/) | Debugging | Two real bugs, symptom to regression check | evidence-backed |
| [manager/](manager/) | Manager | Scorecard of Keyform v2 against v1 and Oktav, plus a metrics script | measured, not estimated |

`oktav/` is the watch reference. `ronaldo/` is the athlete reference (a person built from supplied photos, with leather, turning club chapters, a 3D trophy cabinet and CRT televisions), built through the agent from `ronaldo/replies/`; see `ronaldo/README.md`. It was frozen until the owner asked for it to be upgraded in round 6; it is now rebuilt through the agent from its own section replies (`oktav/replies/`).

## How the loop works

1. I build or revise one example at a time.
2. You review it and say what is wrong or missing, as specifically as you can.
3. Each piece of feedback becomes an agent change: a prompt rule, deterministic code, or a
   quality check with a test. Each example's README has a "Feedback so far" section recording
   what changed.
4. The example is rebuilt to show the change took effect.

Feedback that only fixes an example, without changing the agent, does not count as done.

`pour-over/` is the Blender reference: a porcelain pour-over dripper on walnut (subsurface scattering, bump and normal maps, photon-traced liquid caustics), exported to a glb and a studio light and shown through the agent's `model()` and `studio()`; see `pour-over/README.md`.
