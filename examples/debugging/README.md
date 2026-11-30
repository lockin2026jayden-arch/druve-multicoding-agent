# Debugging subagent (proposed)

Goal: find bugs early, explain them precisely, and make each one impossible to repeat. It works
as a loop with research (prove the cause) and review (prove the fix and add the guard).

## The loop

1. **Symptom, stated exactly.** What was seen, where, under what input, and what was expected.
   No diagnosis yet.
2. **Reproduce cheaply.** The smallest page, test or command that shows it, ideally scripted so
   it can be re-run.
3. **Hypotheses, ranked.** Two or three plausible causes, each with what would kill it.
4. **Probe, don't guess.** Instrument (a debug copy, a logged value, a projection to screen) and
   keep the probe out of the shipped code.
5. **Research the mechanism.** Hand the surviving hypothesis to research for source-level proof.
   A fix without a known mechanism is a workaround and must be labelled as one.
6. **Fix at the right layer.** Patch the generator, rule or shared code, not only the one output.
7. **Guard.** Add a test, quality check or prompt rule that would have caught it. Review confirms
   the guard fails without the fix.
8. **Record.** One case file in this format.

## Finding bugs before they are reported

- **Probe the edges on purpose:** maximum scroll, empty input, reduced motion, touch, narrow
  screens, a folder name with spaces, a slow network.
- **Turn every past bug into a check.** The quality pass now carries several (accent offsets,
  hover clashes, missing `scene:ready`, an unwired portal, primitive-only scenes).
- **Read the metrics.** A 9-parameter function or nesting 6 deep is where bugs hide; see
  `../manager/metrics.mjs`.

## Case files

| File | Bug | Found by |
|---|---|---|
| [parts-never-fade.md](parts-never-fade.md) | Faded 3D parts stayed fully visible | screenshot review |
| [reveal-never-fires.md](reveal-never-fires.md) | Footer content stayed invisible at the bottom of the page | browser check at maximum scroll |
| (in backend/) | Server never started from a folder with a space in its name | running the example, not just its tests |
| [apparent-bugs.md](apparent-bugs.md) | Four things that looked like bugs: one real (clipped labels), three not | probes before fixes |
