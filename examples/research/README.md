# Research subagent (proposed)

Goal: answers that are true, with evidence a reviewer can check in one click, so the debugging
and frontend subagents build on facts instead of memory.

## The standard

- **Answer first, then evidence.** One sentence on what is true, then the proof.
- **Primary sources, quoted by location.** Package source at the pinned version (file and line),
  official docs at a URL, or a measurement taken in a real runtime. Blog posts and model memory
  only count as leads.
- **Pin versions.** "Lenis 1.3.28 does X", never "Lenis does X".
- **Separate measured from inferred from unknown**, and say what would settle the unknowns.
- **Answer the question the caller needs.** End with what to do with the answer.
- **Cheap first.** Read the installed or CDN source before searching the web. Measure in a
  browser before reasoning about rendering.

## Examples

| File | Question | Method |
|---|---|---|
| [reference-study-9-sites.md](reference-study-9-sites.md) | What do nine award-level sites do, and what can the agent honestly take from them? | Each site watched from the first frame, scrolled, probed for canvases, fonts and libraries |
| [lenis-lerp-live.md](lenis-lerp-live.md) | Can scroll feel change per section without rebuilding Lenis? | read the pinned dist source |
| [accent-font-metrics.md](accent-font-metrics.md) | Why did mixed script type look unnatural, and how big should each accent be? | measured in Chromium |
| [reference-breakdown.md](reference-breakdown.md) | What do Lusion, Immersive Garden and the keyboard photo do, and where does each feature live in the agent? | sites opened in a real browser |

## How it connects to the others

- **Debugging** sends it a hypothesis to confirm or kill, such as "the shader ignores transparent
  once compiled". Research returns the source lines. See
  [../debugging/parts-never-fade.md](../debugging/parts-never-fade.md).
- **Frontend and backend** ask it before relying on any library behaviour that is not in the
  agent's own code.
- **Manager** spot-checks one cited line per report. A citation that does not say what was
  claimed fails the report.
