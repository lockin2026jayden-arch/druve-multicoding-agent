# Four things that looked like bugs, and what they were

The loop's step 4 is "probe, don't guess". This round shows why: one of four was real.

| Symptom | First guess | What the probe showed | Verdict |
|---|---|---|---|
| Right-hand exploded-view labels cut off at the screen edge | wrong CSS width | the board's right edge sat 1px from the viewport, so the label column was clamped to `width - 24` with no room for text | **Real bug.** Fixed in the kit: a side with under 190px of room hands its labels to the other side. Tested with layout maths. |
| The intro counter crawled for 9 seconds | the scene never signalled ready | the log showed `data-scene-ready` true, fonts loaded and the page complete at t=0; the counter advanced per animation frame, and a cold network load had made frames slow | **Not a bug, but a weak design.** Made the counter time-based so a slow frame cannot stretch the intro. |
| The label-cursor pill sat 130px from the mouse | the ring's position maths | after a page change the browser fires synthetic mouse moves from its last real pointer position, which pulled the ring there | **Not a bug.** Confirmed by dispatching events at known coordinates and reading the ring back. |
| Physics balls hung in mid-air and energy kept rising | an unstable simulation | the same simulation in Node settled at both 30 and 60 fps; in the browser the balls were still falling because the headless renderer ran at a low frame rate, so simulated time ran slowly | **Not a bug.** Waited for it to settle (energy 0.005), then confirmed the cursor push woke it. |

## What generalises

- **Reproduce in the cheapest environment.** Node settled the physics question in one run.
- **Read the value before reading the cause.** The intro log showed all four conditions true; only
  then did the frame-rate theory make sense.
- **Check what else can move the thing you are measuring.** Synthetic mouse moves, frame rate and
  cold caches all change measurements without any code being wrong.
- **Fix the weak design even when the symptom is not a bug.** The frame-based counter was fragile.
