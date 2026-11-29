# Can scroll feel change per section without rebuilding Lenis?

**Answer:** yes. Lenis 1.3.28 reads `this.options.lerp` on every wheel or touch event, so setting
`lenis.options.lerp` while the page runs changes the feel from the next scroll input onward.

**Asked by:** frontend, while designing `data-feel="heavy"` and `data-feel="quick"` zones.

## Evidence (measured)

Source: `https://cdn.jsdelivr.net/npm/lenis@1.3.28/dist/lenis.mjs`, the exact version the agent
pins.

| Line | What it shows |
|---|---|
| 431 | The constructor default is `lerp = .1`. |
| 441, 451 | Options are kept on `this.options`, including `lerp`. |
| 633–637 | On each virtual-scroll event, `this.scrollTo(this.targetScroll + delta, { ... lerp: this.options.lerp ... })` reads the option at call time, not a copy taken at construction. |
| 750 | `scrollTo` defaults `lerp` to `this.options.lerp` for programmatic scrolls as well. |

## Inferred

- An in-flight scroll keeps the lerp it started with until the next input. Changes are therefore
  felt within one wheel tick, which is fine for section-sized zones.
- Touch with `syncTouch` uses `syncTouchLerp` instead (line 635), so feel zones do not apply to
  touch in that mode. The agent does not enable `syncTouch`.

## Not verified

- Behaviour in future Lenis versions. The agent pins 1.3.28, so re-check this when bumping it.

## What we did with it

The motion system sets `lenis.options.lerp` to 0.045 (heavy) or 0.2 (quick) when a
`[data-feel]` zone is active, and 0.1 otherwise. The cost is one ScrollTrigger per zone and no
Lenis rebuild.
