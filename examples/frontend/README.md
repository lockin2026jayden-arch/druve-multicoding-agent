# Frontend subagent

Exists today as the agent's build mode. Plain-language request in, finished HTML, Vite or Next.js
out, with one model call per section.

## What good looks like

- **Design decided in code.** Palette, type, scroll tier, depth tier, sections, portal style and
  interaction layer come from the request deterministically. `/plan` shows them for free.
- **Type in harmony.** A wide geometric display face (Syncopate) takes a casual hand
  (Shadows Into Light, Gloria Hallelujah); serif displays take a formal script. One accent word per
  heading, sized from measured metrics on a shared baseline; longer headings end in a tilted
  `data-accent="note"`. `.kicker` and `.lede` give every section the same rhythm.
- **Interactive by default.** A liquid-glass cursor ribbon that refracts the page beneath it;
  hover moments `label` (marquee pill with animated icon), `trail` (thicker ribbon), `reveal`,
  `tilt`, `magnet`, `lift`. Touch and keyboard users see everything.
- **Scroll that changes with context.** Heavy inertia through 3D, quick through lists, pages that
  slide up, featured work that zooms (`data-zoom`), drawn lines that follow the pen
  (`data-draw`), and a portal out of the 3D screen (`doors`, `iris`, `mirror`, `wipe`).
- **3D that looks photographed.** The scene kit supplies studio light, finishes, bevelled and
  sculpted shapes, per-key legends, glow strips, the exploder, outward callouts, shots, physics
  and the hookups. Section code only describes the object, in short named functions.
- **An exploded view that shows the product.** Labels sit outside the silhouette and each leader
  line leaves its part's outer edge, so nothing covers the object.
- **An intro screen.** A rough blueprint of the subject draws itself while the page loads.

## Examples

| Example | What it shows |
|---|---|
| [keyform-exploded/](keyform-exploded/) | Second build, on the upgraded agent: a two-tone 61-key board with QWERTY legends and dished caps, a filleted closed case over a rainbow light strip, a five-layer exploded view (real switches, a punched plate, a routed PCB) with outward callouts, a mirror portal, a liquid-glass drop on the landing screen, a tabbed explainer, hand-drawn line bridges, and a configurator that renders the real model in three finishes and four views, which you can drag to turn. `replies/` holds the section code; `agent-report.md` is the agent's report. |
| [bounce-physics/](bounce-physics/) | Physics reference: glossy bodies that fall, collide and get pushed by the cursor. The agent's own check flags its flat surfaces. |
| [../oktav/](../oktav/) | Watch reference, first built before the scene kit; in round 6 split back into section replies and rebuilt through the agent with a framed hand-over, a shadowed floor and colour grade, a slider of the real watch rendered in three dials (drag to turn), accordion FAQ, rolling buttons and word-by-word headlines. |

### Measured: three builds of a 3D hero

| | Oktav (no kit) | Keyform v1 (kit) | Keyform v2 (kit) |
|---|---|---|---|
| Subject complexity | watch, 6 parts | 40-key board, plain keys | 61 keys with legends, closed case, glow edge, PCB |
| Hero reply | 31,540 chars | 10,023 | 12,242 |
| Scene JS | 20,413 chars, 297 lines | 5,539, 84 lines | 7,129, 125 lines |
| Longest function | 255 lines | 76 | 32 |
| Functions over 3 parameters | 7 | 2 | 0 |
| Draw calls per frame | 51 to 56 | 14 to 16 | 24 to 26 |
| Hero prompt | 6,941 chars | 11,968 | 14,657 |
| Quality-check findings | none | 1 | none |

### Known issues for your feedback

- Narrow screens: the exploded board is small and its labels are numbers only.
- The close-up shot still sits near the heading on desktop; the board is shifted right but the
  copy can graze the first keys.
- The configurator re-renders at full size on every drag frame; very large screens may feel heavy.
- Physics scene: the settled pile sits at the bottom of the panel; a real page would frame the floor
  mid-screen.

## Feedback so far

- "Font placement is a bit unnatural" (round 1): accent faces sized from measured metrics, sharing
  the heading baseline; wide display faces get capitals and smaller sizes; offsets that sections
  add are stripped.
