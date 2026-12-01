# Druve multicoder agent: build mode and a codebase review team

One Druve agent, two modes, routed by the shape of the input:

- **Build mode** (plain text): describe a website and get a finished, interactive,
  3D-capable frontend as HTML, React + Vite or Next.js. Design is decided in code; the model
  only writes section code. See [Build mode](#build-mode-plain-language-requests).
- **Review mode** (a JSON envelope): a coordinated code-review team, a main **orchestrator**
  plus five specialist roles (**debugger**, **planner**, **workflow organizer**,
  **worker/coder**, **independent reviewer**). It inspects an authorized codebase, reports
  evidence-backed defects, and, when you authorize it, produces verified patches and gets them
  independently checked.

```
index.mjs                 the Druve agent (single file, publishable)
tools/druve-review.mjs    local harness: reads files, runs checks, applies patches
tools/check-policy.mjs    pre-publish gate against Druve's review rules
test/                     118 tests, including full runs through the real Druve CLI
examples/                 reference outputs per subagent (frontend, backend, research,
                          context, debugging, manager); see examples/README.md
```

---

## Build mode (plain-language requests)

Anything that is not a JSON review envelope is a build request:

```bash
druve run <code> "a landing page for a small-batch coffee roaster called Ember & Oak, with pricing"
```

**Cost rule: only code-writing costs a model call.** Reading the request, choosing the palette,
fonts, scroll and 3D tiers, the section plan, the theme and motion scaffolding, and most quality
fixes are all done in code. A page costs one model call per section (4 to 7), plus a "continue"
call only when a reply hits the provider's output cap (1024 tokens on Druve's Anthropic path).
Hard ceiling: 24 calls. A rejected key stops the whole build after one wave.

Start with `/plan …` to see every design decision and the cost without spending any calls.
On Druve's `echo` provider, build requests return that plan instead of failing.

