# Frontend subagent

Exists today as the agent's build mode. Plain-language request in, finished HTML, Vite or Next.js
out, with one model call per section.

## What good looks like

- **Design decided in code.** Palette, type, scroll tier, depth tier, sections, portal style and
  interaction layer come from the request deterministically. `/plan` shows them for free.
- **Type that sits naturally.** Preferred faces (Syncopate, Cinzel Decorative, Monsieur La
  Doulaise, Oooh Baby, Shadows Into Light, Gloria Hallelujah). One accent word per heading, sized
  from measured metrics, on the word the heading is about.
- **Interaction by default.** Cursor ring plus `data-hover` trail, reveal, tilt, magnet or lift.
  Touch and keyboard users see everything.
- **Scroll that changes with context.** Heavy inertia through 3D, quick through lists, pages
  that slide up, and a portal opening out of the 3D screen.
- **3D that looks photographed.** The scene kit supplies studio light, finishes, bevelled shapes,
  the exploder, hotspots, shots and the hookups. Section code only describes the object, and every
  part carries real detail.
- **An intro screen.** A rough blueprint of the subject draws itself while the page loads.

## Examples

| Example | What it shows |
|---|---|
| [keyform-exploded/](keyform-exploded/) | First build on the scene kit: an exploded 40% keyboard with a doors-y portal, hover layer and intro. `replies/` holds the section code the replayed model returned; `agent-report.md` is the agent's own report. |
| [../oktav/](../oktav/) | Watch reference, built before the scene kit. Frozen. |
| [../ninefold-atelier/](../ninefold-atelier/) | First build-mode site. Frozen. |

### Keyform, measured

| | Oktav hero (no kit) | Keyform hero (kit) |
|---|---|---|
| Scene JS | 20,413 chars, 297 lines | 5,539 chars, 84 lines |
| Whole section reply | 31,540 chars | 10,023 chars |
| Output-capped calls (about 4k chars each) | about 8 | about 3 |
| Draw calls | 51 to 56 | 14 to 16 |
| Quality-check findings | none | 1 (accent on "one") |

### Known issues for your feedback

- The hotspot label column sits on top of a wide object: a keyboard is far wider than a watch.
- The exploded chapter separates late, so its labels are on screen only from progress 0.68 to
  0.72, before the portal takes over.
- The hero copy overlaps the keyboard on the first screen.
- Keycap legends are one repeated letter, because instanced keys share one texture.

## Feedback so far

- "Font placement is a bit unnatural." Accent faces are now sized from measured metrics and share
  the heading baseline. Wide display faces get capitals and smaller sizes. Offsets that sections
  add are stripped, and filler-word accents are flagged.
- "Some burst components could have more detail." The exploded-view rule now carries a detail
  rule (no bare primitives; real features, finish and edge highlight on every part). A quality
  check flags primitive-only or texture-less scenes. The scene kit makes detail cheap.