- "Calligraphy does not fit the futuristic font" (round 2): the pairing rule. Syncopate now takes
  a casual hand like an engineer's note on a blueprint; formal scripts stay with serifs. Headings
  too long for an inline accent take a tilted note on their own line. Base `.kicker` and `.lede`
  classes make the type rhythm the same everywhere.
- "Some burst components could have more detail" (round 1): a detail rule, plus a check for
  primitive-only or flat scenes. Round 2 adds sculpted keycaps, legends from an atlas, a closed
  case, a PCB with traces and chips, and a plate with screws.
- "Arrows cover the product" (round 2): `callouts()` puts labels in columns outside the
  silhouette and starts each leader line on its part's outer edge. A side without room hands its
  labels to the other side. A check flags scenes that place labels themselves.
- "The hover trail is not good" (round 2): rebuilt as a glowing comet.
- "The mouse hover is broken; make it Lusion's liquid glass" (round 3): the ring and the comet are
  replaced by a liquid-glass ribbon. Lusion's own ribbon, caught mid-motion, is a thin twisting
  band that lags the cursor, bends what is under it, splits colour at its edges and fades toward
  the tail. Ours refracts the real page: an SVG displacement filter run per colour channel as a
  backdrop filter, clipped to the ribbon each frame, with a canvas rim light that flips sides at
  each half twist. Chaikin smoothing keeps the curve fluid even at low frame rates; the ribbon
  thickens over links and `trail` elements, reels in when the pointer rests, then stops rendering.
  Also fixed: tilt never worked on zooming panels, because the scroll zoom's transform overrode
  it. Zoom now writes the separate `scale` property.
- "Glass on the landing screen only, bigger and more realistic; one wide rainbow; cleaner edges; real
  product screens" (round 4):
  - The glass now runs only on the landing screen (the element marked `data-liquid`, else the first
    section). Below it the system cursor is back, and the quality pass turns a `trail` there into
    `tilt`.
  - The ribbon is nearly three times wider (half-width 22px, from 8) and longer (44 points, from
    28). Its refraction bends more, with a smoother lens-like field, and it is shaded like a glass
    tube: dark absorption inside both edges, a broad specular band with a sharp core, a magenta and
    warm fringe, and a caustic glint at the head.
  - `texture.rainbow(span)` runs one sweep of hues across the object. The old strip repeated every
    scene unit, which is why it showed as many thin streaks. The Keyform strip is now a recessed band
    under the case, about twice as tall.
  - Bevels of 0.05 or more are rounded fillets (6 segments) instead of flat chamfers, and keycaps
    have dished tops with matching normals. The Keyform case uses a 0.12 fillet and a 0.72 corner
    radius.
  - New `screens()`: the showcase's product screens are rendered from the real model, from four
    named angles (three-quarter, top, profile, detail) and in two extra colourways. Each canvas is
    shot once it has its laid-out size, from the assembled pose, so the hero's scroll state never
    leaks in. A scene that skips it is flagged. The Keyform showcase is now one large screen and
    two smaller ones, captioned with the finish name and one spec line, with no kicker or numbering.
  - `examples/ninefold-atelier/` was removed at your request.
- Round 10: "Remove the white stage and engraving; smoother reel; the overlapped script in the
  Reserve heading looks unnatural":
  - The showcase is now only the heading and the watches.
  - The reel glides more: 1.8s of scrub smoothing (was 1.2), a gentler sideways ease, and a longer,
    softer drop between rows.
  - The Reserve heading's accent word was forced onto its own line by section CSS while the accent
    face has zero line height, so it collided with the line above. The accent is gone; the heading
    is plain display type with a tighter, deliberate line height.
  - Polish pass with screenshots of every section: in "A grid you can feel" the copy sat on top of
    the watch case; the shot now frames the watch further right so text stays on the quiet side.
