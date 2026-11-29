# Scorecard: Keyform build (scene kit), compared with Oktav (before the kit)

**Verdict: ship with fixes.** The kit did what it was built for. The fixes are layout and timing
problems in the generated hero, plus two agent-level gaps listed at the end.

Section code came from me through the replay provider, not a real model, so this scores the
agent's pipeline and standards rather than model quality.

## Correctness: concern

- **Passed (real browser at 1440×900, dark):**
  - The intro drew and left.
  - The doors-y portal opened, with parts flying past the camera.
  - The hotspots and leader lines tracked the parts.
  - No console errors.
- **Concerns:**
  - The label column sits over the keyboard, a wide object.
  - The labels are on screen only from progress 0.68 to 0.72. The burst (55% of a shot spanning
    0.42–1) reaches 90% separation at 0.68 and finishes at 0.74, but the portal takes over at
    0.72.
  - The first-screen copy overlaps the model.
- **Not checked:** phone width, reduced motion, light theme.
- **Fix:** let `hotspots()` choose the label column on the side away from the object's projected
  centre, and have the exploded rule end the burst by 60% of its chapter.

## Efficiency of the code: pass

| | Oktav | Keyform |
|---|---|---|
| Draw calls per frame | 51–56 | 14–16 |
| Renders | on demand | on demand (kit `stage`) |
| Page weight added by the kit | none | 15.6 KB, once |

## Efficiency of the agent: pass

| | Oktav | Keyform |
|---|---|---|
| Model calls | 7 | 5 |
| 3D section reply | 31,540 chars | 10,023 chars (−68%) |
| Scene JS | 20,413 chars, 297 lines | 5,539 chars, 84 lines (−73%) |
| Calls the 3D section would need at Druve's 1024-token cap | about 8 | about 3 |
| 3D section prompt | 6,941 chars | 11,968 chars (+72%) |

The prompt growth is the trade: the kit's API listing costs input tokens on every 3D call.
Input is cheaper than output and there are fewer calls, but it needs watching on the real run.

## Auditability: concern

From `metrics.mjs` on the scene JS:

| | Oktav | Keyform |
|---|---|---|
| Longest function | `start`, 255 lines | `build`, 76 lines |
| Functions over 3 parameters | 7 | 2 |
| Lines over 120 characters | 48 | 15 |

Much better, but `build` is still 76 lines. **Agent fix:** tell 3D sections to split scene code
into `parts()`, `story()` and `labels()`, each under 30 lines.

## Standards and process: pass

- The quality pass caught a filler-word accent ("Hold *one*") in the CTA. It was flagged, not
  fixed, which is correct, because the wording is the model's call.
- Verification ran: tests, policy scan, the repair lifecycle, and a browser check before the
  commit.
- Claims spot-checked: "14–16 draw calls" matches the measured counter output, and "−68%" matches
  10,023 / 31,540.

## Feeds back into the agent

1. `hotspots()`: put the label column on the side away from the object.
2. The exploded rule should finish the burst by 60% of its chapter, so labels get time on screen.
3. The 3D rule should split scene code into named functions under 30 lines.
4. Measure the 3D prompt's input cost on the real run, and trim the kit API listing if it hurts.
