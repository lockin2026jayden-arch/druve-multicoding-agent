# Scorecard: Keyform v2 (upgraded agent), compared with Keyform v1 and Oktav

**Verdict: ship with fixes.** The round-1 fixes held and the round-2 feedback is built in. What
remains are layout polish on narrow screens and cost items that only a real-model run can settle.

Section code came from me through the replay provider, not a real model, so this scores the
agent's pipeline and standards rather than model quality.

## Correctness: pass, with concerns

- **Passed (real browser, 1440×900, dark):**
  - The intro drew and left in about 4 seconds on a warm load.
  - The mirror portal opened with a bright glint, and the board tumbled into it.
  - The exploded view showed five distinct layers; every label sat outside the silhouette and each
    leader line started on its part's outer edge. Nothing covered the product.
  - The label cursor, tilt, magnet and lift all responded to a real mouse. (Round 4 replaced the comet with liquid glass on the landing screen; the showcase screens now come from the 3D model.)
  - The scroll-drawn line zoomed 2.3× toward its pen tip; featured-work panels zoomed at
    different rates.
  - Physics: bodies fell, settled to rest, then moved when the cursor pushed them.
  - No console errors.
- **Concerns:**
  - On narrow screens the exploded board is small; its numbered labels sit close to the heading.
  - The close-up shot still lets the first keys sit near the heading on desktop.
  - Reduced motion and a real touch device were not tested for any new effect.
- **Round-1 fix confirmed:** the burst now finishes by progress 0.56, so labels are on screen from
  about 0.56 to 0.72 (previously only 0.68 to 0.72).

## Efficiency of the code: pass

| | Oktav | Keyform v1 | Keyform v2 |
|---|---|---|---|
| Draw calls per frame | 51 to 56 | 14 to 16 | 24 to 26 |
| Renders | on demand | on demand | on demand (physics runs frames only while moving) |
| Kit shipped in the page | none | 15.6 KB | 25.4 KB |

v2 draws more because it has more: 61 keys with separate legend decals, a PCB and a glow ring.
The kit grew by 10 KB (decals, physics, callouts).

## Efficiency of the agent: concern

| | Oktav | Keyform v1 | Keyform v2 |
|---|---|---|---|
| Model calls | 7 | 5 | 6 |
| Hero reply | 31,540 chars | 10,023 | 12,242 |
| Calls at Druve's 1024-token cap | about 8 | about 3 | about 3 to 4 |
| Hero prompt | 6,941 chars | 11,968 | 14,657 |

Reply size is fine. The prompt is not: it has grown 22% since v1 and is more than twice Oktav's,
because every round adds rules and kit functions to it. That is input cost on every 3D call.
**Fix on the next real run:** measure the input tokens, and if it hurts, replace the kit listing
with a shorter signature list and move the detail rules into the kit's own comments.

## Auditability: pass

From `metrics.mjs` on the hero's scene JS:

| | Oktav | Keyform v1 | Keyform v2, first draft | Keyform v2, final |
|---|---|---|---|---|
| Longest function | 255 lines | 76 | 94 | 32 |
| Functions over 3 parameters | 7 | 2 | 1 | 0 |
| Lines over 120 characters | 48 | 15 | 20 | 19 |

The script flagged my own first v2 draft: a 94-line `build` function. That became an agent
rule (small named functions of 30 lines or fewer, one options object past three inputs) and a
check that flags any scene function over 60 lines. The final page splits into `layout`,
`makeCaps`, `makeSwitches`, `makePlate`, `makePcb`, `makeCase` and `direct`. `direct` is 32 lines,
two over the target, and 19 lines still run past 120 characters.

## Standards and process: pass

- The quality pass found nothing on the final keyboard page. On the physics page it correctly
  flagged flat surfaces ("no textures or maps").
- A real bug was found by testing, not by the checks: the right-hand labels clipped at the screen
  edge. The fix is in the kit (a side without room hands its labels to the other side) with
  tests.
- Several apparent bugs were not bugs: a slow intro counter was a cold network load, a drifting
  cursor pill was synthetic mouse moves from the page changing under a parked pointer, and slow
  physics was a low frame rate in a headless browser. Each was checked before being dismissed. The
  intro counter is now time-based so a slow frame cannot stretch it.
- Claims spot-checked: "24 to 26 draw calls" and "longest function 32" match the measured output.

## Round-1 follow-ups, status

1. Put the label column away from the object: **done** (outward callouts).
2. Finish the burst earlier in its chapter: **done**, as a rule and in the page.
3. Split 3D code into short named functions: **done**, as a rule and a check.
4. Measure the 3D prompt's input cost: **open**, now more pressing (14,657 chars).

## Feeds back into the agent

1. Cut the 3D prompt (see above).
2. Make narrow-screen exploded views a rule: frame the object at the top of the screen and keep the
   chapter text below it.
3. Keep the heading clear of the close-up shot: shift the camera by the width of the copy column,
   in the kit, not per page.