- Round 9: "Remove the toggle and captions; the hero still looks opaque; the zoom is unnatural;
  replace night mode with a white mode; make the top toolbar work; cleaner transitions, none
  drastic":
  - The hero's washed look was the crystal: a 14% layer with a white body, i.e. a milky film over
    the dial. The kit's `finish.glass` is now black and additive, so it adds only reflections. The
    Oktav hero also lost its colour grade tint, lowered its exposure by about a quarter and
    toned the dial's reflection down; the dial now reads deep blue and the steel shows gradients
    instead of flat white.
  - The showcase lost the bracelet / head-only toggle and the name and description captions. It
    keeps the heading, the watches and one quiet bar inside the stage: a "White stage" button and an
    engraving field (the engraving appears under each watch only when typed).
  - "Night mode" is now a white stage. It sets `data-theme="light"` on the section, so every
    token swaps to the palette's own light colours with no extra CSS; if the page is already light
    it offers a dark stage instead. A fixed nav now takes the palette of the section beneath it,
    so the toolbar stays readable.
  - The toolbar did work as links but had real faults. Its layout CSS used `nth-of-type`, which
    counted the logo, so "Colourways" and "Reserve" were right-aligned and the row looked random;
    it is now two balanced groups around the logo, without numbering. Links jumped instantly,
    "Colourways" landed on the start of the pin, "Reserve" went to the how-it-works section, and
    nothing showed where you were. Now links glide (1.8s), a reel is entered once its zoom has
    finished, a section that another page slides over is entered just before that page arrives,
    the current link is underlined (`aria-current`), "Reserve" goes to the reservation form, and
    the Menu closes on Escape, on an outside click and when a link is chosen. All of this is
    engine behaviour, so any generated page gets it.
  - Transitions, gently: the reel's card starts at 90% (was 80%), centred so its margin is even,
    the previous section only eases back 5% (no rounding or clipping), the section background
    matches the page so the zoom is not a grey box, and the zoom curve is softer.
- Round 8: "The three boxes feel forced; the square transition crops the next screen; the slide is
  too fast; the lines at the end are ugly; scroll slower everywhere":
  - "Finished twice" is now three large rows (image beside text, alternating). Labels moved out of
    the images into a two-line "by machine / by hand" list under each paragraph, which also
    explains the heading. The agent got a media-layout rule: room for imagery, captions beside or
    below it never on top of it, sibling cards aligned, subjects centred.
  - The reel's entrance is now two whole screens at once: the next screen arrives as a smaller
    rounded copy of its full composition (not a cropped window onto it) while the previous section
    shrinks and dims above it, then the new screen zooms up to fill the window. I read "zoom out
    the two screens at the same time" this way; say if you meant something else.
  - The sliding is slower and heavier: 1.6x scroll per pixel of travel, 1.2s of scrub smoothing,
    and each watch grows to 1.5x, turns up to 30 degrees and slides its picture against its frame
    as it crosses the centre, with a push on the whole row. The heading clears once the zoom ends.
  - The ribbons at the end are gone. One remains, between "Finished twice" and "Three ways", drawn
    in real pixels (the first version broke into dashes because of a browser quirk with
    non-scaling strokes). The agent now plans one ribbon per heavy landing page.
  - Every heavy page scrolls about 40% slower (Lenis wheel multiplier 0.62, lower lerp, slower
    quick and heavy zones).
- Round 7: "Bloom is too bright with a white tint; the glass cursor looks unnatural; 'Finished
  twice' reads as a graph; add a head-only option; remove the interest bar; a sudden zoom-in
  product film like Agrumea":
  - The white tint was two things: the grade's lift raised every black, and glow materials were
    multiplied six-fold to clear a bloom threshold, which turned them white. Bloom is now
    selective: a second pass renders only glow materials (everything else black), so lights glow
    in their own colour and metal and paint never haze. Lift defaults to 0.
  - The glass cursor is opt-in (only when the brief asks for a glass or liquid cursor).
  - New `data-reel`: a pinned product film. The stage snaps from a framed card to full screen,
    the first row slides left as the camera moves right, the view drops to the next row, which
    slides the other way; `--reel` lets a heading fade out. Oktav's colourways are now a reel:
    three watches on their bracelets, then three head-only close-ups, with an "On the bracelet /
    Watch head only" toggle.
  - `screens()` gained `variants` (show or hide parts per canvas, here the bracelet) and frames
    only visible parts.
  - "Finished twice" now shows three macro renders of the real watch (brushed case flank beside
    the polished bevel, the stamped dial, the bracelet links), each labelled with what was done
    by machine and by hand, instead of a CSS grid that read as a chart.
  - Typeset, layout and critique guidance became rules and checks: a clarity rule (every visual
    states its claim at a glance; at most four choices per group; no floating bars over
    content), exact type ranges, display tracking clamped at -0.04em, tracking stripped from body
    text, and a flag for fixed elements outside the navigation. Oktav's "Place your interest"
    bar is gone.
