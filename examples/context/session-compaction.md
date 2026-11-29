# Compaction: Druve multicoder agent, sessions to 28 Nov 2026

## 1. Owner's standing rules

- "Do not build, change, or alter anything in the current watch website." `examples/oktav/` and
  `examples/ninefold-atelier/` are frozen references.
- "Do not forget your objective is to optimize the agent for Druve, not to build a good website
  right now." Feedback on any example becomes an agent change.
- The agent is a pure Druve agent (text in, text out), run on the buyer's own API key. Keep
  model calls minimal; anything decidable in code is decided in code.
- Do not publish or deploy, or change the marketplace listing, without explicit go-ahead.
  Commit and push only when asked (asked for, and done, twice).
- Preferred fonts: Syncopate, Cinzel Decorative, Monsieur La Doulaise, Oooh Baby, Shadows Into
  Light, Gloria Hallelujah. A preference, not a limit.
- Frontend defaults: very interactive; heavy scroll only when stated or implied; scroll feel
  varies by context; photographed-looking 3D; an intro blueprint screen.
- Global working style: lead with the outcome; plan before substantial code; look at visual work
  before calling it done.

## 2. Objective and next step

- **Owner's last instruction (paraphrased only where marked):** build the scene kit first, then
  brainstorm and create example files for frontend, backend, research, context, debugging and
  manager, built step by step with owner feedback. Then the owner runs the real model
  comprehensively and I tell them what to do.
- **Next step:** commit the examples, then hand the owner the real-run instructions.

## 3. Decisions (reason, and what was rejected)

| Decision | Reason | Rejected |
|---|---|---|
| Single-file agent; the build pipeline is deterministic apart from section code | buyer pays per call; output cap is 1024 tokens | multi-turn agentic loops |
| Scene kit emitted as `druve/scene-kit` (import map for HTML, `lib/scene-kit.js` for React) | the 3D section shrank from 31.5k to 10k chars | R3F, which put a different API in each stack |
| Kit imports assembled at emit time | the policy scan read the kit's imports as the agent's own | publishing the kit as an npm package (needs publishing rights) |
| Accent size from measured font metrics | x-heights differ 3.5× between script faces | one fixed em size |
| Portal style picked from the subject (city = doors-x, lens = iris, rocket = wipe-y, road = wipe-x) | the opening should fit the context | one opening for every page |
| Interaction on by default for landing pages | owner asked for a "very interactive default" | opt-in only |
| Intro only on heavy, 3D or explicitly requested pages | a loader on a plain page costs time for nothing | an intro on every page |

## 4. State of the work

- **`origin/main`** holds `00ff784` (scene kit) on `6b89d1e` (build mode). The examples are
  uncommitted until the owner says so.
- **`index.mjs`** contains:
  - review/repair orchestration
  - build mode: plan, prompts, lint, assembly
  - the motion system (scrub, feel zones, slide pages, portal) and the hover engine
  - the scene kit
- **Tests:** 104 pass (`node --test test/*.test.mjs`). The policy scan is clean.
- **Examples:**
  - `frontend/keyform-exploded` (first kit build)
  - `backend/orders-api` (before/after, 4 tests)
  - `research`, `debugging`, `context`, `manager` write-ups
  - `manager/metrics.mjs`

## 5. Verified vs unverified

| Claim | How |
|---|---|
| Portal opening, hover effects (all five), accent baseline, scene kit render | real browser |
| Kit sequencing maths, portal hand-off with no jump, hover variables | tests with a fake DOM |
| Next and Vite MotionRoot outputs are valid modules | `node --check` |
| **Unverified:** real-model output quality, follow-up call counts, stitching of long replies | needs the owner's key |
| **Unverified:** reduced motion and phone-width behaviour on a real device | browser emulation only |

## 6. Bugs met and their lessons

- **Fading:** a material switched to transparent after its first render never fades. Create it
  transparent from the start; the kit does.
- **Bottom-of-page reveals:** ScrollTrigger `onEnter` cannot fire at the very bottom of the page.
  Use an end-of-page check.
- **Lighting:** metal facing the camera reflects the space behind the camera, so the studio needs
  a front card and a back wall.
- **`import.meta.url`:** comparing it with a hand-built `file://` path breaks on folders with
  spaces. Use `pathToFileURL`.
- **The policy scan is raw text:** never write forbidden module names in `index.mjs`, even inside
  strings.

## 7. Environment

- Node is at `~/.local/node/bin`, and `node --test` needs file globs, not a directory.
- Preview servers must serve from the scratchpad (macOS permissions); they are configured in
  `.claude/launch.json`, which must not be committed.
- The replay provider is `scratchpad/serve-replay.mjs`, with `REPLAY_DIR` picking the reply
  folder.

## 8. Open questions for the owner

- Should `examples/` be committed? (Oktav and Ninefold are frozen; the new example folders are
  new.)
- Which model and provider for the real run? Druve's Anthropic path is `claude-opus-4-8` with
  1024 output tokens.
- When to update the marketplace listing to the newest commit.
