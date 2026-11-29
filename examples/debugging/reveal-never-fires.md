# Footer content stayed invisible at the bottom of the page

## Symptom

On heavy-scroll pages (Lenis with GSAP ScrollTrigger), the footer's `data-reveal` elements never
appeared, even with the page scrolled all the way down. Expected: they fade in like every other
reveal.

## Reproduce

Build any heavy page whose last section is shorter than 15% of the viewport below its reveal
line, scroll to the very bottom, and the reveal never runs.

## Hypotheses

| Hypothesis | Would be killed by |
|---|---|
| The trigger was never created | checking that a trigger exists for the element |
| The trigger's start position is unreachable | comparing its start with the maximum scroll |

## Probe and mechanism

The trigger existed. Each reveal used `start: "top 85%"`, which fires when scroll passes the point
where the element's top meets 85% of the viewport. For a footer near the end, that point was
beyond the largest possible scroll position. Scroll can reach the maximum but never pass it, so
`onEnter` never fired. A second case had the same shape: a call to action at 771px with the
trigger line at 765px was hidden on load until the visitor scrolled.

## Fix

- Elements already on the first screen animate on load (start "top bottom").
- An end-of-page check (not a ScrollTrigger) reveals everything still hidden once the visitor
  reaches the bottom.
- Both are in the shared motion system, so every generated page gets them.

## Guard

- The visual review routine now checks generated pages at maximum scroll.
- **Gap:** `test/build.test.mjs` runs the emitted motion script against a fake DOM, but no test
  yet scrolls that fake DOM to the bottom and asserts the end-of-page reveal. That test is the
  missing guard for this bug.
- Lesson for the loop: test the boundaries (first screen, last pixel), not just the middle.