- Round 6: "Study nine reference sites; the line and mirror feel forced; more realism and finished
  UI; the agent should be general, not product-only". See
  [../research/reference-study-9-sites.md](../research/reference-study-9-sites.md).
  - Transitions: the default portal is now `frame` (the stage settles into a rounded card inside
    the margins and scrolls on); iris, mirror, doors and wipes only when a brief names them. The
    hand-drawn bridge is gone; a `ribbon` (thick, smooth, uniform accent stroke) draws behind a
    section's type as it scrolls, never pinned or zoomed.
  - Realism: `atmosphere` (graded backdrop dome and fog), `ground` (soft real shadows and a contact
    shadow) and `post` (bloom on light sources only, colour grade, vignette, grain). Bloom first
    caught every reflection on Oktav's polished steel and washed it out; it now uses a high
    threshold and raises only glow materials above it.
  - UI: `.btn` rolling labels, `details[data-accordion]` animated answers, `[data-slider]` drag,
    snap, keys and progress, `data-split` word-by-word headlines, `data-expand` and `data-track`.
  - General art direction: a short world rule for every landing page (one world, film-still
    composition, continuous motion), written as a bar, not a template.
  - Oktav keeps its Syncopate and Monsieur La Doulaise pairing through a pinned font pair the
    planner never picks on its own. Its scene still has a 267-line function and places its own
    labels; the agent flags both and they are left as they were.
- Round 5: "Impeccable settings, more to click, realistic layers, liquid hover, smoother mirror, a
  thicker hand-drawn line between big sections, no play button":
  - Impeccable 4.12's floor is in the agent: kicker labels are banned and removed by the quality
    pass, numbering only when order matters, no gradient text (removed), side stripes and hard
    shadows flagged, browser surfaces themed, tabular figures, 68ch measure, finished control states.
  - The cursor is now a liquid drop: a bead of glass on a spring that stretches with speed and
    wobbles to rest, with a trailing droplet that merges back. A lens map makes it magnify and bend
    hardest at the rim like real glass; over clickable things it swells and blurs the page behind.
    It hides when you scroll off the landing screen. The play-button label cursor is gone.
  - The mirror no longer repaints a full-screen mask each frame: the next section opens through a
    `clip-path` circle with a ring glint moved only by transform, and the scene drops to 1x
    resolution while it is covered.
  - Line bridges replace the forced drawn line after the portal: before the configurator and the
    closing section, one thick hand-drawn stroke holds the screen and draws itself while the view
    pushes in on the pen, only during the draw.
  - Clickable sections: `data-choose` groups. Keyform's "Made to be opened" is now three tabs with
    hand-drawn diagrams; the showcase is a configurator (finish swatches and view thumbnails are
    themselves renders of the model; drag the big screen to turn it).
  - Exploded layers: each switch has a nylon base, a clear top housing, a red cross stem and gold
    pins; the plate is brushed aluminium punched with switch and stabiliser cut-outs (`shape.slots`);
    the PCB has routed traces, silkscreen footprints, gold pads, diodes, an MCU with pins and USB-C.
- "Imitate the keyboard photo": two-tone alphas and modifiers, correct QWERTY order, RGB edge,
  closed case, the same three-quarter angle.
- "Take Lusion's features into the agent": physics, label cursor, zoom, drawn line with camera,
  mirror portal, parts built one by one. See
  [../research/reference-breakdown.md](../research/reference-breakdown.md).
