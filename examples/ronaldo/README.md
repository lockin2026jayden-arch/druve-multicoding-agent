# Cristiano Ronaldo: athlete tribute reference

The second full-site reference after Oktav. Oktav shows a product; this one shows a person, built
from photos the owner supplies, at the quality bar of jjettas.com. Like Oktav, it is built
**through the agent**:

- `brief.txt` is the request.
- `replies/` holds the section code a model would write.
- `index.html` is what the agent assembled from them.
- `agent-report.md` is the agent's full report.

## What it shows

- **Loading screen:** a CR7 emblem draws itself into stitched leather under a foil title, with a
  one-line summary of the site.
- **Landing, after jjettas.com:**
  - Deep Portugal-red bag leather with touches of green, and the CR7 logo pressed huge into it.
  - Ronaldo cut out with no shadow; he drifts toward the cursor.
  - His gold signature, and his name typing itself in as dotted letters before it fills solid.
  - The six crests on leather cards with gilt piping, fanned behind him, dealt in on load and
    lifting toward the cursor.
- **Landing to story:** the next page rises with a slanted edge, and the goal-net photo flies from
  the landing into its gilt mount on Sporting-green leather.
- **Every later page flows in like liquid:** a lip of its own leather runs ahead of it as a soft
  wave that settles flat, its blocks pour in behind it, and the page before only dims and sinks
  back, so the screen is never empty.
- **Clubs:** seven faces on leather in each team's colours, each with:
  - the crest pressed in large and a giant outlined city name;
  - a slow light sweep across the leather;
  - the cutout drifting toward the cursor.

  Each club pours down over the last like a waterfall, its blocks cascading in after it.
- **Leather everywhere is the same aged hide,** with a light that follows the cursor across the
  grain, seams that catch it and rolled, shadowed edges.
- **Trophy cabinet:** studio-lit 3D trophies (real reflections from a supplied studio light file),
  the suit cutout, and the five Ballon d'Ors photo in a gilt frame.
- **Records:** gilt-edged leather cards that slide sideways and bob in a wave; the figures count up.
- **Records to quote:** the last card opens into the quote's leather page.
- **Quote:** the camera pulls back from giant dot-matrix letters, the line holds dotted, then
  fills solid.
- **Partners:**
  - The gold Mercurial boot and the CR7 underwear float as photographs. They lean toward the
    cursor and turn with a two-finger horizontal swipe or a drag.
  - The CR7 fragrance is a real 3D bottle in transmissive amber glass that you can turn.
- **Archive:** two early-80s televisions with round-cornered curved tubes, a phosphor shadow
  mask and a picture that lights the room. One plays the childhood photos in order, the other the
  2009 clip.
- **Closing section:** Ronaldo in the red Portugal kit, cut out in the open space beside the
  closing line.

## Assets

Only the CC0 scans in `assets/scans/` are in the repository. Every other file in `assets/` is
third-party media (photos, crests, product shots, the 2009 clip), kept on the owner's machine and
listed in `brief.txt`; add them beside the page to view it.

`assets/` has 27 files.

- **Cutouts:** made on-device with macOS Vision (`tools/cutout.swift`). The moment cards are re-cut
  with `tools/recut.swift`, which keeps a dark head against a dark crowd by joining the person
  matte near the chosen subject.
- **Photos kept whole:** the childhood photos, which belong on a TV screen, and the five Ballon
  d'Ors.
- **Upscaled photos:** the young photos are 2× Lanczos upscales with noise reduction and sharpening
  (`tools/enhance.swift`). That's a real improvement, but modest; there is no AI upscaler on this
  machine.
- **Studio light:** `studio.hdr` is Poly Haven's CC0 "studio_small_09" (1k), downloaded with the
  owner's go-ahead.

## Rebuild

Replay the replies through `npx @druve/cli dev test index.mjs "$(cat brief.txt)"` with a provider
that answers each section prompt from `replies/<section>.txt`. Then serve the folder with
`assets/` beside the page.

## Agent changes this example drove