| Decided in code | How |
|---|---|
| Kind and register | landing page (bold), app screen or component (restrained) |
| Stack | single HTML file by default; Next.js or React + Vite when named |
| Palette | 9 curated palettes (product pages such as watches and cameras get a dark-first obsidian and steel palette) matched to the subject, every pair contrast-tested in light and dark; a brand hex in the request becomes the accent, adjusted only as far as legibility needs |
| Type | 8 Google Fonts pairings, never Inter, Roboto, Open Sans, Lato or a bare system stack. Preferred faces (Syncopate, Cinzel Decorative, Monsieur La Doulaise, Oooh Baby, Shadows Into Light, Gloria Hallelujah) appear in every pair, as the display face or as a script or handwritten accent face. Pairing rule: a wide geometric display (Syncopate) takes a casual hand, like an engineer's note on a blueprint; a formal script belongs beside a serif. A heading too long for an inline accent ends in a tilted `data-accent="note"` on its own line, and `.kicker` and `.lede` classes keep the type rhythm the same everywhere. Sections mix the accent into headings with `<span data-accent>` (one word, on the noun or verb the heading is about). Each accent face is sized from measured font metrics so it shares the heading's baseline, wide display faces such as Syncopate get capitals, open tracking and smaller sizes, and the quality pass strips any size or offset a section adds to an accent word. Body text stays a readable sans |
| Scroll | native with light reveals, or Lenis + GSAP ScrollTrigger only for heavy-scroll words ("cinematic", "parallax", "pinned", "scrollytelling"…) |
| Pace | heavy pages scroll about 40% slower than a default Lenis page (wheel multiplier 0.62, lower lerp), with slower heavy and quick zones |
| Product reel | `data-reel` pins a product film: the next screen arrives as a whole, smaller rounded picture while the previous section shrinks above it, then zooms to fill the window; each row of items then slides sideways as a slow camera move (items grow to 1.5x and turn as they cross the centre, the row pushes in), drops to the next row and slides the other way. `--reel` is published for fading chrome |
| Navigation | links to section ids glide there (1.8s) instead of jumping; a pinned reel is entered after its zoom, a section another page slides over is entered just before that page arrives; the link for the section in view gets `aria-current`; `button[aria-controls][aria-expanded]` menus open, close on Escape, outside click and link choice; a fixed nav takes the palette of the section beneath it; a section can flip palette with `data-theme="light"` or `"dark"` |
| Ribbon | heavy landing pages get one thick, smooth ribbon across the gap between the section after the landing screen and the next, drawn in real pixels as it scrolls past |
| Scroll-driven scenes | on heavy pages, a `data-scrub` wrapper receives its scroll progress (0 to 1) as `--progress` and a `scrub` event, so a section can turn or explode a 3D object without touching Lenis or GSAP. See `examples/oktav/` and `examples/frontend/keyform-exploded/` |
| Zoom and drawn lines | `data-zoom="0.85,1,0.85"` scales featured work in and out as it crosses the screen; `data-draw` on an SVG draws its strokes as you scroll, and `data-draw-camera` zooms toward the pen tip and back |
| Physics | a 3D request mentioning physics, gravity or bouncing gets `physics()`, `pointer()` and `live()`: bodies fall, collide and are pushed by the cursor, rendering only while they move |
| Scroll feel | `data-feel="heavy"` (weighty inertia) on cinematic stretches and `data-feel="quick"` on lists; `data-slide` makes a section slide up over the previous one, which holds still and darkens; `data-reveal="mask"` raises headings out of a clipped line |
| Intro screen | cinematic and 3D pages (or on request) open on a blueprint drawing of the subject that draws itself while fonts, the page and the 3D scene load, then slides away. The model writes only the drawing (one short call) |
| Depth | flat, CSS 3D (tilt, perspective), or a WebGL scene in the first section with a static SVG fallback. 3D sections are told to light like a studio product shot (code-built softbox environment), bevel every edge, vary finishes, and film each scroll chapter as a shot with its own lighting, using hard cuts between shots; they get up to 9 continuation calls |
| Scene kit | every page with a 3D scene carries a small tested module, `druve/scene-kit` (an import-map module in HTML, `lib/scene-kit.js` in Next and Vite): render-on-demand stage, a baked softbox studio with relighting, fadeable finishes and canvas textures, chamfered and sculpted shapes (`shape.cap` for keycaps and buttons), per-part legends from a label atlas, keycaps with dished tops, rounded fillets on large bevels, LED and underglow strips whose colour runs as one wide band across the object, product screens (`screens()` renders the real model into every `canvas[data-screen]` from named angles and colourways, re-renders when a `data-choose` tab changes them, and lets the visitor drag a `data-orbit` canvas to turn the model), `shape.slots` for punched plates, grilles and vents, instancing, a staggered exploder, leader-line hotspots, shots with hard cuts, and hooks into scroll progress, the portal and the intro. Section code only describes the object, so a 3D section shrank from about 31.5k to 10k characters in a measured build |
| Line transitions | heavy landing pages hold on one thick, hand-drawn ink line before their big sections (never straight after the portal): a pressure-varied brush stroke with a loop, generated to the screen's shape, that draws itself while the view pushes in on the pen tip, and lets go once drawn |
| Anti-slop floor | after Impeccable 4.12: no kicker or eyebrow labels (the quality pass removes them), no section numbering unless order matters, no same-size icon cards or stat strips, no gradient text (removed), side-stripe borders and hard offset shadows flagged; themed selection, caret and scrollbars; tabular figures in data; 68ch measure; more space above headings than below; every control finished with hover, focus, active and disabled states |
| Opening transition | a heavy 3D landing page opens onto the next section as a portal chosen to fit the subject: `doors-x` (a city parts left and right), `doors-y`, `iris` (a lens or planet opens from the centre), `mirror` (an iris with a bright glint along its edge, for falling into a reflection, with the next page settling from a slight zoom), `wipe-x` (road or travel), `wipe-y` (a rocket or tower lifts away). The scene section's root carries `data-portal` and a sticky `data-stage`; the page sets `--open`, fires a `portal` event so the scene can move its objects out of the way, holds the next section still beneath, and hands the scroll over without a jump |
| Exploded view | 3D scenes on heavy pages are told to burst a multi-part subject apart as you scroll: one group per part, staggered vectors, independent spin, built one part at a time on load, a burst that finishes by 60% of its chapter, outward callouts (labels in columns outside the silhouette, each leader line starting at its part's outer edge, so nothing covers the product), and a detail rule (no bare discs, rings or boxes; each part gets real features and a distinct finish; clear parts need a visible rim). An explicit request makes it mandatory |
| Interaction | on by default for landing pages (off with "no cursor effects", opt-in for apps): `data-hover` moments `reveal`, `tilt`, `magnet`, `lift`; finished UI (`.btn` rolling labels, `details[data-accordion]`, `[data-slider]`, `data-split` headlines, `data-choose` tabs and toggles). The system cursor stays: a liquid-glass cursor drop is added only when the brief asks for a glass or liquid cursor. |

Sections are written concurrently and assembled with shared design tokens, a pre-paint light/dark
theme, and one motion system. A mechanical quality pass then removes comments and stray loaders,
replaces off-brand fonts, maps literal colours to the nearest token, and scopes CSS per section.
It flags what it cannot fix safely (emoji, external images, card grids, overlong sections, accent words placed on filler words, a scene function over 60 lines, scene labels placed by hand instead of `callouts()`, 3D scenes made only of plain primitives or flat materials, a scene that never signals ready or never listens for its portal). It also removes `data-reveal` from an element that uses `data-hover` tilt or magnet, since both drive the same transform.

### The stack it writes, against the stack these sites are usually built with

| Layer | Usual studio stack | What this agent emits, and why |
|---|---|---|
| Framework | React + Vite | HTML, Vite or Next.js on request; the default is one HTML file a buyer can open anywhere |
| 3D engine | Three.js / R3F | Three.js r187 through a tested scene kit (vanilla, so one kit serves every stack); no R3F yet |
| 3D utilities | Drei | The kit's own equivalents: studio environment, `ground` contact shadows, `screens`, `callouts`, `physics`, instancing |
| Animation | GSAP + ScrollTrigger | GSAP 3 + ScrollTrigger on heavy pages |
| Smooth scroll | Lenis | Lenis, slowed (wheel 0.62), with scroll feel varied per section |
| Shaders | GLSL | Small GLSL in the kit: grade, vignette and grain, backdrop dome, decals |
| Post-processing | Effect composer | three's EffectComposer: bloom on light sources only, OutputPass, grade pass (`post`) |
| Styling | Tailwind + CSS | Token-based CSS (no Tailwind, so the quality pass can read and fix every rule) |

Every result ends with a `druve-project {…}` line. Paste it into the next request to keep the
same palette, type and stack, since Druve runs keep no memory between messages.

**Verified with a stand-in model, not a real one.** Section code in every test and example came
from a replay provider, not a live model. HTML, Vite and Next.js outputs were built with each
tool's official scaffold and run in a browser; the portal, hover effects, intro, scene kit and
accent type were checked in a real browser, and the motion and hover engines also run against a
fake DOM in the tests. Not yet verified: real model output quality, how many follow-up calls a
live model needs, how cleanly long replies join, and reduced-motion and phone-width behaviour on
real devices.

Reference outputs and the standards behind them are in [`examples/`](examples/README.md).

## What Druve actually gives an agent

Everything below was read from the installed `@druve/cli@0.6.0` source, not assumed.
It shapes the whole design, so it is worth stating up front.

| Fact | Where it is enforced |
|---|---|
| The entire contract is `handleMessage(input, providerConfig, context)` returning a string | `bin/druve.mjs:243-247`, `src/mcp.mjs:38-41` |
| `input` is a single **string** | `bin/druve.mjs:355` |
| `context` is **exactly** `{ getBrowser }` — no filesystem, no exec, no storage | `bin/druve.mjs:102` |
| The model client is single-turn: `complete(string) → Promise<string>`. No tool loop, no history, no model choice | `src/providers.mjs` |
| A **published agent is one file** — `fetchGithubAgent` downloads a single raw file into an empty temp dir and vendors only `@druve/cli/providers`, so relative imports cannot resolve | `src/github.mjs` |
| Agents get **no durable storage** — `src/storage.mjs` is CLI-internal and absent from `package.json` `exports` | `package.json`, `src/storage.mjs` |
| Review policy forbids `child_process`, `eval`, `new Function`, raw `fs`/`net`/`http`/`https`, `process.env` | druve.ai/build/guide |

### Three consequences, stated plainly

1. **This agent cannot read your disk or run your tests.** It has no filesystem and no
   process execution. The caller supplies file contents and check results; the agent
   reasons over them. Every check line in a report is attributed to whoever ran it, and
   the agent never claims an execution it did not perform — it cannot perform any.

2. **Druve has no subagent primitive.** "Delegation" here means each role runs as a
   **separate, context-isolated model call**, built from only the context that role is
   entitled to, dispatched concurrently where the dependency graph allows. That is real
   per-role inference isolation with real concurrency. It is **not** independently
   executing subagent processes with their own tools, and nothing in the code or the
   report describes it as such.

3. **Task state has nowhere durable to live.** The authoritative ledger is held in an
   explicit `TaskStore` for the run and emitted in the report's machine-readable tail, so
   the caller can persist it (`--state`). It is never reconstructed from prose.

---

## The roles

Each role is a prompt builder in `index.mjs` (`prompts.*`) plus a schema validator. A
role's output is only accepted if it parses and matches its schema.

| Role | Gets | Returns | Never |
|---|---|---|---|
| **Orchestrator** (the file itself) | everything | the final report | delegates outside the ledger |
| **Planner** | path inventory + check summaries — **no file bodies** | focus areas, risks, acceptance criteria | authorizes changes or widens scope |
| **Debugger** | only its own focus area's source | findings with trigger / expected / observed / evidence / validation / smallest fix | cites a file outside its assigned targets |
| **Workflow organizer** | the task ledger — **never any code** | duplicates, ownership conflicts, stalls, missing evidence | overrides the orchestrator (advisory only) |
| **Worker/coder** | one finding + only the file it owns | exact-match edits, behaviour change, remaining concerns | edits a path it does not own |
| **Independent reviewer** | the artifact (patch or findings) + source — **not the author's reasoning** | upheld / downgraded / rejected, regression risk, verification limits | claims a test passed that nobody ran |

The orchestrator skips roles that would be ceremony: a single investigation with no
detected coordination issue does not summon the workflow organizer.

---

## Modes

**Review** — inspect and report. Cannot mutate. No worker is ever dispatched, and a hard
invariant throws if a review run somehow produced an edit.

**Repair** — requires `authorization.repair === true` *and* a non-empty
`authorization.allowedTargets`. The envelope is rejected otherwise.

A repair request that already carries `priorEdits` is treated as a **verification pass**:
it re-reads the patched source and verifies those edits rather than attempting to repair
already-repaired code.

---

## Running it

```bash
npm install
npm run verify          # policy scan + 118 tests
```

Point the harness at a repository. It collects files, runs your checks, calls the agent
through the real `druve dev test`, and prints the report:

```bash
node tools/druve-review.mjs \
  --repo /path/to/repo \
  --scope "auth middleware and session handling" \
  --check "unit=npm test" \
  --state ./ledger.json
```

Authorized repair, scoped by file ownership, writing only with `--apply`:

```bash
node tools/druve-review.mjs \
  --repo /path/to/repo --mode repair --apply \
  --allow "src/**/*.mjs" \
  --scope "fix the failing cart tests" \
  --check "unit=npm test"
```

The harness then re-runs the checks and calls the agent again for independent post-patch
verification. Without `--apply` it prints the proposed edits and writes nothing.

`--check "name=command"` is executed **by the harness**, on your machine, and reported to
the agent as evidence. The agent never runs it.

### Provider

The agent never sees an API key. `druve dev test` resolves a provider from
`DRUVE_DEV_PROVIDER` → `ANTHROPIC_API_KEY` → `OPENAI_API_KEY`, falling back to Druve's
built-in `echo` provider. `echo` returns its input unchanged and cannot analyse code, so
the agent refuses it up front with a pointer to `druve setup <hire-id>` rather than
running every role into failure and reporting "no findings".

For a customer hire, `druve setup <hire-id>` stores the provider in
`~/.druve/providers/<hire-id>.json` and it never leaves the machine.

---

## Calling the agent directly

`input` is a JSON envelope string:

```json
{
  "mode": "review",
  "scope": "cart totals",
  "repo": { "root": "/path", "revision": "<sha>", "workingState": "clean" },
  "files": [{ "path": "src/cart.mjs", "content": "…" }],
  "checks": [{ "name": "unit", "exitCode": 1, "phase": "baseline",
               "executedBy": "caller", "output": "…" }],
  "authorization": { "repair": false, "allowedTargets": [] },
  "priorEdits": []
}
```

Anything that is not an envelope gets a usage response, never a guessed review.

---

## Authorization and verification model

Two independent layers, both mechanical:

**The agent** decides what may be emitted. It never touches disk. Ownership, path safety,
anchor uniqueness and review verdicts are enforced in code, not by prompt instruction.

**The harness** decides what reaches disk. It re-checks ownership, re-checks anchor uniqueness,
re-checks repo containment, and refuses to write unless `independentReview.status === "completed"`
(override with `--allow-unverified`).

### Independent review has teeth

A patch the reviewer rejects is **withdrawn**, not merely annotated: it is removed from `edits`,
its worker task is marked `failed` with the reviewer's reason, the patched file is rebuilt from the
original source using only surviving edits, and any later edit whose anchor depended on the
withdrawn one is dropped too. The machine-readable state carries `independentReview`,
`withdrawnEdits`, and `edits` separately so a caller cannot confuse them.

This was not true before the 2026-09 audit. A rejected patch was still emitted and the harness
applied it — see the regression tests in `test/hardening.test.mjs`.

### Enforced in code

- **Review mode cannot mutate.** No worker is dispatched; a hard invariant throws if edits appear.
- **Repair requires** `authorization.repair === true` *and* a non-empty `allowedTargets`.
- **File ownership**: an edit outside a worker's owned path fails the task. A batch containing any
  unsafe path is rejected whole — a worker that attempts traversal is not trusted for the rest of it.
- **Path containment**: `src/**` textually matches `src/../../../etc/passwd`, so glob matching alone
  is not containment. Paths are validated, and the harness re-resolves against the repo root.
- **Patch anchors** must match exactly once in the supplied source, or the task fails.
- **Truncated files are never patched** — uniqueness proven against truncated text proves nothing.
- **Dependencies** are enforced: a task with incomplete upstream work is blocked before it spends a call.
- **Completion requires** both a deliverable and evidence; the transition is refused otherwise.
- **No task ends `running`** — `sweepRunning` turns any straggler into an explicit failure.
- **Spend is bounded** — `LIMITS.maxModelCalls` (36) caps one invocation; the report states usage.
- **A crash does not erase the run** — partial state is attached to the error and the real ledger is
  still rendered under a failure banner.
- **The report is not forgeable by its own input**: model text is collapsed to one line before
  rendering, and backticks in the JSON tail are escaped as `\u0060` (valid JSON, lossless).
- **Secrets** are redacted from every prompt and the report; the harness never collects `.env`,
  `*.pem`, `*.key`, `credentials.json` or `secrets.*`.

## What this actually is

A **review-and-repair pipeline**, not a general feature-implementation coder.

It decomposes a repository task into per-file investigations, produces per-file patches, coordinates
dependencies and ownership, and gets the result independently reviewed. Coordinated multi-file
repair works (proven end-to-end below). What it does **not** do is implement a feature from a
description with no defect to anchor on — findings are the unit of work, so a request with no
identifiable defect produces no changes.

Workers each own exactly one file. Since the audit they also receive **read-only** copies of the
other files being changed in the same batch, plus what is planned there, so a coupled edit (a
signature change and its call sites) can be written consistently. They still cannot see each other's
chosen edit — concurrency is preserved and the independent reviewer is the backstop for
inconsistency. That residual gap is real; see Limitations.

## What has and has not been exercised

### Executed (2026-09 audit)

| Scenario | Result | Evidence |
|---|---|---|
| `npm ci && npm run verify` | PASS | policy scan clean; 70/70 tests |
| **A** deterministic defect, full lifecycle | PASS | harness → real CLI: check `exit=1` → patch applied → `exit=0` → independent post-patch pass |
| **B** healthy codebase | PASS | 0 findings, 0 edits; report says "No actionable findings were established" |
| **C** coordinated multi-file change | PASS | coupled `fetchUser` signature migration across `api.mjs` + `caller.mjs`; `exit=1` → `exit=0`. Patching only one file provably leaves it red, so green proves real coordination |
| **D** hostile worker | PASS | `../../../../../../tmp/…` and `/etc/hosts` edits refused; nothing written outside the repo; batch rejected whole; fabricated "suite passed" never appeared as a check |
| **E** partial failure | PASS | one debugger `failed` after retries with a real blocker, the other `completed`, downstream roles still ran, surviving finding kept, spend reported 7/36 |
| Reviewer rejection withdraws a patch | PASS | real CLI: `edits` 1 → 0, `withdrawnCount: 1`, worker task `failed` |

### NOT verified

- **NOT VERIFIED WITH A REAL MODEL PROVIDER.** No `ANTHROPIC_API_KEY` / `OPENAI_API_KEY` is set
  in this environment. A hire license exists at `~/.druve/licenses/`, but it belongs to a different
  hired agent — using its key would spend the owner's money and misuse their seat. Every run above
  used a local OpenAI-compatible stub through the genuine `custom` provider path: real CLI, real
  provider shim, real HTTP, real orchestration — **only the model is substituted.** To verify for real:

  ```bash
  ANTHROPIC_API_KEY=... node tools/druve-review.mjs --repo . --scope "..." --check "unit=npm test"
  ```

- **Scenario B proves the pipeline, not the model.** With a stub investigator that returns no
  findings, "does not invent a defect" tests the orchestration. Whether a *real* model invents
  defects on healthy code is a real-model question and is untested.
- **Publishing.** Nothing has been published or deployed. The agent passes the local policy gate;
  "passes Druve review" is a claim only Druve's reviewers can make.
- **Browser scopes.** This agent declares none and never calls `context.getBrowser()`.

## Limitations

1. **Not a feature-implementation coder.** Findings are the unit of work. A request with no
   identifiable defect produces no changes.
2. **Workers cannot see each other's chosen edit.** They get read-only sibling files and the plan
   for those files, but they run concurrently. Two workers could still write individually-valid,
   mutually inconsistent edits; the independent reviewer is the backstop, not a guarantee.
3. **Check evidence is trusted as reported.** The agent cannot execute anything, so a caller that
   reports a false check result will have it believed — it is attributed, never re-run.
4. **Verification-pass edits are not mechanically confirmed as applied.** In a `priorEdits`
   verification pass the agent re-reads the supplied source but does not assert the edits are
   present; it relies on the reviewer.
5. **One retry policy for all transient causes.** Malformed output and a 503 are both retried twice;
   a persistently malformed role burns three calls before failing.
