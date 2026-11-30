# What nine reference sites do, and what the agent can honestly take from them

**Asked by:** the owner, with nine sites as the quality bar for "good from a human perspective".
**Method:** each site loaded in Chromium at 1440 by 900, watched from the first frame through the
intro, scrolled section by section, and probed in the console for canvases, WebGL version, fonts
and scroll library. The browser pane ran hidden at about 2 frames per second, so timing and feel
are inferred from still frames and the code's behaviour, not felt.

**Humility note:** these sites are made by studios with modellers, shader engineers and weeks of
art direction per scene, usually with hand-built glTF models and baked lighting. The agent writes
code in one pass per section, with no assets. It can take their *principles* and some of their
*mechanics*; it cannot match their models or their polish, and nothing here claims it does.

## Site by site

| Site | Intro | 3D and realism | Scroll and motion | Type and layout |
|---|---|---|---|---|
| activetheory.net | Radial loader: a dotted sphere, petal arcs and a `/16` glyph counter | One WebGL2 canvas at 2x DPR for the whole site; iridescent chrome logo tube, GPU particle dust, bloom, vignette, grain | No DOM scroll: the wheel drives the camera through the particle field; scene-to-scene navigation | NB Architekt, tiny; a glass pill nav with an animated squiggle |
| lusion.co | Thin progress bar, a rolling odometer counter in the corner, the logo assembled from blocks | Hero is a *framed* canvas inset in the page margin with rounded corners; studio-lit glossy, matte and black bodies with contact shadows and soft depth of field | Smooth virtual scroll; a thick blue 3D tube sweeps behind the headline as you scroll; a small duotone video card grows into a full-width pinned frame ("PLAY [button] REEL" split around it) | Aeonik plus IBM Plex Mono labels; `+` crosshairs on a grid; huge two-line editorial display |
| arcmarumo.com | A CRT powers on | The whole site is inside a curved CRT: barrel distortion, scanlines, vignette, glass glare; projects are VHS cases with worn sleeves in a 3D carousel | Arrow keys and Enter drive the carousel; nothing scrolls | Neue Montreal, a mono HUD (clock, `B&W [OFF]`, `SOURCE: MACBOOK AIR`), a pixel face for the logo |
| sweet-tape.com | Flat brand colour, then letters of a huge condensed headline land one by one | A WebGL tape roll that travels with you from section to section; tactile collage of real photographed props on crumpled paper | Lenis; wavy section edges; a marquee printed on a curved strip of tape; a rotating "Explore" sticker; a "Pull me" tab | Futura PT Condensed at poster size, Inter Tight, a handwriting accent |
| agrumeafarm.it | Flat fruit silhouettes rain down beside a serif percentage | Photoreal jars that spin from pre-rendered image sequences on 2D canvases (ten of them): realism without real-time 3D | Lenis; scroll rotates a wheel of jars on a polygon plate ringed by curved text | Ivy Mode serif plus Ivy Style Sans; warm cream, maroon, orange |
| jjettas.com | Monogram on deep navy | WebGL trading cards with a holographic foil shader and gold borders, floating at different depths | Lenis; diagonal wipe into the next chapter; pinned horizontal track along a yard-line ruler | Variable condensed display behind the subject, mono labels |
| guillaumecolombel.fr | A hand-drawn outline sketches the object, then OS-style windows show its render passes (wireframe, UV, clay, normals, transmission, beauty) | A translucent stone monolith (transmission, inner imagery) standing in a foggy landscape that is colour graded per project | Scroll turns a ring of project titles curved around a cylinder | Neue Montreal, heavy outlined display |
| edolus.com | Wordmark with a scrambling mono percentage; an "Initiate system" gate | Photoreal Earth limb with atmosphere and ocean glint; the camera flies in to a detailed satellite model (brushed panels, cell grid, hard sun and shadow) | Scroll orbits the camera around the model; constellation lines with crosshair nodes | General Sans light capitals, JetBrains Mono |
| igloo.inc | A thin loading bar on grey | Ice blocks with bevel highlights and light leaking through the seams, on displaced snow terrain with haze; text rendered in WebGL too | Scroll pushes the camera slowly in and around | Small mono HUD in the corners |

## What they share (the actual bar)

1. **One world, decided first.** Every site commits to a concept (CRT and VHS, a collage desk, a
   Sicilian pantry, orbit, the Arctic) and every detail serves it. Nothing is generic.
2. **The object is never in a void.** Terrain, a framed studio, Earth, fog, a CRT glass: there is
   always an environment, a ground or a frame, and haze or depth of field separating near from far.
3. **Light does the realism.** Contact shadows under objects, a rim against the dark, bloom only on
   true highlights, grain and vignette, and a colour grade that matches the page palette.
4. **The intro hands over.** The loader becomes the first frame: the logo built from blocks, the
   outline that becomes the model, blocks assembling into the igloo. A real progress count, short.
5. **Transitions are simple and continuous.** Frames that grow or shrink, cameras that fly or orbit,
   wipes, horizontal tracks. No gimmick that interrupts; every move is damped and reversible.
6. **Lines are graphic, not calligraphic.** Lusion's line is a uniform, thick, smooth tube in the
   brand colour that runs behind the type. It is background, not a performance.
7. **Small UI is finished.** Pills that roll their label, crosshair markers, mono HUD text, audio
   toggles, keyboard navigation, curved text, stickers. Every control answers the hand.
8. **Two type voices.** A display face at poster scale and a mono or plain sans for labels.

## What the agent took (and how much of it)

| Principle | What the agent now does | Honest gap |
|---|---|---|
| Environment and light | `post(st)`: bloom on highlights, colour grade, vignette and film grain; `ground(st)`: a shadow-catching floor with real soft shadows from the key light; `atmosphere(st)`: fog and a graded backdrop | Real studios bake lighting and use authored models; ours is procedural geometry |
| Framed hero and smooth handover | Default portal is now `frame`: the 3D stage shrinks into a rounded card inside the page margin (clip-path, compositor only) while the next section rises | Lusion's frame also re-renders a different scene inside it |
| Expanding media | `data-expand`: a card grows to a full-width pinned frame as you scroll | No video; the agent has no footage |
| Horizontal track | `data-track`: a pinned row that scrolls sideways | |
| Graphic line | `ribbon`: one smooth, thick, uniform stroke in the accent colour that draws behind a section's type as you scroll, no pinning, no zoom | Lusion's is a lit 3D tube |
| Letter-by-letter headlines | `data-split`: headings rise in by word with a stagger | |
| Finished small UI | Buttons roll their label on hover and press in; FAQ items open with an animated height; `data-slider` gives a draggable, snapping, keyboard-operable slider with progress | |
| Intro handover | Unchanged in this round: blueprint drawing plus time-based counter | Not yet morphing into the first 3D frame |

What the agent did **not** take: audio, WebGL text, pre-rendered image sequences (no assets), and
glTF models. Those need assets the agent cannot make in one pass, and are noted as future work.