### Round 1

- **The brief's own lists:** `Sections:` (with `(3d)`) and `Media:` lists, with media checked by
  lint.
- **Several 3D scenes:** each gets its own module, and lower scenes build lazily.
- **Leather surface:** leather as a CSS and 3D surface.
- **New engines:** `data-turn` (prism chapters) and `data-count` (figures that count up).
- **Scene kit:** `card()`, `crt()` and image and video textures.
- **Brand colours:** `--brand-*` properties for colours the brief names.
- **Type:** the dramatic type pair.
- **Bugs fixed:** five engine bugs.

### Round 2

- **Leather, rebuilt the way premium sites do it:** a seamless pebble tile generated in the page
  (lit rims in `screen`, crevices in `multiply`, a soft light falloff). It comes in a soft "bag"
  grain and a tight "fine" grain, and the old noise filters are gone.
- **Dotted type (`data-type`):** a line types itself in as halftone dots with a caret, then a
  diagonal sweep fills it solid. `data-type="scroll"` plays it on scroll progress for full-screen
  quotes.
- **`data-slide="tilt"`:** a page rises with a slanted leading edge.
- **`data-carry` / `data-carry-to`:** an element flies from one section into its place in the next.
- **`data-float`:** photographed objects float, lean toward the cursor, and turn with a two-finger
  horizontal swipe or a drag, with a light sweep inside their own silhouette.
- **`data-sway`:** cutouts drift toward the cursor.
- **`data-track-wave`:** a sideways card track whose cards bob in a wave.
- **Menu:** the two-bar menu button (`.menu-bars`).
- **Scene kit:**
  - `studio({ hdri })` uses a supplied studio light file, and `.hdr` is accepted in media lists.
  - `turntable()`: drag or swipe to turn an object.
  - Leather-skinned cards with gilt piping.
  - A more convincing TV: chrome trim, cloth speaker, knurled knobs, better wood.
- **Defaults changed:**
  - The ribbon line is opt-in only.
  - Cutouts never get drop shadows.
  - Hover-reveal layers stay hidden without a cursor.
- **Bugs fixed:**
  - Long briefs were cut at 6,000 characters without a note. The limit is now 9,000, and the
    agent reports when it trims one.
  - Lenis is re-measured whenever the scroll triggers refresh.
  - Dotted type waits for the intro to leave.
  - A carried element keeps its scoped styles.

### Round 3

- **Page wheel (`data-slide="wheel"`):** after the landing, each page swings in on a great wheel
  whose hub is below the screen while the previous page swings away, so one page is upright at a
  time. Older pages hide during the turn (sparing the fixed nav), and pinned pages stack above them.
- **`data-turn="fade"`:** a one-at-a-time sequence, each face dissolving and settling in. The
  partners use it.
- **Slanted edge:** a thick gold band with fine diagonal stripes. The landing slide-up starts fast
  and lands slowly.
- **Slower scrolling everywhere:** a lower wheel speed, and longer turns, tracks and reels.
- **Aged leather (`data-grain="aged"`):** a crackled, mottled aniline hide, generated in the page.
- **R3F skills as scene-craft rules in every 3D prompt:**
  - Delta-scaled motion with damping, and no allocations in the frame loop.
  - On-demand frames and a pixel-ratio cap.
  - One owner for tone mapping, and bloom only for light sources.
  - Ambient occlusion for contact.
  - Physical finishes on every supporting part.
  - No backticks in shaders; physics owns its bodies.
  - React builds get the R3F forms of the same rules.
- **Scene kit:**
  - `post({ ao, aa })` adds GTAO ambient occlusion and SMAA.
  - `crt()` is rebuilt as an early-80s set: wood-grain vinyl, a silver bezel, chrome channel dials,
    a perforated speaker and a plinth.
  - `ball()` and `texture.panels()` give a true truncated-icosahedron football.
  - `frame()` gives a framed picture behind glass.
- **Cutouts:** a new tool (`tools/cutout.swift`) pulls the matte in and spreads the subject's own
  colour to the edge, so no white or black halo survives. Every cutout was re-cut with it.
