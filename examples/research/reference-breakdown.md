# Reference breakdown: Lusion, Immersive Garden and the keyboard photo

**Answer:** each feature you named maps to a mechanism the agent now has. Where I could look at a
site I measured it; where I worked from your description I say so.

**Asked by:** you, with three references and a list of features. **Method:** the keyboard photo and
both sites opened in a real browser at 1440×900; Lusion's later sections come from your
description, because its page keeps the scroll locked to one screen under automated scrolling.

## Measured

| Reference | What was observed |
|---|---|
| Lusion hero | A rounded dark panel filled with glossy blue, black and white jack-shaped objects tumbling and colliding; 3 canvases; Aeonik type; a centred statement in the header with pill buttons (Let's talk, Menu); "+" crosshair marks and "scroll to explore" under the panel; the panel shrinks away on scroll into a light page with very large light-weight headings ("Bold Ideas, Brought to Life"). |
| Immersive Garden | A plaster bas-relief of bird sculptures in flat grey; 12 canvases; a classic serif (PSTimes) used small; almost no interface (Menu, See all projects, Scroll down); a 000 to 100 loading counter. |
| Keyboard photo | A 61-key two-tone board: black alphas, white modifiers, black spacebar; solid black case with a rainbow glow strip along its front and right edges; full QWERTY legends with F-row secondaries; viewed from above at a three-quarter angle, long edge descending to the right. |

## Mapped to the agent

| You named | Mechanism | Where |
|---|---|---|
| Objects with custom physics on the landing page | `physics()`, `pointer()`, `live()` in the scene kit: gravity, bounce, collisions, cursor push, frames only while moving | kit; tested with simulated bodies and in a real page |
| Cursor that turns into "Play Reel" text with a small animated play icon | `data-hover="label"` with `data-cursor-text` and `data-cursor-icon`: the ring becomes an accent pill with a marching marquee | motion engine; real-browser check |
| Custom cursor trails and reveals | `trail` (glowing comet laid down by distance), `reveal`, `tilt`, `magnet`, `lift` | motion engine |
| Featured work zooming in and out as you scroll | `data-zoom="0.85,1,0.85"` | motion engine |
| Hand-drawn calligraphic line, with scroll and camera zoom | `data-draw` on an SVG draws strokes in order; `data-draw-camera` zooms toward the pen tip and back | motion engine; real-browser check |
| Astronaut falling into a mirror-like thing | portal style `mirror`: an iris with a bright glint along its edge, and the next page settling from a slight zoom; the scene is told to make the object fall in | motion engine and 3D rule |
| Parts created one by one | the entrance builds the object with the exploder in reverse | 3D rule |
| Exploded view that does not hide the product | `callouts()`: label columns outside the silhouette, leader lines from each part's outer edge | kit; tested in layout maths and a real page |
| Realistic product like the photo | `shape.cap`, `atlas()` and `decals()` for per-key legends, `texture.rainbow()` with `finish.glow()` | kit |
| Restraint (Immersive Garden) | one display voice, small tracked labels (`.kicker`), one sentence under a heading (`.lede`) | base CSS and type rule |

## Not copied, on purpose

- Photoreal studio rendering and real models. The agent builds from code, so it gets close in
  lighting and detail but not to a modelled-and-baked asset.
- Lusion's layout and proprietary type. The agent takes the behaviours (physics, cursor label,
  zoom, drawn line), not their pages.

## Not verified

- Lusion's featured-work and play-reel sections were not looked at directly; the zoom and cursor
  label follow your description.
- Reduced motion and real touch devices for the new effects.