- **Bugs fixed:**
  - Lenis was re-measured, but reveal-type triggers sat in a dead zone.
  - The previous page was not found past a pin wrapper.
  - A pin re-measure wiped a pinned page's inline styles.
  - The soft-shadow type was removed in three r0.187.

### Round 4

- **`data-slide="flow"` replaces the page wheel.** A lip of the page's own surface runs ahead of
  it as a travelling wave, its UI blocks rise after it with staggered lag, and the page before
  dims and sinks back without being hidden. Full-screen grounds never move, and nothing reads
  layout while it plays. This is after cuetone.co.nz's transition types, not its look.
- **`data-carry-grow`:** a card's own surface, emptied, grows into the next page's ground.
- **No blank cameras:**
  - `soon(canvas, build)` builds lower scenes while the browser is idle, one at a time.
  - `ready()` compiles every shader before the first frame.
  - Scenes draw from 60% of a screen away.
- **Leather depth:**
  - A raking light follows the cursor across the grain, moving by transform only.
  - Edges roll away into shadow, and seams catch the light.
  - The prompt asks for one aged hide on every large ground.
- **TV:** a round-cornered tube face, a shadow mask, phosphor bloom, an unlit grey-green tube, a
  window reflection, a picture glow that lights the room, cooling slots and rubber feet.
- **Bug fixed:** the wheel read layout on every frame and hid older pages, which caused the lag and
  the black void.

### Round 4, follow-up

- **`data-turn="fall"`:** chapters pour down from above like a waterfall instead of turning
  sideways. The next face drops in with a soft wave on its leading edge, its blocks cascade in a
  little later each, and the face before sinks below. It uses no per-frame filters. The prompt
  prefers it for chapters read in order.
- **The Return:** a new cutout from the owner's 2021 photo replaces the shrug.
- **Waterfall outline and tighter cascade:** the leading edge carries a striped band in
  `--fall-edge` (each club uses its own accent: United yellow, Juventus white, Sporting pale
  green). The cascade lags less, and its blocks move as one group, held below the top of the
  screen, so a title is readable as soon as its face reaches it.

### Stability pass

I checked 96 frames down the whole page at desktop and phone width, with no console errors.

- **Engine fixes:**
  - The page behind an arriving page dims only slightly now, instead of falling into a dark band.
  - A thin lit rim follows each liquid edge, so the edge reads even when both pages share a colour.
  - A grown card hands over to the quote early, so no empty frame is held.
  - Lines typed on scroll show as faint dots before their typing reaches them.
- **Page fixes:**
  - The archive is on leather, so its arriving edge is no longer a black wedge.
  - Portugal's panel is green leather instead of black.
  - The bottle's 7 fits inside the glass, and the liquid is amber.
  - The phone quote fits the screen.

### Blackout fix and debug pass

- **The clubs blacked out after scrolling back up into them.** An arriving page slid the page
  before it down a little. When that page pins (the clubs, records and partners do), the slide
  left a transform on the pin's wrapper, and a pinned element inside a transformed wrapper is
  placed relative to the wrapper, about 12,000px off screen. The flow engine now never moves a
  page that pins. A probe that scrolls into every pin from above and from below finds no frame
  without its content.
- **No more wave between the trophy cabinet and Still counting:** the records page now simply
  scrolls in.
- **Every page gets a monogram favicon** in its own colours, so the console is clean.
- **The debug probe is clean at desktop and phone width:** no console errors, no broken images
  or video, no sideways overflow, no dead links, no duplicate IDs, and all four 3D scenes live.
- **Accuracy:** checked against Wikipedia (28 November 2026). Club figures are league-only and
  are now labelled "League apps" and "League goals".

### Scans and cleanup

- **Real scans in the den:** seven free CC0 photogrammetry scans from Poly Haven, downloaded
  with the owner's approval (14.7MB, `assets/scans/`, no attribution required):
  - two vintage TVs (Television_01, television_02)
  - a worn leather football, a slatted sideboard, an armchair, a picture frame and a row of
    encyclopedias
- **Scan support in the agent:**
  - `.gltf` and `.glb` files in a brief's media list are now treated as 3D models.
  - `model(src, { width })` loads and scales a scan.
  - `crt({ scan, screen, width })` lays the picture tube on a scanned TV's own glass, measured
    by ray-casting the scan, so photos and video play on the real set.
  - The agent's instructions now say a supplied scan always beats a code-built object.
- **Trophies are photographs:** the Ballon d'Or and the Champions League cup are cut from the
  owner's reference photos and stand in a lit glass vitrine with shelf reflections. League
  titles show the crests of the four clubs, with counts; Portugal shows him kissing the Euro
  2016 trophy. The cabinet no longer has a 3D scene.
- **Cleanup:** the aged leather's crackle is finer and broken, a crazing that shows in the light
  rather than a white web.
- **Checks:**
  - The debug probe is clean: no console errors, no broken media, no overflow.
  - Every pin holds coming from above and from below.

### Downward pour, outlined slant and Madrid leather

- **Pages pour down:** `data-slide="flow"` now pours the next page DOWN from above like a
  waterfall, with a soft wave and a gold rim on its leading edge. The page before dims and
  sinks, and a fixed backing of its own surface fills any gap, so no empty ground shows.
  - The next page moves by a transform with no scrub lag, so a page that pins is exactly in
    place when its pin takes over.
- **Story to clubs:** the gold-banded slant slide-up, now allowed on a page that pins. Only its
  edge animates, and the band fades as it lands, so it never sits over the pinned clubs.
- **Madrid leather:** the aged hide's blotches came from one coarse 4×4 noise grid, which showed
  as blocky grey squares on cream. They are now three soft octaves at half the strength, the
  aged grain is a size smaller, and Madrid's white leather is the fine grain.
- **Late-trigger bug:** after content loaded, the page shrank by about 2,000px, but the triggers
  kept their old positions, so the closing pour fired after the reader had passed it. The
  engine now re-measures whenever the page settles at a new height.
- **Checks:**
  - No blank frame at any quarter-screen step down the page, at desktop or phone width.
  - Every pin holds from above and below.

## Known issues for your feedback

- **The clip is silent:** "Hala Madrid" is a caption.
- **Assists are left out:** the Wikipedia article gives no career assist figure.
- **The quote is unattributed:** it's in the site's own voice, not a quote of his.
- **Floating photos have no back:** the boot and underwear are single photographs, so they turn
  about ±45° rather than a full 360°. The fragrance bottle is true 3D and turns all the way round.
- **Three pages use the same Portugal photo** (the records card, the den frame and the closing
  section), because every other supplied photo already has a place.
- **Not for public hosting:** this uses a real person's photos, club crests, brand products and
  broadcast footage. It is a local reference only.

## Feedback so far

- **Round 3 feedback:** the wheel was unwanted on every page; transitions lagged and showed a black void; it asked for liquid transitions after cuetone.co.nz, leather with depth everywhere, a more realistic TV, a cutout in the closing section, card 1's head restored and cards 3 and 4 raised. Round 4 answers it.

- **Round 2 feedback:** sharper textures, outlines and value tone, matched to reference photos of a TV, aged leather, the Ballon d'Or and the Champions League cup; the R3F skills applied to the agent; a gold-banded slice that starts fast and lands slow; pages that turn on a wheel instead of a rectangular spin; one product at a time; a cozy football den; slower scrolling; moment cards with the new cutouts; no cutout halos; every 3D object polished. Round 3 answers it.
- **Round 1 feedback:** shadows didn't match; transitions weren't smooth; the leather read as a
  hard wall; the line between sections looked like stray calligraphy; the 3D looked like AI slop.
  It asked for a jjettas-quality leather, slide-up, card section and quote transition; dotted
  typing; the signature; the CR7 mark; the two-bar menu; and partners as floating 3D objects. All
  of round 2 above answers it.
