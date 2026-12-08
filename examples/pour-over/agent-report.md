# Pour Over

Built 6 of 6 section(s) in 6 model call(s).

## Design decisions

- **What:** landing page, bold register, single HTML file
- **Palette:** warm paper, ink and terracotta (light and dark)
- **Type:** Fraunces for headings, Instrument Sans for text, Oooh Baby mixed into headings
- **Scroll:** smooth scrolling with Lenis and GSAP ScrollTrigger (reveals, parallax, pinning, scroll-scrubbed sequences, scroll-feel zones, slide-up pages)
- **Depth:** WebGL scenes in the hero, craft sections, studio-lit, each with a static SVG fallback
- **Media:** 7 supplied file(s) used at their own paths (5 images, 0 video); ship them beside the page
- **Intro:** a blueprint drawing of the subject draws itself while the page loads, then slides away
- **Exploded view:** offered when the subject is made of parts
- **Interaction:** hover moments (reveal, tilt, magnet, lift), finished buttons, accordions and sliders; touch and keyboard see everything
- **Sections:** intro → hero → craft → stills → pipeline → cta

## Files

```text
index.html
```

### `index.html`

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pour Over</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22%2317130F%22%2F%3E%3Ctext%20x%3D%2232%22%20y%3D%2243%22%20font-family%3D%22Georgia%2C%20serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20text-anchor%3D%22middle%22%20fill%3D%22%23E07A50%22%3EPO%3C%2Ftext%3E%3C%2Fsvg%3E">
<script>(function(){var r=document.documentElement;document.addEventListener("scene:ready",function(){r.setAttribute("data-scene-ready","")});try{var k="site-theme",s=localStorage.getItem(k),d=window.matchMedia("(prefers-color-scheme: dark)").matches;r.setAttribute("data-theme",s||(d?"dark":"light"))}catch(e){r.setAttribute("data-theme","light")}})();</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@400;700&family=Instrument+Sans:wght@400;700&family=Oooh+Baby:wght@400&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lenis@1.3.28/dist/lenis.css">
<style>
:root, [data-theme="light"] { --bg: #F4EFE6; --surface: #FBF8F2; --ink: #1F1B16; --muted: #5E554A; --line: #DDD3C4; --accent: #A84A27; --accent-ink: #FFF8F2; }
[data-theme="dark"] { --bg: #17130F; --surface: #211C17; --ink: #F1EADF; --muted: #B3A795; --line: #3A3229; --accent: #E07A50; --accent-ink: #1A0F0A; }
:root {
  --font-display: 'Fraunces', Georgia, serif;
  --font-body: 'Instrument Sans', ui-sans-serif, sans-serif;
  --font-accent: 'Oooh Baby', cursive;
  --accent-scale: 1.14;
  --display-weight: 700;
  --display-tracking: -0.02em; --display-case: none;
  --step--1: clamp(0.83rem, 0.8rem + 0.15vw, 0.9rem); --step-0: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
  --step-1: clamp(1.2rem, 1.1rem + 0.5vw, 1.45rem); --step-2: clamp(1.45rem, 1.25rem + 1vw, 2rem);
  --step-3: clamp(1.8rem, 1.4rem + 2vw, 3rem); --step-4: clamp(2.3rem, 1.6rem + 3.5vw, 4.5rem);
  --step-5: clamp(2.9rem, 1.8rem + 5.5vw, 6.5rem);
  --space-1: 0.25rem; --space-2: 0.5rem; --space-3: 0.75rem; --space-4: 1rem;
  --space-5: 1.5rem; --space-6: 2.5rem; --space-7: 4rem; --space-8: 6.5rem;
  --radius-s: 3px; --radius-m: 10px; --radius-l: 22px; --radius-pill: 999px;
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1); --dur-1: 160ms; --dur-2: 320ms; --dur-3: 640ms;
  --measure: 68ch; --container: 72rem;
}

*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
[data-theme="light"] { color-scheme: light; } [data-theme="dark"] { color-scheme: dark; }
[data-theme="light"], [data-theme="dark"] { color: var(--ink); }
body { margin: 0; background: var(--bg); color: var(--ink); font: 400 var(--step-0)/1.6 var(--font-body); -webkit-font-smoothing: antialiased; transition: background var(--dur-2) var(--ease), color var(--dur-2) var(--ease); }
h1, h2, h3, h4 { font-family: var(--font-display); font-weight: var(--display-weight); line-height: 1.1; letter-spacing: var(--display-tracking); text-transform: var(--display-case); margin: 0 0 var(--space-4); text-wrap: balance; }
p { margin: 0 0 var(--space-4); max-width: var(--measure); text-wrap: pretty; }
a { color: inherit; text-underline-offset: 0.2em; }
img, svg { max-width: 100%; display: block; }
button, input, select, textarea { font: inherit; color: inherit; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
nav a { transition: color var(--dur-1) var(--ease), text-underline-offset var(--dur-2) var(--ease); }
nav a[aria-current="true"] { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.55em; }
::selection { background: var(--accent); color: var(--accent-ink); }
html { scrollbar-color: color-mix(in srgb, var(--ink) 28%, transparent) var(--bg); scrollbar-width: thin; }
input, textarea, [contenteditable] { caret-color: var(--accent); }
table, data, [data-figure], .price { font-variant-numeric: tabular-nums; }
:where(section, header, footer) :where(h2, h3) { margin-block: 0 var(--space-3); }
[data-theme="dark"] body { letter-spacing: 0.005em; line-height: 1.65; }
.wrap { width: min(100% - 2 * var(--space-5), var(--container)); margin-inline: auto; }
.theme-toggle { position: fixed; right: var(--space-4); bottom: var(--space-4); z-index: 50; display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--radius-pill); border: 1px solid var(--line); background: var(--surface); color: var(--ink); cursor: pointer; }
.motion [data-reveal] { transition: opacity var(--dur-3) var(--ease), transform var(--dur-3) var(--ease), clip-path var(--dur-3) var(--ease); }
.motion [data-reveal]:not(.is-in) { opacity: 0; transform: translateY(24px); }
.motion [data-reveal="mask"]:not(.is-in) { opacity: 1; transform: translateY(100%); clip-path: inset(0 0 100% 0); }
[data-accent] { font-family: var(--font-accent); font-weight: 400; font-style: normal; text-transform: none; letter-spacing: 0; font-size: calc(1em * var(--accent-scale, 1.2)); line-height: 0; white-space: nowrap; padding-inline: 0.06em; color: var(--accent); }
[data-accent="note"] { display: block; width: fit-content; margin-top: 0.12em; line-height: 1.1; font-size: calc(1.15em * var(--accent-scale, 1.2)); rotate: -2.5deg; transform-origin: left center; padding-inline: 0; }
.lede { max-width: 34ch; font-size: var(--step-1); line-height: 1.45; color: var(--muted); }
[data-hover] { position: relative; }
[data-zoom] { scale: var(--zoom, 1); }
[data-hover="tilt"] { transform: perspective(60rem) rotateX(calc(var(--py, 0) * -7deg)) rotateY(calc(var(--px, 0) * 9deg)); transition: transform var(--dur-1) var(--ease); }
[data-hover="magnet"] { transition: translate var(--dur-1) var(--ease); }
@media not ((hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)) { [data-hover="reveal"] > [data-hover-layer] { display: none; } }
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  [data-hover="reveal"] > [data-hover-layer] { position: absolute; inset: 0; pointer-events: none; opacity: 0; -webkit-mask-image: radial-gradient(circle 9rem at var(--mx, 50%) var(--my, 50%), #000 55%, transparent); mask-image: radial-gradient(circle 9rem at var(--mx, 50%) var(--my, 50%), #000 55%, transparent); transition: opacity var(--dur-2) var(--ease); }
  [data-hover="reveal"].is-hover > [data-hover-layer] { opacity: 1; }
  [data-hover="lift"] [data-hover-show] { opacity: 0; transform: translateY(0.75rem); transition: opacity var(--dur-2) var(--ease), transform var(--dur-2) var(--ease); }
  [data-hover="lift"].is-hover [data-hover-show], [data-hover="lift"]:focus-within [data-hover-show] { opacity: 1; transform: none; }
  [data-hover="lift"] [data-hover-show]:nth-child(2) { transition-delay: 60ms; } [data-hover="lift"] [data-hover-show]:nth-child(3) { transition-delay: 120ms; }
}
.type-w { display: inline-block; white-space: nowrap; }
.is-type .type-c { opacity: 0; -webkit-text-fill-color: transparent; background-image: radial-gradient(circle, currentColor 0 30%, transparent 36%); background-size: 0.07em 0.07em; -webkit-background-clip: text; background-clip: text; transition: opacity 0.08s linear, -webkit-text-fill-color 0.5s ease; }
.is-type .type-c.is-typed { opacity: 1; }
.is-type[data-type="scroll"] .type-c { opacity: 0.3; }
.is-type[data-type="scroll"] .type-c.is-typed { opacity: 1; }
.is-type .type-c.is-filled { -webkit-text-fill-color: currentColor; }
.is-type.is-typing .type-c.is-caret::after { content: ""; display: inline-block; width: 0.06em; height: 0.8em; margin-left: 0.04em; background: currentColor; -webkit-text-fill-color: currentColor; vertical-align: -0.05em; animation: type-caret 0.7s steps(1) infinite; }
@keyframes type-caret { 50% { opacity: 0; } }
[data-float] { position: relative; perspective: 1400px; touch-action: pan-y; cursor: grab; }
[data-float] > img { display: block; width: 100%; height: auto; transform: rotateY(var(--ry, 0deg)) rotateX(var(--rx, 0deg)); animation: float-bob 6.5s ease-in-out infinite; will-change: transform; }
[data-float]::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(105deg, transparent calc(var(--sheen, 50%) - 16%), rgb(255 255 255 / 0.32) var(--sheen, 50%), transparent calc(var(--sheen, 50%) + 16%)); mix-blend-mode: soft-light; -webkit-mask: var(--float-mask) center / 100% 100% no-repeat; mask: var(--float-mask) center / 100% 100% no-repeat; transform: rotateY(var(--ry, 0deg)) rotateX(var(--rx, 0deg)); animation: float-bob 6.5s ease-in-out infinite; }
[data-float]::before { content: ""; position: absolute; left: 18%; right: 18%; bottom: -7%; height: 9%; border-radius: 50%; background: radial-gradient(closest-side, rgb(0 0 0 / 0.42), transparent); animation: float-shadow 6.5s ease-in-out infinite; }
@keyframes float-bob { 50% { translate: 0 -2.4%; } } @keyframes float-shadow { 50% { scale: 0.82; opacity: 0.7; } }
[data-sway] { translate: calc(var(--px, 0) * var(--sway, 18px)) 0; rotate: y calc(var(--px, 0) * 3deg); transition: translate 1.1s cubic-bezier(0.16, 1, 0.3, 1), rotate 1.1s cubic-bezier(0.16, 1, 0.3, 1); }
.menu-bars { position: relative; width: 2.75rem; height: 2.75rem; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
.menu-bars::before, .menu-bars::after { content: ""; position: absolute; right: 18%; height: 3px; border-radius: 1px; background: currentColor; transform: skewX(-28deg); transition: top var(--dur-2) var(--ease), rotate var(--dur-2) var(--ease), left var(--dur-2) var(--ease); }
.menu-bars::before { top: 38%; left: 18%; } .menu-bars::after { top: 56%; left: 32%; }
.menu-bars:hover::after { left: 18%; } .menu-bars[aria-expanded="true"]::before { top: 47%; rotate: 45deg; } .menu-bars[aria-expanded="true"]::after { top: 47%; left: 18%; rotate: -45deg; }
@media (prefers-reduced-motion: reduce) { [data-float] > img, [data-float]::after, [data-float]::before { animation: none; } [data-sway] { translate: none; rotate: none; } }
.carry-ghost { position: fixed; z-index: 45; margin: 0; pointer-events: none; visibility: hidden; transform-origin: 50% 50%; will-change: transform, left, top, width, height; }
.carry-grow { z-index: 40; border-style: solid; box-shadow: 0 2rem 5rem rgb(0 0 0 / 0.5); }
.scene-cut { position: absolute; inset: 0; z-index: 2; background: var(--bg); opacity: 0; pointer-events: none; } .scene-cut.is-cut { animation: scene-cut 380ms cubic-bezier(0.3, 0, 0.2, 1); } @keyframes scene-cut { 0%, 30% { opacity: 1; } 100% { opacity: 0; } }
.liquid-lens { position: fixed; left: -46px; top: -46px; z-index: 118; width: 92px; height: 92px; border-radius: 50%; pointer-events: none; visibility: hidden; will-change: transform; -webkit-backdrop-filter: url(#liquid-glass) brightness(1.1) saturate(1.45) contrast(1.06); backdrop-filter: url(#liquid-glass) brightness(1.1) saturate(1.45) contrast(1.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.3), inset 2px 3px 6px rgba(255,255,255,0.4), inset -5px -7px 14px rgba(4,8,20,0.32), inset 3px 0 5px rgba(255,80,170,0.2), inset -3px 0 5px rgba(80,190,255,0.26), 0 14px 30px -10px rgba(0,0,0,0.5); }
.liquid-lens::before { content: ""; position: absolute; inset: 10% 24% 54% 14%; border-radius: 50%; background: radial-gradient(closest-side, rgba(255,255,255,0.85), rgba(255,255,255,0)); rotate: -28deg; }
.liquid-lens::after { content: ""; position: absolute; inset: 66% 20% 9% 38%; border-radius: 50%; background: radial-gradient(closest-side, rgba(255,255,255,0.3), rgba(255,255,255,0)); }
.liquid-lens.is-frost { -webkit-backdrop-filter: blur(6px) saturate(1.8) brightness(1.16); backdrop-filter: blur(6px) saturate(1.8) brightness(1.16); }
[data-portal="doors-x"].is-opening > [data-stage] { -webkit-mask-image: linear-gradient(90deg, #000 calc(50% - var(--open) * 50%), transparent calc(50% - var(--open) * 50%), transparent calc(50% + var(--open) * 50%), #000 calc(50% + var(--open) * 50%)); mask-image: linear-gradient(90deg, #000 calc(50% - var(--open) * 50%), transparent calc(50% - var(--open) * 50%), transparent calc(50% + var(--open) * 50%), #000 calc(50% + var(--open) * 50%)); }
[data-portal="doors-y"].is-opening > [data-stage] { -webkit-mask-image: linear-gradient(180deg, #000 calc(50% - var(--open) * 50%), transparent calc(50% - var(--open) * 50%), transparent calc(50% + var(--open) * 50%), #000 calc(50% + var(--open) * 50%)); mask-image: linear-gradient(180deg, #000 calc(50% - var(--open) * 50%), transparent calc(50% - var(--open) * 50%), transparent calc(50% + var(--open) * 50%), #000 calc(50% + var(--open) * 50%)); }
.btn { display: inline-flex; align-items: center; gap: var(--space-2); padding: 0.85em 1.45em; border-radius: var(--radius-pill); border: 1px solid currentColor; background: transparent; color: inherit; font: inherit; font-weight: 600; letter-spacing: 0.02em; line-height: 1.2; text-decoration: none; overflow: hidden; cursor: pointer; transition: background var(--dur-2) var(--ease), color var(--dur-2) var(--ease), border-color var(--dur-2) var(--ease), scale var(--dur-1) var(--ease); }
.btn--solid { background: var(--ink); color: var(--bg); border-color: var(--ink); }
.btn:hover { background: var(--ink); color: var(--bg); border-color: var(--ink); } .btn--solid:hover { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
.btn:active { scale: 0.96; } .btn:disabled { opacity: 0.4; cursor: not-allowed; }
.btn > span { display: inline-block; text-shadow: 0 2.4em currentColor; transition: translate var(--dur-2) var(--ease); }
.btn:hover > span, .btn:focus-visible > span { translate: 0 -2.4em; }
details[data-accordion] > summary { list-style: none; display: flex; justify-content: space-between; align-items: center; gap: var(--space-4); cursor: pointer; }
details[data-accordion] > summary::-webkit-details-marker { display: none; }
details[data-accordion] > summary::after { content: ""; flex: none; width: 0.9em; height: 0.9em; background: linear-gradient(currentColor, currentColor) center / 100% 1.5px no-repeat, linear-gradient(currentColor, currentColor) center / 1.5px 100% no-repeat; transition: rotate var(--dur-2) var(--ease); }
details[data-accordion].is-open > summary::after, details[data-accordion][open]:not(.is-closing) > summary::after { rotate: 45deg; }
details[data-accordion] > summary + * { overflow: hidden; }
[data-slides] { display: grid; grid-auto-flow: column; grid-auto-columns: min(78%, 26rem); gap: var(--space-4); overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain; cursor: grab; }
[data-slides]::-webkit-scrollbar { display: none; } [data-slides].is-dragging { cursor: grabbing; scroll-snap-type: none; user-select: none; }
[data-slides] > * { scroll-snap-align: center; scale: calc(1 - var(--d, 0) * 0.08); opacity: calc(1 - var(--d, 0) * 0.45); transition: scale var(--dur-1) linear, opacity var(--dur-1) linear; }
[data-progress] { height: 2px; background: var(--line); position: relative; overflow: hidden; } [data-progress]::after { content: ""; position: absolute; inset: 0; background: var(--ink); transform-origin: left; scale: max(0.08, var(--p, 0)) 1; transition: scale var(--dur-1) linear; }
.split-w { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.08em; margin-bottom: -0.08em; } .split-w > span { display: inline-block; translate: 0 105%; transition: translate 0.9s cubic-bezier(0.16, 1, 0.3, 1) calc(var(--i, 0) * 55ms); }
.split-a { opacity: 0; transition: opacity 0.9s var(--ease) calc(var(--i, 0) * 55ms + 120ms); }
.is-split-in .split-w > span { translate: none; } .is-split-in .split-a { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .split-w > span { translate: none; transition: none; } .split-a { opacity: 1; transition: none; } .btn > span { transition: none; } .btn:hover > span { translate: none; } [data-slides] > * { scale: none; opacity: 1; } }
[data-reel-row] { display: flex; gap: var(--space-5); overflow-x: auto; scroll-snap-type: x mandatory; }
[data-reel-row] > * { flex: none; scroll-snap-align: center; }
.is-reel [data-reel-stage] { height: 100vh; overflow: hidden; will-change: clip-path, transform; } .is-reel [data-reel-row] { height: 100vh; overflow: visible; align-items: center; gap: 14vw; scroll-snap-type: none; will-change: transform; }
.is-reel [data-reel-row] > * { transform: perspective(1400px) rotateY(calc(var(--s, 0) * -30deg)) scale(calc(1.5 - var(--d, 0) * 0.8)); opacity: max(0.25, calc(1.2 - var(--d, 0) * 0.7)); will-change: transform, opacity; }
.is-reel [data-reel-row] > * canvas, .is-reel [data-reel-row] > * img { translate: calc(var(--s, 0) * 11%) 0; }
canvas[data-screen].is-fresh { animation: screen-in var(--dur-3) var(--ease); }
@keyframes screen-in { from { opacity: 0.35; filter: blur(8px); scale: 0.985; } }
[data-when][hidden] { display: none; }
.ribbon-bridge { position: relative; z-index: 6; height: clamp(22rem, 62vh, 38rem); margin-block: -8vh -20vh; pointer-events: none; }
.ribbon-bridge svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ribbon-bridge path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ribbon-body { stroke: var(--accent); stroke-width: clamp(16px, 2.1vw, 30px); }
.ribbon-shine { stroke: color-mix(in srgb, #fff 55%, var(--accent)); stroke-width: clamp(3px, 0.36vw, 5px); opacity: 0.5; translate: 0 -0.3%; }
[data-portal="frame"] > [data-stage] { will-change: clip-path, scale; transform-origin: 50% 50%; }
[data-portal="wipe-x"] > [data-stage] { translate: calc(var(--open, 0) * -100%) 0; }
[data-portal="wipe-y"] > [data-stage] { translate: 0 calc(var(--open, 0) * -100%); }
.is-turning [data-turn-stage] { position: relative; height: 100vh; overflow: hidden; perspective: 2200px; perspective-origin: 50% 50%; }
.is-turning [data-turn-face] { position: absolute; inset: 0; backface-visibility: hidden; transform-origin: 50% 50%; will-change: transform; filter: brightness(calc(0.45 + var(--face, 1) * 0.55)); }
.is-fading [data-turn-stage] { perspective: none; } .is-fading [data-turn-face] { will-change: transform, opacity, filter; }
.is-falling [data-turn-stage] { perspective: none; } .is-falling [data-turn-face] { filter: none; will-change: transform, clip-path; }
.fall-edge { position: absolute; left: 0; right: 0; bottom: 0; z-index: 30; visibility: hidden; pointer-events: none; background: linear-gradient(180deg, rgb(255 255 255 / 0.4), transparent 45%, rgb(0 0 0 / 0.35)), repeating-linear-gradient(-58deg, var(--fall-edge, var(--accent)) 0 8px, color-mix(in srgb, var(--fall-edge, var(--accent)) 58%, black) 8px 11px); }
[data-slide] { position: relative; background: var(--bg); border-radius: var(--radius-l) var(--radius-l) 0 0; box-shadow: 0 -1px 0 var(--line), 0 -1.5rem 3rem rgb(0 0 0 / 0.28); }
[data-slide="tilt"] { border-radius: 0; box-shadow: none; clip-path: polygon(0 calc(var(--tilt, 0) * 22vh), 100% 0, 100% 100%, 0 100%); }
.slide-edge { position: absolute; inset: 0 0 auto; z-index: 20; height: calc(22vh + 30px); pointer-events: none; opacity: min(1, calc(var(--tilt, 0) * 6)); clip-path: polygon(0 calc(var(--tilt, 0) * 22vh), 100% 0, 100% 24px, 0 calc(var(--tilt, 0) * 22vh + 24px)); background: repeating-linear-gradient(-58deg, var(--accent) 0 8px, color-mix(in srgb, var(--accent) 62%, var(--bg)) 8px 11px), var(--accent); box-shadow: inset 0 1px 0 color-mix(in srgb, var(--ink) 50%, transparent); }
.slide-edge::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgb(255 255 255 / 0.35), transparent 40%, rgb(0 0 0 / 0.25)); }
[data-slide="flow"] { border-radius: 0; box-shadow: none; }
.flow-backing { position: fixed; inset: 0; z-index: -1; visibility: hidden; pointer-events: none; }
.flow-rim { position: absolute; left: 0; right: 0; top: 0; height: 100vh; z-index: 40; visibility: hidden; pointer-events: none; background: var(--flow-edge, color-mix(in srgb, var(--accent) 75%, white 10%)); }
.is-under { position: sticky; }
.slide-shade { position: absolute; inset: 0; z-index: 30; background: var(--bg); opacity: 0; pointer-events: none; }
.s-intro { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; padding: var(--space-7) var(--space-5); color: var(--ink); background: linear-gradient(color-mix(in srgb, var(--muted) 16%, transparent) 1px, transparent 1px) 0 0 / 2.5rem 2.5rem, linear-gradient(90deg, color-mix(in srgb, var(--muted) 16%, transparent) 1px, transparent 1px) 0 0 / 2.5rem 2.5rem, radial-gradient(circle at 50% 45%, var(--surface), var(--bg) 70%); transition: transform 1.1s cubic-bezier(0.76, 0, 0.24, 1), visibility 0s linear 1.1s; animation: intro-fallback 1ms 10s forwards; }
.s-intro svg { width: min(80vw, 30rem); height: auto; max-height: 62vh; color: var(--muted); }
.s-intro [pathLength] { stroke-dasharray: 1; stroke-dashoffset: 1; animation: intro-draw 1.4s var(--ease) forwards; animation-delay: calc(var(--i, 0) * 55ms); }
.s-intro text { opacity: 0; animation: intro-fade 0.6s 1.3s forwards; }
.intro-title { position: absolute; left: var(--space-5); top: var(--space-5); margin: 0; font-family: var(--font-display); font-size: var(--step-0); letter-spacing: 0.35em; text-transform: uppercase; }
.intro-count { position: absolute; right: var(--space-5); bottom: var(--space-5); margin: 0; font-family: var(--font-display); font-size: var(--step-3); font-variant-numeric: tabular-nums; }
.intro-note { position: absolute; left: var(--space-5); bottom: var(--space-5); margin: 0; font-size: var(--step--1); letter-spacing: 0.3em; text-transform: uppercase; color: var(--muted); }
.intro-line { position: absolute; left: 50%; bottom: max(var(--space-8), 13vh); translate: -50% 0; width: min(34ch, 86vw); margin: 0; text-align: center; font-size: var(--step-0); line-height: 1.5; color: var(--muted); opacity: 0; animation: intro-fade 0.9s 0.5s forwards; }
.s-intro.is-out { transform: translateY(-100%); visibility: hidden; }
.intro-lock, .intro-lock body { overflow: hidden; }
@keyframes intro-draw { to { stroke-dashoffset: 0; } } @keyframes intro-fade { to { opacity: 1; } } @keyframes intro-fallback { to { visibility: hidden; } }
@media (prefers-reduced-motion: reduce) { .s-intro { display: none; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }

.s-hero { position: relative; }
.s-hero__nav { position: fixed; inset: 0 0 auto; z-index: 40; display: flex; align-items: center; justify-content: space-between; padding: var(--space-4) clamp(var(--space-4), 4vw, var(--space-7)); }
.s-hero__mark { font-family: var(--font-display); font-size: var(--step-0); letter-spacing: 0.18em; text-transform: uppercase; text-decoration: none; color: var(--ink); }
.s-hero__panel { position: absolute; top: calc(100% - var(--space-2)); right: clamp(var(--space-4), 4vw, var(--space-7)); display: grid; gap: var(--space-4); min-width: 14rem; padding: var(--space-5); border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent); border-radius: var(--radius-m); background: color-mix(in srgb, var(--bg) 92%, transparent); }
.s-hero__panel a { font-family: var(--font-display); font-size: var(--step-2); text-decoration: none; color: var(--ink); transition: color var(--dur-1) var(--ease); }
.s-hero__panel a:hover, .s-hero__panel a:focus-visible, .s-hero__panel a[aria-current="true"] { color: var(--accent); }
.s-hero__panel[hidden] { display: none; }
.s-hero__scrub { position: relative; height: 260vh; }
.s-hero__stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; background: radial-gradient(ellipse 70% 60% at 62% 45%, color-mix(in srgb, var(--accent) 14%, var(--bg)), var(--bg) 72%); }
.s-hero__fallback, .s-hero__canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.s-hero__fallback { object-fit: cover; transition: opacity 0.9s var(--ease); }
html[data-scene-ready] .s-hero__fallback { opacity: 0; }
.s-hero__canvas { z-index: 2; touch-action: pan-y; cursor: grab; }
.s-hero__copy { position: absolute; z-index: 3; left: clamp(var(--space-4), 5vw, var(--space-8)); bottom: clamp(var(--space-6), 9vh, var(--space-8)); max-width: 30rem; pointer-events: none; }
.s-hero__copy h1 { margin: 0 0 var(--space-4); font-size: var(--step-5); line-height: 0.92; color: var(--ink); }
.s-hero__copy [data-accent] { color: var(--accent); }
.s-hero__copy .lede { margin: 0; color: color-mix(in srgb, var(--ink) 78%, transparent); }
@media (max-width: 47.99rem) { .s-hero__copy { right: var(--space-4); bottom: var(--space-5); } }

.s-craft { position: relative; z-index: 6; margin-top: -100vh; border-radius: var(--radius-l) var(--radius-l) 0 0; background: var(--bg); }
.s-craft__scrub { position: relative; height: 420vh; }
.s-craft__stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; }
.s-craft__canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.s-craft__chapters { position: absolute; inset: 0; pointer-events: none; }
.s-craft__chapter { position: absolute; left: clamp(var(--space-4), 5vw, var(--space-8)); bottom: clamp(var(--space-6), 10vh, var(--space-8)); max-width: 26rem; opacity: 0; translate: 0 var(--space-4); transition: opacity 0.7s var(--ease), translate 0.7s var(--ease); }
.s-craft__chapter.is-active { opacity: 1; translate: 0 0; }
.s-craft__chapter h2 { margin: 0 0 var(--space-3); font-size: var(--step-4); line-height: 0.98; color: var(--ink); }
.s-craft__chapter [data-accent] { color: var(--accent); }
.s-craft__chapter p { margin: 0; color: color-mix(in srgb, var(--ink) 80%, transparent); }
@media (max-width: 47.99rem) { .s-craft__chapter { right: var(--space-4); } }
@media (prefers-reduced-motion: reduce) { .s-craft { margin-top: 0; } .s-craft__chapter { opacity: 1; position: static; padding: var(--space-5); translate: none; } .s-craft__stage { position: static; height: auto; } .s-craft__canvas { position: static; height: 60vh; } .s-craft__scrub { height: auto; } }

.s-stills { position: relative; z-index: 7; padding-block: var(--space-8); background: var(--bg); }
.s-stills h2 { max-width: 16ch; margin-bottom: var(--space-7); font-size: var(--step-5); line-height: 0.95; }
.s-stills [data-accent] { color: var(--accent); }
.s-stills__row { display: grid; gap: var(--space-5); margin: 0 0 var(--space-8); align-items: center; }
.s-stills__row img { width: 100%; height: auto; border-radius: var(--radius-m); }
.s-stills__row h3 { margin: 0 0 var(--space-3); font-size: var(--step-2); color: var(--ink); }
.s-stills__row p { margin: 0; max-width: 44ch; color: color-mix(in srgb, var(--ink) 78%, transparent); font-variant-numeric: tabular-nums; }
@media (min-width: 48rem) {
  .s-stills__row { grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: clamp(var(--space-6), 5vw, var(--space-8)); }
  .s-stills__row:nth-of-type(even) { grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); }
  .s-stills__row:nth-of-type(even) img { order: 2; }
}

.s-pipeline { position: relative; z-index: 7; padding-block: var(--space-8); background: var(--bg); }
.s-pipeline h2 { max-width: 14ch; margin-bottom: var(--space-7); font-size: var(--step-5); line-height: 0.95; }
.s-pipeline [data-accent] { color: var(--accent); }
.s-pipeline__steps { display: grid; gap: var(--space-6); margin: 0; padding: 0; list-style: none; counter-reset: step; }
.s-pipeline__steps li { counter-increment: step; padding-top: var(--space-4); border-top: 1px solid color-mix(in srgb, var(--accent) 35%, transparent); }
.s-pipeline__steps li::before { content: counter(step); display: block; margin-bottom: var(--space-3); font-family: var(--font-display); font-size: var(--step-3); color: var(--accent); font-variant-numeric: tabular-nums; }
.s-pipeline__steps h3 { margin: 0 0 var(--space-2); font-size: var(--step-2); color: var(--ink); }
.s-pipeline__steps p { margin: 0; max-width: 36ch; color: color-mix(in srgb, var(--ink) 78%, transparent); }
@media (min-width: 48rem) { .s-pipeline__steps { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--space-5); } }

.s-cta { position: relative; z-index: 7; padding-block: var(--space-8) var(--space-6); background: var(--bg); }
.s-cta__inner { display: grid; justify-items: start; padding-block: var(--space-8); }
.s-cta__inner h2 { max-width: 12ch; margin-bottom: var(--space-5); font-size: var(--step-5); line-height: 0.95; }
.s-cta [data-accent] { color: var(--accent); }
.s-cta__actions { display: flex; flex-wrap: wrap; gap: var(--space-3); margin-top: var(--space-5); }
.s-cta__foot { display: grid; gap: var(--space-4); padding-top: var(--space-6); border-top: 1px solid color-mix(in srgb, var(--accent) 30%, transparent); font-size: var(--step--1); color: var(--muted); }
.s-cta__foot p { margin: 0; max-width: 60ch; }
.s-cta__foot nav { display: flex; flex-wrap: wrap; gap: var(--space-5); }
.s-cta__foot a { letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none; }
.s-cta__foot a:hover, .s-cta__foot a:focus-visible { color: var(--ink); }
@media (min-width: 48rem) { .s-cta__foot { grid-template-columns: 1fr auto; align-items: center; gap: var(--space-6); } }
</style>
</head>
<body>
<main>
<div class="s-intro">
<svg viewBox="0 0 200 210" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="A blueprint of a V-shaped pour-over dripper with a ribbed cone, a flange and a handle, standing on a server">
<path pathLength="1" stroke-width="1.4" d="M44 52 C80 47 120 47 156 52 L116 118 L84 118 Z"/>
<path pathLength="1" stroke-width="0.8" d="M52 56 C84 52 116 52 148 56"/>
<path pathLength="1" stroke-width="0.7" d="M62 60 L90 112 M76 58 L96 112 M92 58 L102 112 M108 58 L106 112 M124 58 L112 112 M138 60 L118 112"/>
<path pathLength="1" stroke-width="1.4" d="M156 54 C186 52 192 86 160 92"/>
<path pathLength="1" stroke-width="1.4" d="M76 118 L124 118 L128 124 L72 124 Z"/>
<path pathLength="1" stroke-width="1.2" d="M82 124 C70 132 68 140 72 150 C74 168 74 180 80 186 L120 186 C126 180 126 168 128 150 C132 140 130 132 118 124"/>
<path pathLength="1" stroke-width="0.7" d="M74 158 L126 158"/>
<path pathLength="1" stroke-width="0.7" d="M100 128 L100 156"/>
<path pathLength="1" stroke-width="0.6" d="M30 190 L170 190"/>
<text x="100" y="204" text-anchor="middle" font-size="6.5" fill="currentColor" stroke="none" letter-spacing="2.4">CYCLES · GLB · 2026</text>
</svg>
<p class="intro-line">A porcelain pour-over dripper on walnut, lit in Blender and shown here in real time.</p>
</div>

<header class="s-hero" data-theme="dark">
  <nav class="s-hero__nav" aria-label="Primary">
    <a class="s-hero__mark" href="#top">Pour Over</a>
    <button class="menu-bars" type="button" aria-label="Menu" aria-controls="s-hero-panel" aria-expanded="false"></button>
    <div class="s-hero__panel" id="s-hero-panel" hidden>
      <a href="#craft">Craft</a>
      <a href="#stills">Stills</a>
      <a href="#pipeline">Pipeline</a>
    </div>
  </nav>
  <div class="s-hero__scrub" id="top" data-scrub data-feel="heavy">
    <div class="s-hero__stage" data-hover="reveal">
      <img class="s-hero__fallback" src="assets/hero.png" alt="A white porcelain pour-over dripper on a glass server of coffee, beside a tumbler of water, on a walnut table" width="1920" height="1080" fetchpriority="high" decoding="async">
      <canvas class="s-hero__canvas" data-scene aria-label="A real-time 3D model of the dripper. Drag to turn it."></canvas>
      <div class="s-hero__copy">
        <h1 data-type>Pour <span data-accent>Over</span></h1>
        <p class="lede">White porcelain, glass, coffee and walnut, built in Blender. Drag to turn it.</p>
      </div>
    </div>
  </div>
</header>

<section class="s-craft" id="craft" data-theme="dark" data-slide="flow">
  <div class="s-craft__scrub" data-scrub data-feel="heavy">
    <div class="s-craft__stage">
      <canvas class="s-craft__canvas" data-scene aria-label="The same model, with the camera moving to the porcelain lip, the walnut grain and the caustic under the water tumbler"></canvas>
      <div class="s-craft__chapters">
        <article class="s-craft__chapter" data-at="0,0.34">
          <h2>The <span data-accent>porcelain</span></h2>
          <p>Light bleeds warm through the thin lip. In Cycles it is subsurface scattering with a 3.5 mm radius under a clear glaze; glTF cannot carry that, so the model keeps a clearcoat and a faint sheen instead.</p>
        </article>
        <article class="s-craft__chapter" data-at="0.34,0.67">
          <h2>The <span data-accent>walnut</span></h2>
          <p>Growth rings, fibres and pores are three bump maps over a procedural grain, nine boards each cut differently. For the real-time model the grain is baked to a 2048 px normal map, an albedo map and a roughness map.</p>
        </article>
        <article class="s-craft__chapter" data-at="0.67,1.01">
          <h2>The <span data-accent>caustics</span></h2>
          <p>Water and coffee act as lenses under one small light. Photons were traced through the real meshes with Snell's law and Fresnel, tinted by the coffee, and baked to a light map the table carries.</p>
        </article>
      </div>
    </div>
  </div>
</section>

<section class="s-stills" id="stills" data-theme="dark">
  <div class="wrap">
    <h2 data-type>Three tests, three <span data-accent>stills</span></h2>
    <figure class="s-stills__row" data-reveal>
      <img src="assets/rim.png" alt="Close-up of the porcelain lip with spiral ribs inside the cone and a warm glow where light passes through the wall" width="1600" height="900" loading="lazy" decoding="async">
      <figcaption><h3>Subsurface scattering</h3><p>Cycles, 256 samples, random-walk subsurface with a 3.5 mm scale and a radius of 1.0, 0.55, 0.32 (red, green, blue) under a clear glaze at IOR 1.5. The warm bleed in the wall is the red channel travelling furthest.</p></figcaption>
    </figure>
    <figure class="s-stills__row" data-reveal>
      <img src="assets/wood.png" alt="Close-up of walnut boards with visible grain and fibres, and a warm patch of light inside the shadow of a tumbler of water" width="1600" height="900" loading="lazy" decoding="async">
      <figcaption><h3>Bump-mapped grain</h3><p>Cycles, 512 samples. Three chained bump nodes: pores at 0.4 mm, fibres at 0.6 mm and growth rings at 0.4 mm, over a procedural wave texture. Inside the tumbler's shadow, the caustic from the water at IOR 1.333.</p></figcaption>
    </figure>
    <figure class="s-stills__row" data-reveal>
      <img src="assets/hero.png" alt="The whole scene: porcelain dripper on a glass server of dark coffee, a tumbler of water and scattered beans on a walnut table, lit from behind" width="1920" height="1080" loading="lazy" decoding="async">
      <figcaption><h3>The whole scene</h3><p>Cycles, 512 samples, 1920 by 1080, one small key light and a studio light for fill. Glass is IOR 1.5, coffee 1.34 with absorption, water 1.333.</p></figcaption>
    </figure>
  </div>
</section>

<section class="s-pipeline" id="pipeline" data-theme="dark">
  <div class="wrap">
    <h2 data-type>How it was <span data-accent>made</span></h2>
    <ol class="s-pipeline__steps">
      <li data-reveal><h3>Model</h3><p>The cone is a lathe of one profile, softened by corner cutting, with fourteen spiral ribs pressed into the inner wall.</p></li>
      <li data-reveal><h3>Shade</h3><p>Porcelain, glass, coffee and walnut are shaded in Cycles. A photon trace through the water and coffee gives the caustic.</p></li>
      <li data-reveal><h3>Bake</h3><p>The walnut goes to albedo, roughness and normal maps. The table's shadow and caustic go to two light maps.</p></li>
      <li data-reveal><h3>Export</h3><p>One glb of about five megabytes, plus a studio light, shown through the scene kit with <code>model()</code> and <code>studio()</code>.</p></li>
    </ol>
  </div>
</section>

<section class="s-cta" data-theme="dark">
  <div class="wrap s-cta__inner">
    <h2 data-type>Pour it <span data-accent>again</span></h2>
    <p class="lede">Turn the model once more, or read how it was built.</p>
    <div class="s-cta__actions">
      <a class="btn btn--solid" href="#top" data-hover="magnet"><span>Back to the model</span></a>
      <a class="btn" href="#pipeline" data-hover="magnet"><span>How it was made</span></a>
    </div>
  </div>
  <footer class="wrap s-cta__foot">
    <p>A reference build for the Druve agent: a Blender asset, exported to glb, shown through the scene kit. Studio light from Poly Haven, CC0.</p>
    <nav aria-label="Footer"><a href="#craft">Craft</a><a href="#stills">Stills</a><a href="#pipeline">Pipeline</a></nav>
  </footer>
</section>
</main>
<button class="theme-toggle" type="button" aria-label="Switch light or dark theme" onclick="toggleTheme()"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 1 0 0 17z" fill="currentColor"/><circle cx="12" cy="12" r="8.5"/></svg></button>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.3.28/dist/lenis.min.js"></script>
<script>
function toggleTheme(){var r=document.documentElement,n=r.getAttribute("data-theme")==="dark"?"light":"dark";r.setAttribute("data-theme",n);try{localStorage.setItem("site-theme",n)}catch(e){}}
function initIntro() {
  var el = document.querySelector(".s-intro"), root = document.documentElement;
  if (!el) return false;
  var done = function () { document.dispatchEvent(new Event("intro:done")); };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("is-out"); setTimeout(done); return false; }

  root.classList.add("intro-lock");
  var add = function (cls, text) { var p = document.createElement("p"); p.className = cls; p.textContent = text; p.setAttribute("aria-hidden", "true"); el.appendChild(p); return p; };
  add("intro-title", "Pour Over"); add("intro-note", "Loading"); var count = add("intro-count", "000");
  el.querySelectorAll("[pathLength]").forEach(function (p, i) { p.style.setProperty("--i", i); });
  var need = [document.fonts ? document.fonts.ready : 0, new Promise(function (r) { if (document.readyState === "complete") r(); else window.addEventListener("load", r, { once: true }); }), new Promise(function (r) { setTimeout(r, Math.max(1800, 2000 + el.querySelectorAll("[pathLength]").length * 55)); })];
  if (document.querySelector("[data-scene]")) need.push(new Promise(function (r) { if (root.hasAttribute("data-scene-ready")) r(); else document.addEventListener("scene:ready", r, { once: true }); }));
  var target = 0, shown = 0, left = need.length, out = false;
  need.forEach(function (p) { Promise.resolve(p).then(function () { left--; target = 100 * (1 - left / need.length); }); });
  var leave = function () { if (out) return; out = true; count.textContent = "100"; setTimeout(function () { el.classList.add("is-out"); root.classList.remove("intro-lock"); done(); }, 260); };
  var last = performance.now();
  var frame = function (now) { var dt = Math.min(250, now - last); last = now; shown = Math.min(target, shown + Math.max(dt * 0.024, (target - shown) * 0.0048 * dt)); count.textContent = String(Math.round(shown)).padStart(3, "0"); if (shown >= 100) leave(); else if (!out) requestAnimationFrame(frame); };
  requestAnimationFrame(frame);
  setTimeout(leave, 9000);
  return true;
}
function initMotion(libs) {
  var intro = initIntro();
  var gate = function (fn) { if (intro) document.addEventListener("intro:done", fn, { once: true }); else fn(); };
  var els = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var show = function () { els.forEach(function (el) { el.classList.add("is-in"); }); return function () {}; };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return show();
  if (!libs || !libs.gsap || !libs.ScrollTrigger || !libs.Lenis) { var lock = document.documentElement; gate(function () { lock.classList.remove("intro-lock"); }); return show(); }
  var gsap = libs.gsap, ST = libs.ScrollTrigger;
  var RIBBONS = [];
  gsap.registerPlugin(ST);
  var lenis = new libs.Lenis({ lerp: 0.065, wheelMultiplier: 0.44, touchMultiplier: 0.9 });
  lenis.on("scroll", ST.update);
  var tick = function (t) { lenis.raf(t * 1000); };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  if (intro) { lenis.stop(); gate(function () { lenis.start(); ST.refresh(); }); }
  gate(function () { els.forEach(function (el) { var onScreen = el.getBoundingClientRect().top < window.innerHeight; var mask = el.getAttribute("data-reveal") === "mask"; gsap.fromTo(el, mask ? { yPercent: 100, clipPath: "inset(0% 0% 100% 0%)" } : { y: 28, opacity: 0 }, { yPercent: 0, y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: mask ? 1.1 : 0.9, ease: mask ? "expo.out" : "power3.out", scrollTrigger: { trigger: el, start: onScreen ? "top bottom" : "top 85%", once: true } }); }); });
  document.querySelectorAll("[data-parallax]").forEach(function (el) { var s = parseFloat(el.getAttribute("data-parallax")) || 0.2; gsap.to(el, { yPercent: -s * 100, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }); });
  document.querySelectorAll("[data-pin]").forEach(function (el) { ST.create({ trigger: el, start: "top top", end: "+=100%", pin: true }); });
  var smooth = function (t) { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  document.querySelectorAll("[data-portal]").forEach(function (el) { var stage = el.querySelector("[data-stage]"), next = el.getAttribute("data-portal") === "frame" ? null : el.nextElementSibling; if (!stage) return; stage.style.zIndex = 3; if (next) { next.style.position = "relative"; next.style.zIndex = 1; next.style.transformOrigin = "50% " + (window.innerHeight / 2) + "px"; next.style.willChange = "clip-path, scale"; var pull = function () { next.style.marginTop = "-" + window.innerHeight + "px"; }; pull(); window.addEventListener("resize", pull); } });
  document.querySelectorAll("[data-scrub], [data-portal]").forEach(function (el) { var portal = el.hasAttribute("data-portal"), from = parseFloat(el.getAttribute("data-portal-from")) || 0.72, stage = portal ? el.querySelector("[data-stage]") : null, frame = portal && el.getAttribute("data-portal") === "frame", next = portal && !frame ? el.nextElementSibling : null, ring = null; if (portal && el.getAttribute("data-portal") === "mirror") { ring = document.createElement("div"); ring.className = "portal-ring"; ring.setAttribute("aria-hidden", "true"); document.body.appendChild(ring); } var put = function (p) { el.style.setProperty("--progress", p.toFixed(4)); el.dispatchEvent(new CustomEvent("scrub", { detail: p })); if (!portal) return; var o = smooth((p - from) / (1 - from)); el.style.setProperty("--open", o.toFixed(4)); el.classList.toggle("is-opening", o > 0.001); if (stage && frame) { var m = Math.min(40, window.innerWidth * 0.035); stage.style.clipPath = o > 0 ? "inset(" + (o * m).toFixed(1) + "px round " + (o * 28).toFixed(1) + "px)" : ""; stage.style.scale = o > 0 ? (1 - 0.04 * o).toFixed(4) : ""; } else if (stage) { stage.style.pointerEvents = o > 0.02 ? "none" : ""; stage.style.visibility = o > 0.985 ? "hidden" : ""; } if (next && stage) { next.style.translate = o > 0 ? "0 " + (-(1 - p) * (el.offsetHeight - window.innerHeight)).toFixed(1) + "px" : ""; var kind = el.getAttribute("data-portal"), round = kind === "iris" || kind === "mirror"; if (round) { var R = Math.hypot(window.innerWidth, window.innerHeight) / 2 * 1.02; next.style.zIndex = o > 0 ? 4 : 1; next.style.clipPath = o > 0 && o < 1 ? "circle(" + (o * R).toFixed(1) + "px at 50% " + (window.innerHeight / 2).toFixed(0) + "px)" : ""; next.style.scale = o > 0 ? String((1 + 0.08 * (1 - o)).toFixed(4)) : ""; if (ring) { ring.style.opacity = o > 0 && o < 1 ? String(Math.min(1, (1 - o) * 4).toFixed(3)) : "0"; ring.style.transform = "scale(" + (o * R / Math.max(window.innerWidth, window.innerHeight)).toFixed(4) + ")"; } } } el.dispatchEvent(new CustomEvent("portal", { detail: o })); }; var st = ST.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: function (self) { put(self.progress); } }); put(st.progress); });
  var bridge = function (id) {
    var NS = "http://www.w3.org/2000/svg", at = document.querySelector("." + id);
    if (!at || !at.parentNode) return;
    var el = document.createElement("div"), svg = document.createElementNS(NS, "svg");
    el.className = "ribbon-bridge"; el.setAttribute("aria-hidden", "true");
    el.appendChild(svg);
    at.parentNode.insertBefore(el, at.nextSibling);
    var W = el.clientWidth || window.innerWidth, H = el.offsetHeight || window.innerHeight * 0.62, paths = [];
    var pt = function (x, y) { return (x * W).toFixed(1) + " " + (y * H).toFixed(1); };
    var d = "M " + pt(-0.06, 0.08) + " C " + pt(0.26, 0.06) + ", " + pt(0.3, 0.94) + ", " + pt(0.6, 0.8) + " S " + pt(0.92, 0.28) + ", " + pt(1.06, 0.94);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    ["ribbon-body", "ribbon-shine"].forEach(function (cls) {
      var p = document.createElementNS(NS, "path");
      p.setAttribute("class", cls); p.setAttribute("d", d);
      svg.appendChild(p); paths.push(p);
    });
    var len = paths[0].getTotalLength ? paths[0].getTotalLength() : 1000;
    var draw = function (p) { paths.forEach(function (x) { x.style.strokeDasharray = len + " " + len; x.style.strokeDashoffset = (len * (1 - Math.min(1, Math.max(0, p)))).toFixed(1); }); };
    draw(0);
    ST.create({ trigger: el, start: "top 88%", end: "bottom 35%", onUpdate: function (self) { draw(self.progress); } });
  };
  RIBBONS.forEach(bridge);
  var targetOf = function (a) { var h = a.getAttribute("href") || ""; return h.charAt(0) === "#" && h.length > 1 ? document.getElementById(h.slice(1)) : null; };
  var docTop = function (t) { if (typeof t.offsetTop !== "number") return t.getBoundingClientRect().top + window.scrollY; var y = 0; for (var n = t; n; n = n.offsetParent) y += n.offsetTop; return y; };
  var landing = function (t) {
    if (t.reelAnchor) return t.reelAnchor();
    var cover = t.classList && t.classList.contains("is-under") ? t.nextElementSibling : null, st = cover && ST.getAll().filter(function (x) { return x.trigger === cover; })[0];
    var flow = cover && typeof cover.offsetTop === "number" ? Math.max(0, docTop(cover) - t.offsetHeight) : Infinity;
    if (st) return Math.min(st.start, flow);
    return docTop(t);
  };
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[href]") : null, t = a && targetOf(a);
    if (!t || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    lenis.scrollTo(landing(t), { duration: 1.8, easing: function (x) { return 1 - Math.pow(1 - x, 4); } });
    if (history.replaceState) history.replaceState(null, "", a.getAttribute("href"));
    t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true });
  });
  var navLinks = Array.prototype.filter.call(document.querySelectorAll("nav a[href]"), function (a) { return a.getAttribute("href") !== "#top" && targetOf(a); });
  navLinks.sort(function (x, y) { var p = targetOf(x).compareDocumentPosition ? targetOf(x).compareDocumentPosition(targetOf(y)) : 4; return p & 4 ? -1 : 1; });
  var current = function () {
    var vh = window.innerHeight, best = null;
    navLinks.forEach(function (a) { if (targetOf(a).getBoundingClientRect().top <= vh * 0.45) best = a.getAttribute("href"); });
    navLinks.forEach(function (a) { if (a.getAttribute("href") === best) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  };
  if (navLinks.length) { lenis.on("scroll", current); current(); }
  var navs = Array.prototype.slice.call(document.querySelectorAll("nav"));
  var tone = function () {
    if (!document.elementsFromPoint) return;
    var at = document.elementsFromPoint(window.innerWidth / 2, 6), root = document.documentElement.getAttribute("data-theme");
    navs.forEach(function (n) {
      if (getComputedStyle(n).position !== "fixed") return;
      var under = at.filter(function (x) { return !n.contains(x); })[0], host = under && under.closest ? under.closest("[data-theme]") : null;
      var theme = host && host !== document.documentElement ? host.getAttribute("data-theme") : null;
      if (theme && theme !== root) { if (n.getAttribute("data-theme") !== theme) n.setAttribute("data-theme", theme); }
      else if (n.hasAttribute("data-theme")) n.removeAttribute("data-theme");
    });
  };
  if (navs.length && window.MutationObserver) { lenis.on("scroll", tone); new MutationObserver(tone).observe(document.body, { attributes: true, attributeFilter: ["data-theme"], subtree: true }); tone(); }
  document.querySelectorAll("[data-expand]").forEach(function (el) { gsap.fromTo(el, { clipPath: "inset(10% 14% round 28px)" }, { clipPath: "inset(0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "center 55%", scrub: true } }); });
  document.querySelectorAll("[data-track]").forEach(function (el) { var row = el.querySelector("[data-track-row]"); if (!row) return; var far = function () { return Math.max(0, row.scrollWidth - el.clientWidth); }; var amp = parseFloat(el.getAttribute("data-track-wave")) || 0, kids = Array.prototype.slice.call(row.children); var wave = function () { if (!amp) return; var w = window.innerWidth; kids.forEach(function (k) { var b = k.getBoundingClientRect(), c = (b.left + b.width / 2) / w; k.style.translate = "0 " + (Math.sin(c * Math.PI * 2.2) * amp).toFixed(1) + "px"; k.style.setProperty("--d", Math.min(1, Math.abs(c - 0.5) * 2).toFixed(3)); }); }; gsap.to(row, { x: function () { return -far(); }, ease: "none", onUpdate: wave, scrollTrigger: { trigger: el, start: "top top", end: function () { return "+=" + Math.round(far() * 1.8); }, pin: true, scrub: 1, invalidateOnRefresh: true } }); wave(); });
  document.querySelectorAll("[data-turn]").forEach(function (el) {
    var stage = el.querySelector("[data-turn-stage]"), faces = stage ? Array.prototype.slice.call(stage.querySelectorAll("[data-turn-face]")) : [], n = faces.length, last = -1;
    if (n < 2) return;
    var fade = el.getAttribute("data-turn") === "fade", fall = el.getAttribute("data-turn") === "fall";
    el.classList.add("is-turning"); if (fade) el.classList.add("is-fading"); if (fall) el.classList.add("is-falling");
    var drops = fall ? faces.map(function (f) { var out = []; Array.prototype.forEach.call(f.children, function (c) { if (c.getAttribute("aria-hidden") === "true") return; if (c.tagName !== "IMG" && c.children.length > 2) Array.prototype.push.apply(out, c.children); else out.push(c); }); return out.slice(0, 10); }) : [];
    var edges = fall ? faces.map(function (f) { var e = document.createElement("span"); e.className = "fall-edge"; e.setAttribute("aria-hidden", "true"); f.appendChild(e); return e; }) : [];
    var topIn = function (d, f) { var y = 0; while (d && d !== f) { y += d.offsetTop; d = d.offsetParent; } return y; };
    var SH = 0, tops = [], measure = function () { SH = stage.clientHeight; tops = drops.map(function (list, i) { return list.map(function (d) { return topIn(d, faces[i]); }); }); };
    measure(); window.addEventListener("resize", measure); ST.addEventListener("refresh", measure);
    var waveAt = function (a, x) { return 0.62 * Math.exp(-Math.pow((x - 0.3 - a * 0.4) / 0.28, 2)) + 0.38 * (0.5 + 0.5 * Math.sin(Math.PI * 2 * (x * 1.3 + a))); };
    var pour = function (f, i, off) {
      var a = Math.min(1, Math.abs(off)), into = off > 0, vh = window.innerHeight / 100, y = into ? -off * SH : a * 30 * vh, edge = edges[i], T = 14;
      f.style.zIndex = String(i + 1);
      f.style.transform = "translate3d(0, " + y.toFixed(1) + "px, 0)";
      if (into && a > 0.01 && a < 0.99) {
        var amp = a * (1 - a) * 4 * 9 * vh, BH = 9 * vh + T + 2, face = ["0 0", "100% 0"], top = [], low = [], k, x, cut;
        for (k = 0; k <= 24; k++) { x = k / 24; cut = amp * (1 - waveAt(a, x)); top.push((x * 100).toFixed(2) + "% " + (BH - cut - T).toFixed(1) + "px"); low.unshift((x * 100).toFixed(2) + "% " + (BH - cut).toFixed(1) + "px"); }
        for (k = 24; k >= 0; k--) { x = k / 24; face.push((x * 100).toFixed(2) + "% calc(100% - " + (amp * (1 - waveAt(a, x))).toFixed(1) + "px)"); }
        f.style.clipPath = "polygon(" + face.join(", ") + ")"; edge.style.height = BH.toFixed(1) + "px"; edge.style.clipPath = "polygon(" + top.concat(low).join(", ") + ")"; edge.style.visibility = "visible";
      } else { f.style.clipPath = ""; edge.style.visibility = "hidden"; }
      var cs = drops[i].map(function (d, k) { return (into ? -1 : 0.6) * Math.pow(a, 1.2) * Math.min(k + 1, 4) * 3 * vh; }), lift = 0;
      if (into) cs.forEach(function (c, k) { lift = Math.max(lift, 7 * vh - (y + tops[i][k] + c)); });
      drops[i].forEach(function (d, k) { d.style.transform = a < 0.001 ? "" : "translate3d(0, " + (cs[k] + lift).toFixed(1) + "px, 0)"; });
    };
    var posOf = function (p) { var seg = Math.min(n - 1, p * (n - 1)), i = Math.min(n - 2, Math.floor(seg)); return i + smooth((seg - i - 0.22) / 0.56); };
    var paint = function (p) {
      var pos = posOf(p), d = stage.clientWidth / 2, cur = Math.round(pos);
      faces.forEach(function (f, i) { var off = i - pos, a = Math.min(1, Math.abs(off)); f.style.visibility = a < 1 ? "" : "hidden"; f.style.setProperty("--face", (1 - a).toFixed(3)); if (fade) { f.style.transform = "translateY(" + (off * 6).toFixed(2) + "vh) scale(" + (1 - a * 0.08).toFixed(4) + ")"; f.style.opacity = (1 - a).toFixed(3); f.style.filter = "blur(" + (a * 10).toFixed(1) + "px)"; return; } if (fall) { pour(f, i, off); return; } f.style.transform = "translateZ(" + (-d).toFixed(1) + "px) rotateY(" + (off * 90).toFixed(3) + "deg) translateZ(" + d.toFixed(1) + "px)"; });
      if (cur !== last) { last = cur; faces.forEach(function (f, i) { f.classList.toggle("is-current", i === cur); f.setAttribute("aria-hidden", i === cur ? "false" : "true"); }); }
      el.style.setProperty("--turn", p.toFixed(4));
      el.dispatchEvent(new CustomEvent("turn", { detail: { index: cur, progress: p, position: pos } }));
    };
    var st = ST.create({ trigger: el, start: "top top", end: function () { return "+=" + Math.round((n - 1) * window.innerHeight * 2.2); }, pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: function (self) { paint(self.progress); } });
    paint(st.progress || 0);
  });
  document.querySelectorAll("[data-reel]").forEach(function (el) {
    var rows = Array.prototype.slice.call(el.querySelectorAll("[data-reel-row]")), stage = el.querySelector("[data-reel-stage]") || el, wrap = rows[0] && rows[0].parentNode;
    if (!rows.length) return;
    el.classList.add("is-reel");
    var vh = window.innerHeight, S0 = 0.9, R = 24, PACE = 2.4, sum = function (a, b) { return a + b; };
    var far = function (r) { return Math.max(0, r.scrollWidth - window.innerWidth); };
    var spans = rows.map(function (r) { return Math.max(vh * 0.6, far(r) * PACE); });
    var zoomSpan = vh * 1.0, dropSpan = vh * 1.3, hold = vh * 0.5;
    var total = zoomSpan + hold + spans.reduce(sum, 0) + dropSpan * (rows.length - 1);
    var items = rows.reduce(function (all, r) { return all.concat(Array.prototype.slice.call(r.children)); }, []);
    gsap.set(stage, { transformOrigin: "50% 50%", scale: S0, clipPath: "inset(0px round " + R + "px)" });
    rows.forEach(function (r, i) { if (i % 2) gsap.set(r, { x: -far(r) }); });
    var prev = el.previousElementSibling;
    while (prev && !/^(SECTION|HEADER)$/.test(prev.tagName)) prev = prev.previousElementSibling;
    if (prev) prev.style.transformOrigin = "50% 100%";
    ST.create({ trigger: el, start: "top bottom", end: "top top", scrub: true, onUpdate: function (self) {
      var p = self.progress;
      if (!prev) return;
      prev.style.scale = (1 - 0.05 * p).toFixed(4);
      prev.style.opacity = (1 - 0.3 * p).toFixed(3);
    } });
    var tl;
    var paint = function () {
      var mid = window.innerWidth / 2, reach = window.innerWidth * 0.62;
      items.forEach(function (it) {
        var b = it.getBoundingClientRect(), s = Math.max(-1.4, Math.min(1.4, (b.left + b.width / 2 - mid) / reach));
        it.style.setProperty("--s", s.toFixed(3)); it.style.setProperty("--d", Math.abs(s).toFixed(3));
      });
      el.style.setProperty("--reel", tl.progress().toFixed(3));
    };
    tl = gsap.timeline({ defaults: { ease: "none" }, onUpdate: paint, scrollTrigger: { trigger: el, start: "top top", end: "+=" + total, pin: true, scrub: 1.8, invalidateOnRefresh: true } });
    tl.to(stage, { scale: 1, clipPath: "inset(0px round 0px)", duration: zoomSpan, ease: "power2.inOut" });
    rows.forEach(function (r, i) {
      if (i) tl.to(wrap, { y: -vh * i, duration: dropSpan, ease: "sine.inOut" });
      tl.to(r, { x: i % 2 ? 0 : -far(r), duration: spans[i], ease: "power1.inOut" });
      tl.to(r, { keyframes: [{ scale: 1.16, duration: spans[i] / 2 }, { scale: 1, duration: spans[i] / 2 }], ease: "sine.inOut" }, "<");
    });
    tl.to({}, { duration: hold });
    el.reelAnchor = function () { return tl.scrollTrigger.start + zoomSpan; };
    paint();
  });
  document.querySelectorAll("[data-zoom]").forEach(function (el) { var v = el.getAttribute("data-zoom").split(",").map(parseFloat); if (v.length < 2 || v.some(isNaN)) return; var tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }); tl.fromTo(el, { "--zoom": v[0] }, { "--zoom": v[1], ease: "none", duration: 1 }); for (var i = 2; i < v.length; i++) tl.to(el, { "--zoom": v[i], ease: "none", duration: 1 }); });
  document.querySelectorAll("[data-draw]").forEach(function (svg) { var paths = svg.querySelectorAll("[pathLength]"), cam = parseFloat(svg.getAttribute("data-draw-camera")) || 1, vb = svg.viewBox && svg.viewBox.baseVal; if (!paths.length) return; ST.create({ trigger: svg, start: "top 85%", end: "bottom 30%", scrub: true, onUpdate: function (self) { var n = paths.length, p = self.progress, k, tip = 0, q = 0, tipQ = 0; for (k = 0; k < n; k++) { q = Math.min(1, Math.max(0, p * n - k)); paths[k].style.strokeDasharray = "1"; paths[k].style.strokeDashoffset = String((1 - q).toFixed(4)); if (q > 0) { tip = k; tipQ = q; } } if (cam > 1 && vb && vb.width) { var path = paths[tip], pt = path.getPointAtLength(path.getTotalLength() * tipQ); svg.style.transformOrigin = (((pt.x - vb.x) / vb.width) * 100).toFixed(1) + "% " + (((pt.y - vb.y) / vb.height) * 100).toFixed(1) + "%"; svg.style.scale = String((1 + (cam - 1) * Math.sin(Math.PI * p)).toFixed(3)); } } }); });
  var feel = { heavy: 0.04, quick: 0.11 };
  document.querySelectorAll("[data-feel]").forEach(function (el) { var l = feel[el.getAttribute("data-feel")]; if (l) ST.create({ trigger: el, start: "top 55%", end: "bottom 45%", onToggle: function (self) { lenis.options.lerp = self.isActive ? l : 0.07; } }); });
  var flowEdge = function (p, h) {
    var a = h * 1.3 * Math.pow(1 - p, 1.5) * Math.min(1, p * 5), c = 0.34 + p * 0.3, ys = [], i, x, f;
    for (i = 0; i <= 24; i++) { x = i / 24; f = 0.64 * Math.exp(-Math.pow((x - c) / 0.3, 2)) + 0.36 * (0.5 + 0.5 * Math.sin(Math.PI * 2 * (x * 1.4 + p * 1.2))); ys.push(Math.max(0, h - a * f)); }
    return ys;
  };
  var flowItems = function (el) {
    var box = el, n = 0; while (box.children.length === 1 && n++ < 4) box = box.firstElementChild;
    return Array.prototype.filter.call(box.children, function (c) { var s = getComputedStyle(c); return !c.matches("canvas, script, style, [aria-hidden=true], .slide-edge, .leather-light, [data-turn-stage]") && s.position !== "fixed" && s.position !== "sticky" && c.offsetHeight > 0 && c.offsetHeight < window.innerHeight * 0.8; }).slice(0, 8);
  };
  var surfaceOf = function (node, to) {
    var all = node && !node.hasAttribute("data-surface") ? node.querySelectorAll("[data-surface]") : [], src = node && (node.hasAttribute("data-surface") ? node : all[all.length - 1]) || node, cs = src ? getComputedStyle(src) : null;
    if (!cs) { to.style.background = "var(--bg)"; return; }
    ["data-surface", "data-grain", "data-theme"].forEach(function (a) { if (src.hasAttribute(a)) to.setAttribute(a, src.getAttribute(a)); });
    ["--leather", "--bg"].forEach(function (v) { var x = cs.getPropertyValue(v).trim(); if (x) to.style.setProperty(v, x); });
    if (!src.hasAttribute("data-surface")) to.style.background = cs.backgroundColor === "rgba(0, 0, 0, 0)" ? "var(--bg)" : cs.backgroundColor;
  };
  var flowIn = function (el) {
    var host = el.parentElement && el.parentElement.classList.contains("pin-spacer") ? el.parentElement : el, prev = host.previousElementSibling;
    var backing = document.createElement("div"), rim = document.createElement("div"), V = window.innerHeight, A = V * 0.3;
    backing.className = "flow-backing"; rim.className = "flow-rim"; backing.setAttribute("aria-hidden", "true"); rim.setAttribute("aria-hidden", "true");
    surfaceOf(prev, backing); document.body.appendChild(backing); el.appendChild(rim);
    window.addEventListener("resize", function () { V = window.innerHeight; A = V * 0.3; });
    var shade = null; if (prev && getComputedStyle(prev).position !== "static") { shade = document.createElement("div"); shade.className = "slide-shade"; prev.appendChild(shade); }
    var pts = function (ys, off) { return ys.map(function (y, i) { return (i / 0.24).toFixed(2) + "% " + (V - (A - y) + off).toFixed(1) + "px"; }); };
    var paint = function (p) {
      var going = p > 0.001 && p < 0.999, e = 1 - Math.pow(1 - p, 2.2);
      backing.style.visibility = going ? "visible" : "hidden"; rim.style.visibility = going ? "visible" : "hidden";
      if (shade) shade.style.opacity = (p * 0.28).toFixed(3);
      if (!going) { el.style.transform = ""; el.style.clipPath = ""; return; }
      var ys = flowEdge(p, A), edge = pts(ys, 0).reverse();
      el.style.transform = "translate3d(0, " + (-(1 - e) * V - (1 - p) * V).toFixed(1) + "px, 0)";
      el.style.clipPath = "polygon(0 0, 100% 0, " + edge.join(", ") + ")";
      rim.style.clipPath = "polygon(" + pts(ys, -3).join(", ") + ", " + edge.join(", ") + ")";
    };
    ST.create({ trigger: host, start: "top bottom", end: "top top", onUpdate: function (self) { paint(self.progress); }, onRefresh: function (self) { paint(self.progress); }, onLeave: function () { paint(1); }, onLeaveBack: function () { paint(0); } });
    var pins = prev && (prev.classList.contains("pin-spacer") || prev.querySelector(".pin-spacer, [data-turn], [data-track], [data-reel], [data-pin], [data-portal], nav"));
    if (prev && !pins) gsap.fromTo(prev, { y: 0 }, { y: "9vh", ease: "none", immediateRender: false, scrollTrigger: { trigger: host, start: "top bottom", end: "top top", scrub: true } });
    flowItems(el).forEach(function (item, i) { gsap.fromTo(item, { y: -(5 + i * 3) + "vh" }, { y: 0, ease: "power2.out", immediateRender: false, scrollTrigger: { trigger: host, start: "top 60%", end: "top top", scrub: 1 + i * 0.3 } }); });
  };
  var layer = 2;
  document.querySelectorAll("[data-slide]").forEach(function (el) { var prev = el.previousElementSibling; if (prev && prev.hasAttribute("data-portal")) return; el.style.zIndex = layer++; var mode = el.getAttribute("data-slide"), tilt = mode === "tilt"; if (mode === "flow") { flowIn(el); return; } if (tilt) { var edge = document.createElement("div"); edge.className = "slide-edge"; edge.setAttribute("aria-hidden", "true"); el.appendChild(edge); } var pinsSelf = el.matches("[data-turn], [data-track], [data-reel], [data-pin]"); if (pinsSelf) gsap.fromTo(el, { "--tilt": 1 }, { "--tilt": 0, ease: "power3.out", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } }); else gsap.fromTo(el, tilt ? { y: "16vh", "--tilt": 1 } : { y: "12vh" }, { y: 0, "--tilt": 0, ease: tilt ? "power3.out" : "none", scrollTrigger: { trigger: el, start: "top bottom", end: tilt ? "top top" : "top 30%", scrub: tilt ? 1.2 : true } }); if (!prev || prev.hasAttribute("data-reel") || prev.querySelector("[data-scrub], [data-portal], [data-turn], [data-pin], [data-track], [data-reel]")) return; var chrome = Array.prototype.some.call(prev.querySelectorAll("*"), function (n) { return getComputedStyle(n).position === "fixed"; }); if (chrome) return; var stick = function () { prev.style.top = (window.innerHeight - prev.offsetHeight) + "px"; }; prev.classList.add("is-under"); prev.style.position = "sticky"; stick(); window.addEventListener("resize", stick); ST.create({ trigger: el, start: "top top", onEnter: function () { prev.style.visibility = "hidden"; }, onLeaveBack: function () { prev.style.visibility = ""; } }); var shade = document.createElement("div"); shade.className = "slide-shade"; prev.appendChild(shade); gsap.fromTo(shade, { opacity: 0 }, { opacity: 0.65, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } }); });
  document.querySelectorAll("[data-carry-to]").forEach(function (to) {
    var from = document.querySelector('[data-carry="' + to.getAttribute("data-carry-to") + '"]'), host = to.closest("section, header, footer") || to;
    if (!from) return;
    var grow = to.hasAttribute("data-carry-grow"), fcs = getComputedStyle(from), ghost, r0 = parseFloat(fcs.borderTopLeftRadius) || 0, b0 = parseFloat(fcs.borderTopWidth) || 0;
    if (grow) { ghost = document.createElement("div"); ghost.setAttribute("aria-hidden", "true"); ghost.className = "carry-ghost carry-grow"; ["data-surface", "data-grain", "data-theme"].forEach(function (k) { if (from.hasAttribute(k)) ghost.setAttribute(k, from.getAttribute(k)); }); ghost.style.setProperty("--leather", fcs.getPropertyValue("--leather").trim() || fcs.backgroundColor); if (!from.hasAttribute("data-surface")) ghost.style.background = fcs.backgroundColor; ghost.style.borderColor = fcs.borderTopColor; document.body.appendChild(ghost); }
    else { ghost = from.cloneNode(true); ghost.removeAttribute("data-carry"); ghost.setAttribute("aria-hidden", "true"); ghost.className += " carry-ghost";
    (from.closest("section, header, footer") || document.body).appendChild(ghost); }
    var place = function (p) {
      var a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2, mix = function (x, y) { return x + (y - x) * e; };
      var flying = p > 0.001 && p < 0.999;
      ghost.style.visibility = flying ? "visible" : "hidden"; from.style.visibility = p <= 0.001 ? "" : "hidden"; to.style.visibility = p >= (grow ? 0.55 : 0.999) ? "" : "hidden"; if (grow) ghost.style.opacity = p > 0.55 ? Math.max(0, 1 - (p - 0.55) / 0.3).toFixed(3) : "1";
      if (!flying) return;
      ghost.style.left = mix(a.left, b.left) + "px"; ghost.style.top = mix(a.top, b.top) + "px"; ghost.style.width = mix(a.width, b.width) + "px"; ghost.style.height = mix(a.height, b.height) + "px";
      if (grow) { ghost.style.borderRadius = mix(r0, 0).toFixed(1) + "px"; ghost.style.borderWidth = mix(b0, 0).toFixed(2) + "px"; return; }
      ghost.style.transform = "perspective(1200px) rotateY(" + (Math.sin(Math.PI * p) * -38).toFixed(2) + "deg) rotateZ(" + ((1 - e) * -6).toFixed(2) + "deg)";
    };
    ST.create({ trigger: host, start: "top bottom", end: "top 12%", scrub: 0.6, onUpdate: function (self) { place(self.progress); }, onRefresh: function (self) { place(self.progress); } });
  });
  if (ST.sort) ST.sort();
  if (ST.addEventListener && lenis.resize) ST.addEventListener("refresh", function () { lenis.resize(); });
  if (ST.refresh) ST.refresh();
  window.addEventListener("load", function () { if (ST.refresh) ST.refresh(); });
  if (window.ResizeObserver && ST.refresh) { var lastH = 0, settle = 0; new ResizeObserver(function () { var h = document.documentElement.scrollHeight; if (Math.abs(h - lastH) < 4) return; clearTimeout(settle); settle = setTimeout(function () { lastH = document.documentElement.scrollHeight; ST.refresh(); lastH = document.documentElement.scrollHeight; }, 250); }).observe(document.body); }
  var atEnd = function () { if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) { gsap.to(els, { yPercent: 0, y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.out", overwrite: "auto" }); window.removeEventListener("scroll", atEnd); } };
  window.addEventListener("scroll", atEnd, { passive: true });
  atEnd();
  return function () { window.removeEventListener("scroll", atEnd); gsap.ticker.remove(tick); ST.getAll().forEach(function (t) { t.kill(); }); lenis.destroy(); };
}
function initHover(opts) {
  var unchoose = initUi(), none = function () { unchoose(); }, glass = !!(opts && opts.glass);
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return none;
  var doc = document, NS = "http://www.w3.org/2000/svg";
  var add = function (el, cls) { if (cls) el.setAttribute("class", cls); el.setAttribute("aria-hidden", "true"); doc.body.appendChild(el); return el; };
  // Liquid glass: a drop of glass that follows the pointer on a spring,
  // stretching along its path and wobbling as it settles, with a smaller drop
  // that trails and merges back in. Each drop refracts the page through a lens
  // map (it magnifies the centre and bends hardest at the rim, like a bead of
  // glass), split per colour channel; CSS adds the gloss, rim and shadow. Over
  // something clickable it swells and blurs the background a little more.
  // Only when the brief asked for a glass cursor; otherwise the system cursor stays.
  var defs = add(doc.createElementNS(NS, "svg"));
  if (!glass) doc.body.removeChild(defs);
  defs.setAttribute("width", "0"); defs.setAttribute("height", "0"); defs.style.position = "absolute";
  defs.innerHTML = '<filter id="liquid-glass" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB"><feImage href="' + lensMap() + '" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map"/><feGaussianBlur in="SourceGraphic" stdDeviation="0.004" result="soft"/><feDisplacementMap in="soft" in2="map" scale="0.3" xChannelSelector="R" yChannelSelector="G" result="dr"/><feDisplacementMap in="soft" in2="map" scale="0.34" xChannelSelector="R" yChannelSelector="G" result="dg"/><feDisplacementMap in="soft" in2="map" scale="0.38" xChannelSelector="R" yChannelSelector="G" result="db"/><feColorMatrix in="dr" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/><feColorMatrix in="dg" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/><feColorMatrix in="db" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="b"/><feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen"/></filter>';
  function lensMap() {
    var n = 128, c = doc.createElement("canvas"); c.width = c.height = n;
    var g = c.getContext("2d"), img = g.createImageData && g.createImageData(n, n), d = img && img.data;
    if (!d) return "";
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      var dx = ((x + 0.5) / n) * 2 - 1, dy = ((y + 0.5) / n) * 2 - 1, r = Math.hypot(dx, dy), k = r < 1 ? Math.pow(r, 1.6) * (1 - Math.pow(r, 12)) : 0, i = (y * n + x) * 4;
      d[i] = 128 + dx * k * 127; d[i + 1] = 128 + dy * k * 127; d[i + 2] = 128; d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return c.toDataURL ? c.toDataURL() : "";
  }
  var maps = defs.querySelectorAll ? defs.querySelectorAll("feDisplacementMap") : [], blur = defs.querySelector ? defs.querySelector("feGaussianBlur") : null;
  var drop = glass ? add(doc.createElement("div"), "liquid-lens") : doc.createElement("div"), bead = glass ? add(doc.createElement("div"), "liquid-lens is-bead") : doc.createElement("div");
  if (!(window.CSS && CSS.supports && CSS.supports("backdrop-filter", "url(#liquid-glass)"))) { drop.classList.add("is-frost"); bead.classList.add("is-frost"); }

  // The glass lives on the landing screen only: the element marked
  // data-liquid, else the first section. Elsewhere the cursor is the system one.
  var zone = glass && doc.querySelector && (doc.querySelector("[data-liquid]") || doc.querySelector("main > header, main > section, header, section")), live = false;
  var mx = 0, my = 0, run = 0, size = 0, swell = 1, target = 1, cur = null, kind = "", busy = false;
  var a = { x: 0, y: 0, vx: 0, vy: 0 }, b = { x: 0, y: 0, vx: 0, vy: 0 };
  var spring = function (p, tx, ty, k, damp) { p.vx = (p.vx + (tx - p.x) * k) * damp; p.vy = (p.vy + (ty - p.y) * k) * damp; p.x += p.vx; p.y += p.vy; };
  // Stretch along the direction of travel and squash across it, like a moving drop.
  var place = function (el, p, k) {
    var v = Math.hypot(p.vx, p.vy), s = Math.min(0.55, v / 70), ang = Math.atan2(p.vy, p.vx);
    el.style.transform = "translate3d(" + p.x.toFixed(1) + "px," + p.y.toFixed(1) + "px,0) rotate(" + ang.toFixed(3) + "rad) scale(" + (k * (1 + s)).toFixed(3) + "," + (k * (1 - s * 0.45)).toFixed(3) + ")";
    el.style.visibility = k > 0.02 ? "visible" : "hidden";
    return v;
  };
  // Over clickable things the glass bends harder and disperses the page a little.
  var disperse = function (on) {
    if (on === busy) return;
    busy = on;
    for (var i = 0; i < maps.length; i++) maps[i].setAttribute("scale", String((on ? 0.42 : 0.3) + i * (on ? 0.06 : 0.04)));
    if (blur) blur.setAttribute("stdDeviation", on ? "0.014" : "0.004");
  };
  var tick = function () {
    size += ((live ? 1 : 0) - size) * 0.16;
    swell += (target - swell) * 0.14;
    spring(a, mx, my, 0.2, 0.68);
    spring(b, a.x, a.y, 0.09, 0.72);
    var va = place(drop, a, size * swell), gap = Math.hypot(b.x - a.x, b.y - a.y), vb = place(bead, b, size * Math.min(1, gap / 26) * 0.42);
    var settled = va + vb < 0.05 && Math.abs(target - swell) < 0.002 && Math.abs((live ? 1 : 0) - size) < 0.002;
    run = settled ? 0 : requestAnimationFrame(tick);
  };

  var leave = function () {
    if (!cur) return;
    cur.classList.remove("is-hover"); cur.style.removeProperty("--px"); cur.style.removeProperty("--py"); cur.style.removeProperty("translate");
    cur.dispatchEvent(new CustomEvent("hover", { detail: false }));
    cur = null; kind = "";
  };
  var enter = function (el) { cur = el; kind = el.getAttribute("data-hover"); el.classList.add("is-hover"); el.dispatchEvent(new CustomEvent("hover", { detail: true })); };
  var move = function (e) {
    mx = e.clientX; my = e.clientY;
    var el = e.target && e.target.closest ? e.target : null, t = el ? el.closest("[data-hover]") : null;
    var was = live;
    live = !!(zone && e.target && zone.contains(e.target));
    if (live && !was && size < 0.05) { a.x = b.x = mx; a.y = b.y = my; a.vx = a.vy = b.vx = b.vy = 0; }
    if (t !== cur) { leave(); if (t) enter(t); }
    var click = !!(el && el.closest("a, button, summary, input, label, [data-hover], [role=tab], [role=radio]"));
    target = kind === "trail" ? 1.45 : click ? 1.3 : 1;
    if (glass) { disperse(click); if (!run) run = requestAnimationFrame(tick); }
    if (!cur) return;
    var r = cur.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, px = (x / r.width) * 2 - 1, py = (y / r.height) * 2 - 1;
    cur.style.setProperty("--mx", x + "px"); cur.style.setProperty("--my", y + "px"); cur.style.setProperty("--px", px.toFixed(3)); cur.style.setProperty("--py", py.toFixed(3));
    if (kind === "magnet") cur.style.translate = (px * 10).toFixed(1) + "px " + (py * 8).toFixed(1) + "px";
  };
  var out = function (e) { if (!e.relatedTarget) { leave(); live = false; target = 1; if (glass && !run) run = requestAnimationFrame(tick); } };
  // Scrolling moves the page under a still pointer: leave the landing screen and the drop shrinks away.
  var scrolled = function () {
    if (!live || !zone || !doc.elementFromPoint) return;
    var under = doc.elementFromPoint(mx, my);
    if (!under || !zone.contains(under)) { live = false; if (!run) run = requestAnimationFrame(tick); }
  };
  doc.addEventListener("pointermove", move, { passive: true });
  doc.addEventListener("pointerout", out);
  window.addEventListener("scroll", scrolled, { passive: true });
  return function () {
    doc.removeEventListener("pointermove", move); doc.removeEventListener("pointerout", out); window.removeEventListener("scroll", scrolled);
    if (run) cancelAnimationFrame(run);
    leave();
    [defs, drop, bead].forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
    unchoose();
  };
}
// data-choose="name" data-for="selector": a group of options ([data-value])
// that writes data-<name> onto every element the selector matches and shows
// only the [data-when="name:value"] panels in its section. It is a real radio
// group: click, arrow keys, roving focus, aria-checked. Works for touch and keyboard.
function initUi() {
  var offs = [initAccordions(), initSliders(), initSplits(), initDisclosures(), initCounts(), initType(), initFloat()];
  Array.prototype.forEach.call(document.querySelectorAll ? document.querySelectorAll("[data-choose]") : [], function (g) {
    var name = g.getAttribute("data-choose"), sel = g.getAttribute("data-for"), scope = (g.closest && g.closest("section, header, main")) || document;
    var opts = Array.prototype.slice.call(g.querySelectorAll("[data-value]"));
    if (!opts.length) return;
    g.setAttribute("role", "radiogroup");
    var pick = function (o, focus) {
      var v = o.getAttribute("data-value");
      opts.forEach(function (x) { var on = x === o; x.setAttribute("role", "radio"); x.setAttribute("aria-checked", on ? "true" : "false"); x.tabIndex = on ? 0 : -1; x.classList.toggle("is-chosen", on); });
      if (sel) Array.prototype.forEach.call(document.querySelectorAll(sel), function (t) { if (t.getAttribute("data-" + name) !== v) t.setAttribute("data-" + name, v); });
      Array.prototype.forEach.call(scope.querySelectorAll('[data-when^="' + name + ':"]'), function (el) { el.hidden = el.getAttribute("data-when") !== name + ":" + v; });
      if (focus) o.focus();
      g.dispatchEvent(new CustomEvent("choose", { detail: { name: name, value: v } }));
    };
    var click = function (e) { var o = e.target.closest ? e.target.closest("[data-value]") : null; if (o && opts.indexOf(o) >= 0) pick(o, false); };
    var key = function (e) {
      var i = opts.indexOf(document.activeElement), step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (i < 0 || !step) return;
      e.preventDefault(); pick(opts[(i + step + opts.length) % opts.length], true);
    };
    g.addEventListener("click", click); g.addEventListener("keydown", key);
    pick(opts.filter(function (o) { return o.getAttribute("aria-checked") === "true"; })[0] || opts[0], false);
    offs.push(function () { g.removeEventListener("click", click); g.removeEventListener("keydown", key); });
  });
  return function () { offs.forEach(function (f) { f(); }); };
}
// details[data-accordion]: the answer opens and closes with an animated
// height instead of snapping. Give related items the same name attribute and
// the browser keeps one open at a time.
function initAccordions() {
  var offs = [];
  Array.prototype.forEach.call(document.querySelectorAll ? document.querySelectorAll("details[data-accordion]") : [], function (d) {
    var sum = d.querySelector("summary"), body = sum && sum.nextElementSibling, busy = null;
    if (!body || !body.animate) return;
    var click = function (e) {
      e.preventDefault();
      if (busy) busy.cancel();
      var opening = !d.open, h = body.scrollHeight;
      if (opening) { d.open = true; h = body.scrollHeight; }
      d.classList.toggle("is-open", opening);
      busy = body.animate({ height: opening ? ["0px", h + "px"] : [h + "px", "0px"], opacity: opening ? [0, 1] : [1, 0] }, { duration: 420, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
      busy.onfinish = function () { busy = null; if (!opening) d.open = false; };
    };
    sum.addEventListener("click", click);
    offs.push(function () { sum.removeEventListener("click", click); });
  });
  return function () { offs.forEach(function (f) { f(); }); };
}
// [data-slider]: a [data-slides] row that scrolls with snap points, drags with
// the pointer, answers [data-prev] / [data-next] buttons and arrow keys, fills
// a [data-progress] bar, and gives every slide --d, its distance from the
// centre (0 in the middle), so slides can scale or fade as they pass.
function initSliders() {
  var offs = [];
  Array.prototype.forEach.call(document.querySelectorAll ? document.querySelectorAll("[data-slider]") : [], function (root) {
    var row = root.querySelector("[data-slides]"), bar = root.querySelector("[data-progress]"), prev = root.querySelector("[data-prev]"), next = root.querySelector("[data-next]");
    if (!row) return;
    var slides = Array.prototype.slice.call(row.children), down = null, raf = 0;
    var step = function (dir) { var w = slides[0] ? slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap || 0) : row.clientWidth; row.scrollBy({ left: dir * w, behavior: "smooth" }); };
    var paint = function () {
      raf = 0;
      var max = row.scrollWidth - row.clientWidth, p = max > 0 ? row.scrollLeft / max : 0, mid = row.getBoundingClientRect().left + row.clientWidth / 2;
      if (bar) bar.style.setProperty("--p", p.toFixed(4));
      slides.forEach(function (s) { var b = s.getBoundingClientRect(); s.style.setProperty("--d", Math.min(1, Math.abs(b.left + b.width / 2 - mid) / row.clientWidth).toFixed(3)); });
      if (prev) prev.disabled = row.scrollLeft < 2;
      if (next) next.disabled = row.scrollLeft > max - 2;
    };
    var ask = function () { if (!raf) raf = requestAnimationFrame(paint); };
    var press = function (e) { if (e.pointerType !== "mouse") return; down = { x: e.clientX, left: row.scrollLeft }; row.classList.add("is-dragging"); };
    var drag = function (e) { if (down) row.scrollLeft = down.left - (e.clientX - down.x); };
    var lift = function () { if (!down) return; down = null; row.classList.remove("is-dragging"); };
    var key = function (e) { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } };
    var back = function () { step(-1); }, fwd = function () { step(1); };
    row.tabIndex = 0;
    row.addEventListener("scroll", ask, { passive: true }); row.addEventListener("pointerdown", press); window.addEventListener("pointermove", drag); window.addEventListener("pointerup", lift); row.addEventListener("keydown", key);
    if (prev) prev.addEventListener("click", back);
    if (next) next.addEventListener("click", fwd);
    paint();
    offs.push(function () { row.removeEventListener("scroll", ask); row.removeEventListener("pointerdown", press); window.removeEventListener("pointermove", drag); window.removeEventListener("pointerup", lift); row.removeEventListener("keydown", key); if (prev) prev.removeEventListener("click", back); if (next) next.removeEventListener("click", fwd); });
  });
  return function () { offs.forEach(function (f) { f(); }); };
}
// button[aria-controls][aria-expanded]: opens and closes its hidden panel, and
// closes it on Escape, on a click outside it and when a link inside it is chosen.
function initDisclosures() {
  var offs = [];
  Array.prototype.forEach.call(document.querySelectorAll ? document.querySelectorAll("button[aria-controls][aria-expanded]") : [], function (b) {
    var panel = document.getElementById(b.getAttribute("aria-controls"));
    if (!panel) return;
    var open = function () { return b.getAttribute("aria-expanded") === "true"; };
    var set = function (on) { b.setAttribute("aria-expanded", on ? "true" : "false"); panel.hidden = !on; };
    var toggle = function () { set(!open()); };
    var outside = function (e) { if (open() && !panel.contains(e.target) && !b.contains(e.target)) set(false); };
    var key = function (e) { if (e.key === "Escape" && open()) { set(false); b.focus(); } };
    var chosen = function (e) { if (e.target.closest && e.target.closest("a")) set(false); };
    b.addEventListener("click", toggle); document.addEventListener("click", outside); document.addEventListener("keydown", key); panel.addEventListener("click", chosen);
    offs.push(function () { b.removeEventListener("click", toggle); document.removeEventListener("click", outside); document.removeEventListener("keydown", key); panel.removeEventListener("click", chosen); });
  });
  return function () { offs.forEach(function (f) { f(); }); };
}
// [data-split]: a headline rises in word by word when it enters the screen.
// Words are wrapped in place, so accent spans and links keep working.
function initSplits() {
  var els = document.querySelectorAll ? document.querySelectorAll("[data-split]") : [];
  if (!els.length || !window.IntersectionObserver) return function () {};
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-split-in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -12% 0px" });
  Array.prototype.forEach.call(els, function (el) {
    var n = 0, walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            var o = document.createElement("span"), i = document.createElement("span");
            o.className = "split-w"; i.textContent = w; i.style.setProperty("--i", n++); o.appendChild(i); frag.appendChild(o);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1 && !c.hasAttribute("data-accent")) walk(c);
        else if (c.nodeType === 1) { c.classList.add("split-a"); c.style.setProperty("--i", n++); }
      });
    };
    walk(el); io.observe(el);
  });
  return function () { io.disconnect(); };
}
// <data value="146" data-count>: the figure counts up from zero once, when it
// comes into view, keeping its width (tabular figures) and its separators.
function initCounts() {
  var els = document.querySelectorAll ? document.querySelectorAll("[data-count]") : [];
  if (!els.length || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return function () {};
  var fmt = function (el, v) { var end = el.getAttribute("data-final"), dec = (end.split(".")[1] || "").replace(/\D.*$/, "").length, sep = /\d,\d{3}/.test(end); var t = v.toFixed(dec); if (sep) t = t.replace(/\B(?=(\d{3})+(?!\d))/g, ","); return end.replace(/[\d.,]+/, t); };
  var run = function (el) { var to = parseFloat(el.getAttribute("value") || el.getAttribute("data-final").replace(/[^\d.]/g, "")) || 0, t0 = performance.now(), dur = Math.min(2600, 900 + Math.log10(to + 1) * 520); var step = function (now) { var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = fmt(el, to * e); if (k < 1) requestAnimationFrame(step); else el.textContent = el.getAttribute("data-final"); }; requestAnimationFrame(step); };
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }); }, { rootMargin: "0px 0px -15% 0px" });
  Array.prototype.forEach.call(els, function (el) { el.setAttribute("data-final", el.textContent.trim()); el.style.fontVariantNumeric = "tabular-nums"; if (/\d/.test(el.textContent)) { el.textContent = fmt(el, 0); io.observe(el); } });
  return function () { io.disconnect(); };
}
// [data-type]: a prominent line types itself in letter by letter as dotted
// type (a halftone of its own colour), then a diagonal sweep fills it solid.
// data-type="scroll" plays it on the scrub progress of its [data-scrub]
// ancestor instead of on entry. Reduced motion shows the solid line.
function typeSplit(el) {
  var chars = [], walk = function (node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (c) {
      if (c.nodeType === 3) {
        var frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
          var word = document.createElement("span"); word.className = "type-w";
          w.split("").forEach(function (ch) { var s = document.createElement("span"); s.className = "type-c"; s.textContent = ch; word.appendChild(s); chars.push(s); });
          frag.appendChild(word);
        });
        node.replaceChild(frag, c);
      } else if (c.nodeType === 1 && c.hasAttribute("data-accent")) { c.classList.add("type-c"); chars.push(c); }
      else if (c.nodeType === 1) walk(c);
    });
  };
  walk(el);
  var box = el.getBoundingClientRect();
  chars.forEach(function (c) { var b = c.getBoundingClientRect(); c._d = 0.55 * (((b.left - box.left) / Math.max(1, box.width)) * 0.8 + ((b.top - box.top) / Math.max(1, box.height)) * 0.2); });
  return chars;
}
function typeAt(el, chars, p) {
  var n = chars.length, typed = Math.min(1, p / 0.42) * n, fill = (p - 0.55) / 0.42 * 1.55;
  var last = Math.ceil(typed) - 1;
  chars.forEach(function (c, i) { c.classList.toggle("is-typed", i < typed); c.classList.toggle("is-caret", i === last); c.classList.toggle("is-filled", fill - c._d > 0); });
  el.classList.toggle("is-typing", p > 0 && p < 0.42);
}
function initType() {
  var els = document.querySelectorAll ? document.querySelectorAll("[data-type]") : [];
  if (!els.length || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return function () {};
  var offs = [];
  Array.prototype.forEach.call(els, function (el) {
    var chars = typeSplit(el);
    el.classList.add("is-type");
    if (el.getAttribute("data-type") === "scroll") {
      var host = el.closest("[data-scrub]"), range = (el.getAttribute("data-type-range") || "0,1").split(",").map(parseFloat);
      if (!host) return;
      var on = function (e) { typeAt(el, chars, Math.min(1, Math.max(0, (e.detail - range[0]) / (range[1] - range[0])))); };
      host.addEventListener("scrub", on); typeAt(el, chars, 0);
      offs.push(function () { host.removeEventListener("scrub", on); });
      return;
    }
    typeAt(el, chars, 0);
    var intro = document.querySelector(".s-intro:not(.is-out)");
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      var t0 = performance.now(), dur = Math.min(3200, 900 + chars.length * 70);
      var step = function (now) { var p = Math.min(1, (now - t0) / dur); typeAt(el, chars, p); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.3 });
    if (intro) document.addEventListener("intro:done", function () { io.observe(el); }, { once: true }); else io.observe(el);
    offs.push(function () { io.disconnect(); });
  });
  return function () { offs.forEach(function (f) { f(); }); };
}
// [data-float]: a photographed object (a cutout image inside) floats and
// answers the hand: it leans toward the cursor, turns left and right with a
// two-finger horizontal swipe or a drag, and springs back to rest. The page
// sets --ry, --rx and --sheen; CSS turns them into the lean and a light sweep
// confined to the object's own silhouette.
function initFloat() {
  var els = document.querySelectorAll ? document.querySelectorAll("[data-float]") : [];
  if (!els.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return function () {};
  var offs = [];
  Array.prototype.forEach.call(els, function (el) {
    var img = el.querySelector("img"), s = { ry: 0, rx: 0, ty: 0, tx: 0, spin: 0, idle: 0, raf: 0, last: 0 }, lim = parseFloat(el.getAttribute("data-float")) || 40;
    if (img) { var setMask = function () { el.style.setProperty("--float-mask", "url(\"" + (img.currentSrc || img.src) + "\")"); }; if (img.complete) setMask(); else img.addEventListener("load", setMask, { once: true }); }
    var tick = function (now) {
      var dt = Math.min(0.05, (now - (s.last || now)) / 1000 || 0.016); s.last = now; s.idle += dt;
      if (s.idle > 1.4) s.spin += (0 - s.spin) * Math.min(1, dt * 2.2);
      s.ry += (s.ty + s.spin - s.ry) * Math.min(1, dt * 7); s.rx += (s.tx - s.rx) * Math.min(1, dt * 7);
      el.style.setProperty("--ry", s.ry.toFixed(2) + "deg"); el.style.setProperty("--rx", s.rx.toFixed(2) + "deg"); el.style.setProperty("--sheen", (50 + s.ry * 1.6).toFixed(1) + "%");
      var moving = Math.abs(s.ty + s.spin - s.ry) + Math.abs(s.tx - s.rx) + Math.abs(s.spin) > 0.05;
      s.raf = moving ? requestAnimationFrame(tick) : 0; if (!moving) s.last = 0;
    };
    var wake = function () { s.idle = 0; if (!s.raf) s.raf = requestAnimationFrame(tick); };
    var move = function (e) { var b = el.getBoundingClientRect(); s.ty = ((e.clientX - b.left) / b.width - 0.5) * 22; s.tx = -((e.clientY - b.top) / b.height - 0.5) * 14; wake(); };
    var leave = function () { s.ty = 0; s.tx = 0; wake(); };
    var wheel = function (e) { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); s.spin = Math.max(-lim, Math.min(lim, s.spin - e.deltaX * 0.35)); wake(); };
    var down = null, drag = function (e) { if (down === null) return; s.spin = Math.max(-lim, Math.min(lim, s.spin + (e.clientX - down) * 0.4)); down = e.clientX; wake(); };
    var press = function (e) { down = e.clientX; }, lift = function () { down = null; };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave); el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("pointerdown", press); addEventListener("pointermove", drag); addEventListener("pointerup", lift);
    offs.push(function () { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); el.removeEventListener("wheel", wheel); el.removeEventListener("pointerdown", press); removeEventListener("pointermove", drag); removeEventListener("pointerup", lift); });
  });
  return function () { offs.forEach(function (f) { f(); }); };
}

initMotion({ gsap: window.gsap, ScrollTrigger: window.ScrollTrigger, Lenis: window.Lenis });
initHover({ glass: false });
</script>
<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/", "druve/scene-kit": "data:text/javascript,%2F%2F%20Druve%20scene%20kit%3A%20the%20parts%20of%20a%20photographed-looking%2C%20scroll-driven%203D%0A%2F%2F%20scene%20that%20never%20change%20between%20products%2C%20so%20section%20code%20only%20describes%0A%2F%2F%20the%20object.%20Plain%20three.js%3B%20works%20in%20any%20stack.%0Aimport%20*%20as%20THREE%20from%20%22three%22%3B%0Aimport%20%7B%20RoundedBoxGeometry%20%7D%20from%20%22three%2Faddons%2Fgeometries%2FRoundedBoxGeometry.js%22%3B%0Aimport%20%7B%20EffectComposer%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FEffectComposer.js%22%3B%0Aimport%20%7B%20RenderPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FRenderPass.js%22%3B%0Aimport%20%7B%20UnrealBloomPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FUnrealBloomPass.js%22%3B%0Aimport%20%7B%20ShaderPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FShaderPass.js%22%3B%0Aimport%20%7B%20OutputPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FOutputPass.js%22%3B%0Aimport%20%7B%20HDRLoader%20%7D%20from%20%22three%2Faddons%2Floaders%2FHDRLoader.js%22%3B%0Aimport%20%7B%20GTAOPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FGTAOPass.js%22%3B%0Aimport%20%7B%20SMAAPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FSMAAPass.js%22%3B%0Aimport%20%7B%20GLTFLoader%20%7D%20from%20%22three%2Faddons%2Floaders%2FGLTFLoader.js%22%3B%0A%0Aexport%20%7B%20THREE%20%7D%3B%0A%0Aexport%20const%20ease%20%3D%20%7B%0A%20%20clamp%3A%20(x%2C%20a%20%3D%200%2C%20b%20%3D%201)%20%3D%3E%20Math.min(b%2C%20Math.max(a%2C%20x))%2C%0A%20%20mix%3A%20(a%2C%20b%2C%20t)%20%3D%3E%20a%20%2B%20(b%20-%20a)%20*%20t%2C%0A%20%20smooth%3A%20(a%2C%20b%2C%20x)%20%3D%3E%20%7B%20const%20t%20%3D%20Math.min(1%2C%20Math.max(0%2C%20(x%20-%20a)%20%2F%20(b%20-%20a)))%3B%20return%20t%20*%20t%20*%20(3%20-%202%20*%20t)%3B%20%7D%2C%0A%20%20out3%3A%20(t)%20%3D%3E%201%20-%20(1%20-%20t)%20**%203%2C%0A%7D%3B%0A%0A%2F%2F%20Renderer%2C%20camera%20and%20render-on-demand.%20null%20when%20motion%20is%20reduced%20or%0A%2F%2F%20WebGL%20is%20missing%2C%20so%20the%20caller%20keeps%20its%20static%20fallback.%0Aexport%20function%20stage(canvas%2C%20%7B%20fov%20%3D%2024%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(matchMedia(%22(prefers-reduced-motion%3A%20reduce)%22).matches)%20return%20null%3B%0A%20%20let%20renderer%3B%0A%20%20try%20%7B%20renderer%20%3D%20new%20THREE.WebGLRenderer(%7B%20canvas%2C%20antialias%3A%20true%2C%20alpha%3A%20true%20%7D)%3B%20%7D%20catch%20(err)%20%7B%20return%20null%3B%20%7D%0A%20%20renderer.setPixelRatio(Math.min(devicePixelRatio%2C%202))%3B%0A%20%20renderer.toneMapping%20%3D%20THREE.ACESFilmicToneMapping%3B%0A%20%20const%20st%20%3D%20%7B%20canvas%2C%20renderer%2C%20scene%3A%20new%20THREE.Scene()%2C%20camera%3A%20new%20THREE.PerspectiveCamera(fov%2C%201%2C%200.1%2C%20200)%2C%20width%3A%201%2C%20height%3A%201%2C%20wide%3A%20false%2C%20visible%3A%20true%2C%20draw()%20%7B%7D%2C%20after()%20%7B%7D%20%7D%3B%0A%20%20let%20queued%20%3D%20false%3B%0A%20%20st.frame%20%3D%20()%20%3D%3E%20%7B%20st.draw()%3B%20st.camera.updateMatrixWorld()%3B%20if%20(st.render)%20st.render()%3B%20else%20renderer.render(st.scene%2C%20st.camera)%3B%20st.after()%3B%20%7D%3B%0A%20%20st.request%20%3D%20()%20%3D%3E%20%7B%20if%20(queued%20%7C%7C%20!st.visible)%20return%3B%20queued%20%3D%20true%3B%20requestAnimationFrame(()%20%3D%3E%20%7B%20queued%20%3D%20false%3B%20st.frame()%3B%20%7D)%3B%20%7D%3B%0A%20%20const%20size%20%3D%20()%20%3D%3E%20%7B%0A%20%20%20%20st.width%20%3D%20canvas.clientWidth%20%7C%7C%201%3B%20st.height%20%3D%20canvas.clientHeight%20%7C%7C%201%3B%0A%20%20%20%20renderer.setSize(st.width%2C%20st.height%2C%20false)%3B%0A%20%20%20%20if%20(st.resize)%20st.resize(st.width%2C%20st.height)%3B%0A%20%20%20%20st.camera.aspect%20%3D%20st.width%20%2F%20st.height%3B%20st.camera.updateProjectionMatrix()%3B%0A%20%20%20%20st.wide%20%3D%20st.width%20%3E%3D%20768%3B%20st.request()%3B%0A%20%20%7D%3B%0A%20%20new%20ResizeObserver(size).observe(canvas)%3B%0A%20%20new%20IntersectionObserver((%5Be%5D)%20%3D%3E%20%7B%20st.visible%20%3D%20e.isIntersecting%3B%20st.request()%3B%20%7D%2C%20%7B%20rootMargin%3A%20%2260%25%200px%22%20%7D).observe(canvas)%3B%0A%20%20size()%3B%0A%20%20return%20st%3B%0A%7D%0A%0A%2F%2F%20A%20dark%20room%20of%20emissive%20softboxes%20baked%20into%20the%20environment%2C%20plus%20a%20key%0A%2F%2F%20light.%20Includes%20a%20front%20card%20and%20a%20back%20wall%2C%20so%20faces%20turned%20toward%20or%0A%2F%2F%20away%20from%20the%20camera%20still%20catch%20light.%20relight()%20turns%20it%20between%20shots.%0Aconst%20SOFTBOXES%20%3D%20%5B%5B12%2C%202.4%2C%200%2C%209%2C%201%2C%203.4%5D%2C%20%5B2.4%2C%2010%2C%20-8%2C%201%2C%204%2C%205.5%5D%2C%20%5B0.7%2C%2010%2C%208%2C%200%2C%20-3%2C%208%5D%2C%20%5B7%2C%201%2C%202%2C%20-7%2C%205%2C%200.7%5D%2C%20%5B2.5%2C%202.5%2C%206%2C%205%2C%206%2C%201.8%5D%2C%20%5B9%2C%204%2C%200%2C%202%2C%2011%2C%201.1%5D%2C%20%5B14%2C%208%2C%200%2C%200%2C%20-10%2C%200.8%5D%2C%20%5B4%2C%2010%2C%20-9%2C%200%2C%20-5%2C%202.2%5D%5D%3B%0A%2F%2F%20hdri%3A%20a%20supplied%20studio%20.hdr%20file.%20Until%20it%20loads%20the%20softbox%20room%20lights%20the%0A%2F%2F%20scene%3B%20then%20the%20real%20studio's%20reflections%20take%20over%20(metal%2C%20glass%20and%0A%2F%2F%20lacquer%20read%20as%20photographed).%0Aexport%20function%20studio(st%2C%20%7B%20boxes%20%3D%20SOFTBOXES%2C%20key%20%3D%201.3%2C%20hdri%20%3D%20null%2C%20intensity%20%3D%201%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20room%20%3D%20new%20THREE.Scene()%3B%0A%20%20room.background%20%3D%20new%20THREE.Color(0x030405)%3B%0A%20%20for%20(const%20%5Bw%2C%20h%2C%20x%2C%20y%2C%20z%2C%20k%5D%20of%20boxes)%20%7B%0A%20%20%20%20const%20m%20%3D%20new%20THREE.Mesh(new%20THREE.PlaneGeometry(w%2C%20h)%2C%20new%20THREE.MeshBasicMaterial(%7B%20color%3A%20new%20THREE.Color(k%2C%20k%2C%20k%20*%201.05)%2C%20side%3A%20THREE.DoubleSide%2C%20toneMapped%3A%20false%20%7D))%3B%0A%20%20%20%20m.position.set(x%2C%20y%2C%20z)%3B%20m.lookAt(0%2C%200%2C%200)%3B%20room.add(m)%3B%0A%20%20%7D%0A%20%20const%20pm%20%3D%20new%20THREE.PMREMGenerator(st.renderer)%3B%0A%20%20st.scene.environment%20%3D%20pm.fromScene(room%2C%200.015).texture%3B%0A%20%20if%20(hdri)%20new%20HDRLoader().load(hdri%2C%20(tex)%20%3D%3E%20%7B%20tex.mapping%20%3D%20THREE.EquirectangularReflectionMapping%3B%20st.scene.environment%20%3D%20pm.fromEquirectangular(tex).texture%3B%20st.scene.environmentIntensity%20%3D%20intensity%3B%20tex.dispose()%3B%20pm.dispose()%3B%20st.request()%3B%20%7D)%3B%0A%20%20else%20pm.dispose()%3B%0A%20%20const%20light%20%3D%20new%20THREE.DirectionalLight(0xffffff%2C%20key)%3B%0A%20%20st.scene.add(light)%3B%0A%20%20const%20relight%20%3D%20(angle%20%3D%200%2C%20exposure%20%3D%201)%20%3D%3E%20%7B%0A%20%20%20%20st.scene.environmentRotation.y%20%3D%20angle%3B%0A%20%20%20%20light.position.set(Math.sin(angle)%20*%206%2C%204%20%2B%20Math.cos(angle%20*%201.3)%20*%202%2C%20Math.cos(angle)%20*%206)%3B%0A%20%20%20%20st.renderer.toneMappingExposure%20%3D%20exposure%3B%0A%20%20%7D%3B%0A%20%20relight()%3B%0A%20%20return%20%7B%20light%2C%20relight%20%7D%3B%0A%7D%0A%0A%2F%2F%20Canvas%20textures%20for%20surface%20detail.%20Shared%20ones%20are%20made%20once.%0Afunction%20canvasTexture(n%2C%20paint%2C%20%7B%20srgb%20%3D%20false%2C%20repeat%20%3D%201%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20c%20%3D%20document.createElement(%22canvas%22)%3B%0A%20%20c.width%20%3D%20c.height%20%3D%20n%3B%0A%20%20paint(c.getContext(%222d%22)%2C%20n)%3B%0A%20%20const%20t%20%3D%20new%20THREE.CanvasTexture(c)%3B%0A%20%20if%20(srgb)%20t.colorSpace%20%3D%20THREE.SRGBColorSpace%3B%0A%20%20t.anisotropy%20%3D%208%3B%20t.wrapS%20%3D%20t.wrapT%20%3D%20THREE.RepeatWrapping%3B%20t.repeat.set(repeat%2C%20repeat)%3B%0A%20%20return%20t%3B%0A%7D%0Aconst%20once%20%3D%20(make)%20%3D%3E%20%7B%20let%20t%3B%20return%20()%20%3D%3E%20t%20%7C%7C%20(t%20%3D%20make())%3B%20%7D%3B%0A%2F%2F%20Pebbled%20hide%20for%20a%20bump%20and%20roughness%20map%3A%20thousands%20of%20small%20domes%2C%20lit%0A%2F%2F%20from%20the%20top%20left%2C%20crossed%20by%20a%20few%20long%20soft%20creases.%0Afunction%20paintLeather(g%2C%20n)%20%7B%0A%20%20g.fillStyle%20%3D%20%22%235c5c5c%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%0A%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%2016000%3B%20i%2B%2B)%20%7B%0A%20%20%20%20const%20x%20%3D%20Math.random()%20*%20n%2C%20y%20%3D%20Math.random()%20*%20n%2C%20r%20%3D%202.5%20%2B%20Math.random()%20*%205%2C%20v%20%3D%20(125%20%2B%20Math.random()%20*%2070)%20%7C%200%3B%0A%20%20%20%20const%20d%20%3D%20g.createRadialGradient(x%20-%20r%20*%200.35%2C%20y%20-%20r%20*%200.35%2C%200%2C%20x%2C%20y%2C%20r)%3B%0A%20%20%20%20d.addColorStop(0%2C%20%22rgb(%22%20%2B%20v%20%2B%20%22%2C%22%20%2B%20v%20%2B%20%22%2C%22%20%2B%20v%20%2B%20%22)%22)%3B%20d.addColorStop(1%2C%20%22rgba(92%2C92%2C92%2C0)%22)%3B%0A%20%20%20%20g.fillStyle%20%3D%20d%3B%20g.beginPath()%3B%20g.arc(x%2C%20y%2C%20r%2C%200%2C%207)%3B%20g.fill()%3B%0A%20%20%7D%0A%20%20g.strokeStyle%20%3D%20%22rgba(38%2C38%2C38%2C0.32)%22%3B%20g.lineCap%20%3D%20%22round%22%3B%0A%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%2070%3B%20i%2B%2B)%20%7B%0A%20%20%20%20let%20x%20%3D%20Math.random()%20*%20n%2C%20y%20%3D%20Math.random()%20*%20n%3B%0A%20%20%20%20g.lineWidth%20%3D%200.8%20%2B%20Math.random()%20*%201.6%3B%20g.beginPath()%3B%20g.moveTo(x%2C%20y)%3B%0A%20%20%20%20for%20(let%20k%20%3D%200%3B%20k%20%3C%209%3B%20k%2B%2B)%20%7B%20x%20%2B%3D%20(Math.random()%20-%200.5)%20*%2070%3B%20y%20%2B%3D%20(Math.random()%20-%200.35)%20*%2044%3B%20g.lineTo(x%2C%20y)%3B%20%7D%0A%20%20%20%20g.stroke()%3B%0A%20%20%7D%0A%7D%0A%2F%2F%20Lacquered%20wood%3A%20long%20wavering%20grain%20lines%20over%20a%20warm%20brown.%0Afunction%20paintWood(g%2C%20n)%20%7B%0A%20%20const%20l%20%3D%20g.createLinearGradient(0%2C%200%2C%200%2C%20n)%3B%0A%20%20%5B%5B%22%235e3420%22%2C%200%5D%2C%20%5B%22%236d3e25%22%2C%200.3%5D%2C%20%5B%22%23553019%22%2C%200.55%5D%2C%20%5B%22%236a3b22%22%2C%200.8%5D%2C%20%5B%22%235b331d%22%2C%201%5D%5D.forEach((%5Bc%2C%20t%5D)%20%3D%3E%20l.addColorStop(t%2C%20c))%3B%0A%20%20g.fillStyle%20%3D%20l%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%0A%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20520%3B%20i%2B%2B)%20%7B%0A%20%20%20%20const%20y0%20%3D%20(i%20%2F%20520)%20*%20n%20%2B%20Math.random()%20*%203%2C%20a%20%3D%201.5%20%2B%20Math.random()%20*%205%2C%20f%20%3D%200.0015%20%2B%20Math.random()%20*%200.003%2C%20dark%20%3D%20Math.random()%20%3C%200.6%3B%0A%20%20%20%20g.strokeStyle%20%3D%20dark%20%3F%20%22rgba(32%2C14%2C5%2C%22%20%2B%20(0.05%20%2B%20Math.random()%20*%200.12)%20%2B%20%22)%22%20%3A%20%22rgba(214%2C150%2C96%2C%22%20%2B%20(0.03%20%2B%20Math.random()%20*%200.07)%20%2B%20%22)%22%3B%0A%20%20%20%20g.lineWidth%20%3D%200.4%20%2B%20Math.random()%20*%201.4%3B%20g.beginPath()%3B%0A%20%20%20%20for%20(let%20x%20%3D%200%3B%20x%20%3C%3D%20n%3B%20x%20%2B%3D%206)%20%7B%20const%20y%20%3D%20y0%20%2B%20Math.sin(x%20*%20f%20%2B%20i%20*%200.37)%20*%20a%20%2B%20Math.sin(x%20*%200.02%20%2B%20i)%20*%200.6%3B%20if%20(x)%20g.lineTo(x%2C%20y)%3B%20else%20g.moveTo(x%2C%20y)%3B%20%7D%0A%20%20%20%20g.stroke()%3B%0A%20%20%7D%0A%20%20for%20(let%20k%20%3D%200%3B%20k%20%3C%206%3B%20k%2B%2B)%20%7B%20const%20x%20%3D%20Math.random()%20*%20n%2C%20y%20%3D%20Math.random()%20*%20n%2C%20r%20%3D%206%20%2B%20Math.random()%20*%2010%2C%20d%20%3D%20g.createRadialGradient(x%2C%20y%2C%200%2C%20x%2C%20y%2C%20r%20*%203)%3B%20d.addColorStop(0%2C%20%22rgba(30%2C12%2C4%2C0.35)%22)%3B%20d.addColorStop(1%2C%20%22rgba(30%2C12%2C4%2C0)%22)%3B%20g.fillStyle%20%3D%20d%3B%20g.beginPath()%3B%20g.ellipse(x%2C%20y%2C%20r%20*%203%2C%20r%2C%200%2C%200%2C%207)%3B%20g.fill()%3B%20%7D%0A%7D%0Aconst%20rainbowStrip%20%3D%20once(()%20%3D%3E%20canvasTexture(1024%2C%20(g%2C%20n)%20%3D%3E%20%7B%20const%20l%20%3D%20g.createLinearGradient(0%2C%200%2C%20n%2C%200)%2C%20hues%20%3D%20%5B205%2C%20265%2C%20320%2C%2018%2C%2048%2C%20150%2C%20205%5D%3B%20hues.forEach((h%2C%20i)%20%3D%3E%20l.addColorStop(i%20%2F%20(hues.length%20-%201)%2C%20%22hsl(%22%20%2B%20h%20%2B%20%22%2C96%25%2C60%25)%22))%3B%20g.fillStyle%20%3D%20l%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20%7D%2C%20%7B%20srgb%3A%20true%20%7D))%3B%0Aexport%20const%20texture%20%3D%20%7B%0A%20%20brushed%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%238c8c8c%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20for%20(let%20i%20%3D%200%3B%20i%20%3C%203000%3B%20i%2B%2B)%20%7B%20const%20v%20%3D%20(95%20%2B%20Math.random()%20*%20100)%20%7C%200%3B%20g.fillStyle%20%3D%20%22rgba(%22%20%2B%20v%20%2B%20%22%2C%22%20%2B%20v%20%2B%20%22%2C%22%20%2B%20v%20%2B%20%22%2C0.4)%22%3B%20g.fillRect(Math.random()%20*%20n%2C%20Math.random()%20*%20n%2C%2040%20%2B%20Math.random()%20*%20260%2C%201)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%201.6%20%7D))%2C%0A%20%20perlage%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%23777%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%20%2B%2030%3B%20y%20%2B%3D%2026)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%20%2B%2030%3B%20x%20%2B%3D%2026)%20%7B%20const%20r%20%3D%20g.createRadialGradient(x%20-%205%2C%20y%20-%205%2C%200%2C%20x%2C%20y%2C%2019)%3B%20r.addColorStop(0%2C%20%22%23d0d0d0%22)%3B%20r.addColorStop(0.6%2C%20%22%236a6a6a%22)%3B%20r.addColorStop(1%2C%20%22%239a9a9a%22)%3B%20g.fillStyle%20%3D%20r%3B%20g.beginPath()%3B%20g.arc(x%2C%20y%2C%2019%2C%200%2C%207)%3B%20g.fill()%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%203%20%7D))%2C%0A%20%20stripes%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%2040)%20%7B%20const%20l%20%3D%20g.createLinearGradient(x%2C%200%2C%20x%20%2B%2040%2C%200)%3B%20l.addColorStop(0%2C%20%22%23555%22)%3B%20l.addColorStop(0.5%2C%20%22%23d5d5d5%22)%3B%20l.addColorStop(1%2C%20%22%23555%22)%3B%20g.fillStyle%20%3D%20l%3B%20g.fillRect(x%2C%200%2C%2040%2C%20n)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%202%20%7D))%2C%0A%20%20knurl%3A%20once(()%20%3D%3E%20canvasTexture(256%2C%20(g%2C%20n)%20%3D%3E%20%7B%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%208)%20%7B%20g.fillStyle%20%3D%20x%20%25%2016%20%3F%20%22%23444%22%20%3A%20%22%23ddd%22%3B%20g.fillRect(x%2C%200%2C%208%2C%20n)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%204%20%7D))%2C%0A%20%20%2F%2F%20A%20raised%20grid%3A%20returns%20%7B%20map%2C%20bump%20%7D%20for%20a%20dial%2C%20keycap%20or%20panel%20face.%0A%20%20grid(%7B%20cell%20%3D%2022%2C%20colors%20%3D%20%5B%22%234a72d8%22%2C%20%22%2324469f%22%2C%20%22%2308133a%22%5D%2C%20size%20%3D%201024%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20%20%20const%20map%20%3D%20canvasTexture(size%2C%20(g%2C%20n)%20%3D%3E%20%7B%0A%20%20%20%20%20%20const%20grd%20%3D%20g.createRadialGradient(n%20*%200.4%2C%20n%20*%200.36%2C%200%2C%20n%20%2F%202%2C%20n%20%2F%202%2C%20n%20*%200.64)%3B%0A%20%20%20%20%20%20colors.forEach((c%2C%20i)%20%3D%3E%20grd.addColorStop(i%20%2F%20(colors.length%20-%201)%2C%20c))%3B%0A%20%20%20%20%20%20g.fillStyle%20%3D%20grd%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%0A%20%20%20%20%20%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%3B%20y%20%2B%3D%20cell)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%20cell)%20%7B%0A%20%20%20%20%20%20%20%20g.fillStyle%20%3D%20%22rgba(255%2C255%2C255%2C0.16)%22%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%20cell%20-%207%2C%202)%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%202%2C%20cell%20-%207)%3B%0A%20%20%20%20%20%20%20%20g.fillStyle%20%3D%20%22rgba(0%2C0%2C25%2C0.42)%22%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%20cell%20-%205%2C%20cell%20-%205%2C%203)%3B%20g.fillRect(x%20%2B%20cell%20-%205%2C%20y%20%2B%203%2C%203%2C%20cell%20-%205)%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%2C%20%7B%20srgb%3A%20true%20%7D)%3B%0A%20%20%20%20const%20bump%20%3D%20canvasTexture(size%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%23000%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20g.fillStyle%20%3D%20%22%23fff%22%3B%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%3B%20y%20%2B%3D%20cell)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%20cell)%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%20cell%20-%207%2C%20cell%20-%207)%3B%20%7D)%3B%0A%20%20%20%20return%20%7B%20map%2C%20bump%20%7D%3B%0A%20%20%7D%2C%0A%20%20%2F%2F%20Underglow%3A%20one%20wide%2C%20seamless%20band%20of%20colour.%20span%20is%20the%20object's%20size%20in%0A%20%20%2F%2F%20scene%20units%2C%20so%20a%20single%20sweep%20of%20hues%20runs%20across%20it%20instead%20of%20repeating%0A%20%20%2F%2F%20as%20thin%20streaks.%20Scroll%20it%20with%20map.offset.x.%0A%20%20rainbow%3A%20(span%20%3D%201)%20%3D%3E%20%7B%20const%20t%20%3D%20rainbowStrip().clone()%3B%20t.repeat.set(1%20%2F%20span%2C%201%20%2F%20span)%3B%20t.needsUpdate%20%3D%20true%3B%20return%20t%3B%20%7D%2C%0A%20%20%2F%2F%20Printed%20or%20engraved%20detail%3A%20draw(ctx%2C%20size)%20paints%20text%2C%20ticks%20or%20logos.%0A%20%20print%3A%20(draw%2C%20%7B%20size%20%3D%201024%2C%20srgb%20%3D%20true%20%7D%20%3D%20%7B%7D)%20%3D%3E%20canvasTexture(size%2C%20draw%2C%20%7B%20srgb%20%7D)%2C%0A%20%20%2F%2F%20A%20supplied%20image%20or%20video%20as%20a%20colour%20texture.%20The%20image's%20aspect%20ratio%0A%20%20%2F%2F%20lands%20in%20texture.userData.aspect%20once%20it%20has%20loaded.%0A%20%20image%3A%20(src%2C%20onLoad)%20%3D%3E%20%7B%20const%20t%20%3D%20new%20THREE.TextureLoader().load(src%2C%20(x)%20%3D%3E%20%7B%20x.userData.aspect%20%3D%20x.image.width%20%2F%20x.image.height%3B%20if%20(onLoad)%20onLoad(x)%3B%20%7D)%3B%20t.colorSpace%20%3D%20THREE.SRGBColorSpace%3B%20t.anisotropy%20%3D%208%3B%20return%20t%3B%20%7D%2C%0A%20%20video%3A%20(el)%20%3D%3E%20%7B%20const%20t%20%3D%20new%20THREE.VideoTexture(el)%3B%20t.colorSpace%20%3D%20THREE.SRGBColorSpace%3B%20t.userData.aspect%20%3D%20(el.videoWidth%20%7C%7C%204)%20%2F%20(el.videoHeight%20%7C%7C%203)%3B%20t.userData.video%20%3D%20el%3B%20return%20t%3B%20%7D%2C%0A%20%20leather%3A%20once(()%20%3D%3E%20canvasTexture(1024%2C%20paintLeather%2C%20%7B%20repeat%3A%203%20%7D))%2C%0A%20%20wood%3A%20once(()%20%3D%3E%20canvasTexture(1024%2C%20paintWood%2C%20%7B%20srgb%3A%20true%20%7D))%2C%0A%7D%3B%0A%0A%2F%2F%20Finishes.%20Every%20material%20is%20created%20transparent%20so%20fade()%20works%20later%3A%0A%2F%2F%20switching%20transparency%20on%20after%20the%20first%20render%20keeps%20the%20opaque%20shader.%0Aconst%20std%20%3D%20(o)%20%3D%3E%20new%20THREE.MeshStandardMaterial(%7B%20transparent%3A%20true%2C%20...o%20%7D)%3B%0Aconst%20phys%20%3D%20(o)%20%3D%3E%20new%20THREE.MeshPhysicalMaterial(%7B%20transparent%3A%20true%2C%20...o%20%7D)%3B%0Aexport%20const%20finish%20%3D%20%7B%0A%20%20polished%3A%20(color%20%3D%200xcdd0d5)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.07%20%7D)%2C%0A%20%20brushed%3A%20(color%20%3D%200xc3c7cd)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.4%2C%20roughnessMap%3A%20texture.brushed()%2C%20bumpMap%3A%20texture.brushed()%2C%20bumpScale%3A%200.25%20%7D)%2C%0A%20%20machined%3A%20(color%20%3D%200xd3d6da)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.32%2C%20roughnessMap%3A%20texture.stripes()%2C%20bumpMap%3A%20texture.stripes()%2C%20bumpScale%3A%200.5%20%7D)%2C%0A%20%20perlage%3A%20(color%20%3D%200xc8ccd2)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.42%2C%20roughnessMap%3A%20texture.perlage()%2C%20bumpMap%3A%20texture.perlage()%2C%20bumpScale%3A%200.6%20%7D)%2C%0A%20%20knurled%3A%20(color%20%3D%200xcdd0d5)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.3%2C%20bumpMap%3A%20texture.knurl()%2C%20bumpScale%3A%202%20%7D)%2C%0A%20%20gilt%3A%20(color%20%3D%200xd9b46a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.22%20%7D)%2C%0A%20%20blued%3A%20(color%20%3D%200x1d2f7a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.2%20%7D)%2C%0A%20%20paint%3A%20(color%2C%20roughness%20%3D%200.45)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%20%7D)%2C%0A%20%20plastic%3A%20(color%2C%20roughness%20%3D%200.35)%20%3D%3E%20phys(%7B%20color%2C%20roughness%2C%20clearcoat%3A%200.6%20%7D)%2C%0A%20%20rubber%3A%20(color%20%3D%200x07080a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%3A%200.75%20%7D)%2C%0A%20%20lume%3A%20(color%20%3D%200xe9f2ec)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%3A%200.55%20%7D)%2C%0A%20%20jewel%3A%20(color%20%3D%200xa3122f)%20%3D%3E%20phys(%7B%20color%2C%20roughness%3A%200.04%2C%20clearcoat%3A%201%20%7D)%2C%0A%20%20%2F%2F%20Clear%20glass%20adds%20only%20reflections%3A%20a%20black%20body%20and%20additive%20blending%2C%20so%20it%20never%20lays%20a%20milky%20film%20over%20what%20is%20behind%20it.%0A%20%20glass%3A%20(opacity%20%3D%200.35)%20%3D%3E%20phys(%7B%20color%3A%200x000000%2C%20blending%3A%20THREE.AdditiveBlending%2C%20opacity%2C%20roughness%3A%200%2C%20metalness%3A%200%2C%20clearcoat%3A%201%2C%20clearcoatRoughness%3A%200%2C%20ior%3A%201.5%2C%20envMapIntensity%3A%201.4%2C%20depthWrite%3A%20false%20%7D)%2C%0A%20%20%2F%2F%20Emissive%2C%20unlit%20colour%3A%20LED%20strips%20and%20underglow.%20Pass%20a%20texture%20or%20a%20colour.%0A%20%20%2F%2F%20%7B%20halo%3A%20true%20%7D%20makes%20a%20soft%20additive%20spill%20to%20sit%20just%20outside%20the%20strip.%0A%20%20glow%3A%20(src%2C%20%7B%20halo%20%3D%20false%20%7D%20%3D%20%7B%7D)%20%3D%3E%20%7B%20const%20m%20%3D%20new%20THREE.MeshBasicMaterial(%7B%20transparent%3A%20true%2C%20toneMapped%3A%20false%2C%20...(src%20%26%26%20src.isTexture%20%3F%20%7B%20map%3A%20src%20%7D%20%3A%20%7B%20color%3A%20src%20%3F%3F%200xffffff%20%7D)%2C%20...(halo%20%3F%20%7B%20opacity%3A%200.32%2C%20blending%3A%20THREE.AdditiveBlending%2C%20depthWrite%3A%20false%20%7D%20%3A%20%7B%7D)%20%7D)%3B%20m.userData.glow%20%3D%20true%3B%20return%20m%3B%20%7D%2C%0A%20%20surface%3A%20(maps%2C%20o%20%3D%20%7B%7D)%20%3D%3E%20std(%7B%20metalness%3A%200.45%2C%20roughness%3A%200.34%2C%20map%3A%20maps.map%2C%20bumpMap%3A%20maps.bump%2C%20bumpScale%3A%201.5%2C%20...o%20%7D)%2C%0A%20%20%2F%2F%20Pebbled%20leather%20with%20a%20soft%20sheen%3B%20lacquered%20wood%20with%20a%20clear%20coat.%0A%20%20leather%3A%20(color%20%3D%200x3a1712)%20%3D%3E%20phys(%7B%20color%2C%20metalness%3A%200%2C%20roughness%3A%200.6%2C%20roughnessMap%3A%20texture.leather()%2C%20bumpMap%3A%20texture.leather()%2C%20bumpScale%3A%201.4%2C%20sheen%3A%200.6%2C%20sheenRoughness%3A%200.45%2C%20sheenColor%3A%20new%20THREE.Color(0x7a5340)%2C%20clearcoat%3A%200.12%2C%20clearcoatRoughness%3A%200.55%20%7D)%2C%0A%20%20wood%3A%20(color%20%3D%200xffffff)%20%3D%3E%20phys(%7B%20color%2C%20map%3A%20texture.wood()%2C%20metalness%3A%200%2C%20roughness%3A%200.34%2C%20clearcoat%3A%200.85%2C%20clearcoatRoughness%3A%200.16%20%7D)%2C%0A%7D%3B%0A%0A%2F%2F%20A%20flat%20rounded%20face%20whose%20UVs%20run%200%20to%201%20across%20its%20width%20and%20height%2C%20so%20an%0A%2F%2F%20image%20printed%20on%20it%20lands%20where%20it%20is%20drawn.%0Afunction%20plateGeometry(w%2C%20h%2C%20r)%20%7B%0A%20%20const%20g%20%3D%20new%20THREE.ShapeGeometry(shape.rounded(w%2C%20h%2C%20r)%2C%2024)%2C%20p%20%3D%20g.attributes.position%2C%20uv%20%3D%20g.attributes.uv%3B%0A%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20p.count%3B%20i%2B%2B)%20uv.setXY(i%2C%20p.getX(i)%20%2F%20w%20%2B%200.5%2C%20p.getY(i)%20%2F%20h%20%2B%200.5)%3B%0A%20%20return%20g%3B%0A%7D%0Afunction%20printCentred(img%2C%20%7B%20face%2C%20pad%2C%20w%2C%20h%20%7D)%20%7B%0A%20%20return%20texture.print((ctx%2C%20n)%20%3D%3E%20%7B%0A%20%20%20%20ctx.fillStyle%20%3D%20face%3B%20ctx.fillRect(0%2C%200%2C%20n%2C%20n)%3B%0A%20%20%20%20const%20k%20%3D%20Math.min((w%20*%20(1%20-%20pad%20*%202))%20%2F%20img.width%2C%20(h%20*%20(1%20-%20pad%20*%202))%20%2F%20img.height)%2C%20dw%20%3D%20(img.width%20*%20k%20%2F%20w)%20*%20n%2C%20dh%20%3D%20(img.height%20*%20k%20%2F%20h)%20*%20n%3B%0A%20%20%20%20ctx.drawImage(img%2C%20(n%20-%20dw)%20%2F%202%2C%20(n%20-%20dh)%20%2F%202%2C%20dw%2C%20dh)%3B%0A%20%20%7D%2C%20%7B%20size%3A%201024%20%7D)%3B%0A%7D%0A%2F%2F%20A%20card%3A%20a%20rounded%20slab%20with%20an%20image%20on%20its%20face%2C%20for%20trading%20cards%2C%20crests%0A%2F%2F%20on%20plaques%2C%20photos%20in%20a%20mount.%20Without%20skin%20the%20face%20is%20printed%20with%20the%0A%2F%2F%20image%20on%20a%20flat%20colour.%20With%20skin%20(a%20material%20such%20as%20finish.leather())%20the%0A%2F%2F%20face%20is%20wrapped%20in%20it%2C%20the%20image%20sits%20on%20a%20raised%20inset%20plate%20framed%20by%20a%0A%2F%2F%20thin%20gilt%20piping%2C%20and%20the%20edge%20rolls%20over%20softly%20like%20a%20stitched%20wallet.%0A%2F%2F%20edge%20is%20the%20rim%20material%2C%20pad%20the%20margin%20around%20the%20image%2C%20back%20a%20material.%0A%2F%2F%20Returns%20%7B%20group%2C%20front%2C%20done%20%7D%3B%20done%20resolves%20once%20the%20image%20is%20in%20place.%0Aexport%20function%20card(%7B%20image%2C%20w%20%3D%201%2C%20h%20%3D%201.4%2C%20radius%20%3D%200.08%2C%20depth%20%3D%200.03%2C%20face%20%3D%20%22%23efe6d2%22%2C%20edge%2C%20pad%20%3D%200.14%2C%20back%2C%20skin%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20bevel%20%3D%20skin%20%3F%20Math.min(0.03%2C%20depth%20%2F%202.2)%20%3A%20Math.min(0.012%2C%20depth%20%2F%203)%2C%20z%20%3D%20depth%20%2F%202%20%2B%20bevel%20%2B%200.0015%3B%0A%20%20const%20group%20%3D%20new%20THREE.Group()%2C%20plate%20%3D%20plateGeometry(w%20*%200.985%2C%20h%20*%200.985%2C%20radius%20*%200.96)%3B%0A%20%20group.add(mesh(shape.extrude(shape.rounded(w%2C%20h%2C%20radius)%2C%20depth%2C%20bevel)%2C%20edge%20%7C%7C%20skin%20%7C%7C%20finish.gilt()))%3B%0A%20%20const%20front%20%3D%20skin%20%3F%20skin%20%3A%20std(%7B%20color%3A%200xffffff%2C%20metalness%3A%200%2C%20roughness%3A%200.42%20%7D)%3B%0A%20%20const%20f%20%3D%20mesh(plate%2C%20front%2C%200%2C%200%2C%20z)%2C%20b%20%3D%20mesh(plate.clone().rotateY(Math.PI)%2C%20back%20%7C%7C%20skin%20%7C%7C%20std(%7B%20color%3A%20new%20THREE.Color(face)%2C%20roughness%3A%200.5%20%7D)%2C%200%2C%200%2C%20-z)%3B%0A%20%20group.add(f%2C%20b)%3B%0A%20%20let%20art%20%3D%20null%3B%0A%20%20if%20(skin)%20%7B%0A%20%20%20%20const%20iw%20%3D%20w%20*%20(1%20-%20pad%20*%202)%2C%20ih%20%3D%20h%20*%20(1%20-%20pad%20*%202)%2C%20r%20%3D%20Math.min(radius%20*%200.6%2C%20iw%20*%200.08)%3B%0A%20%20%20%20art%20%3D%20std(%7B%20color%3A%200xffffff%2C%20metalness%3A%200%2C%20roughness%3A%200.35%2C%20transparent%3A%20true%2C%20alphaTest%3A%200.02%20%7D)%3B%0A%20%20%20%20group.add(mesh(plateGeometry(iw%2C%20ih%2C%20r)%2C%20art%2C%200%2C%200%2C%20z%20%2B%200.004))%3B%0A%20%20%20%20const%20pipe%20%3D%20shape.cut(shape.rounded(iw%20%2B%20w%20*%200.05%2C%20ih%20%2B%20w%20*%200.05%2C%20r%20%2B%20w%20*%200.02)%2C%20iw%20%2B%20w%20*%200.02%2C%20ih%20%2B%20w%20*%200.02%2C%20r%20%2B%20w%20*%200.01)%3B%0A%20%20%20%20group.add(mesh(shape.extrude(pipe%2C%20w%20*%200.012%2C%20w%20*%200.004)%2C%20finish.gilt(0xe4c178)%2C%200%2C%200%2C%20z%20%2B%200.004))%3B%0A%20%20%7D%0A%20%20const%20done%20%3D%20!image%20%3F%20Promise.resolve()%20%3A%20new%20Promise((resolve)%20%3D%3E%20%7B%0A%20%20%20%20const%20img%20%3D%20new%20Image()%3B%0A%20%20%20%20img.onload%20%3D%20()%20%3D%3E%20%7B%0A%20%20%20%20%20%20if%20(art)%20art.map%20%3D%20printCentred(img%2C%20%7B%20face%3A%20%22rgba(0%2C0%2C0%2C0)%22%2C%20pad%3A%200.04%2C%20w%3A%20w%20*%20(1%20-%20pad%20*%202)%2C%20h%3A%20h%20*%20(1%20-%20pad%20*%202)%20%7D)%3B%0A%20%20%20%20%20%20else%20front.map%20%3D%20printCentred(img%2C%20%7B%20face%2C%20pad%2C%20w%2C%20h%20%7D)%3B%0A%20%20%20%20%20%20(art%20%7C%7C%20front).needsUpdate%20%3D%20true%3B%20resolve()%3B%0A%20%20%20%20%7D%3B%0A%20%20%20%20img.onerror%20%3D%20()%20%3D%3E%20resolve()%3B%0A%20%20%20%20img.src%20%3D%20image%3B%0A%20%20%7D)%3B%0A%20%20return%20%7B%20group%2C%20front%3A%20f%2C%20done%20%7D%3B%0A%7D%0A%0Aconst%20CRT_VERT%20%3D%20%22varying%20vec2%20vUv%3B%20void%20main()%20%7B%20vUv%20%3D%20uv%3B%20gl_Position%20%3D%20projectionMatrix%20*%20modelViewMatrix%20*%20vec4(position%2C%201.0)%3B%20%7D%22%3B%0Aconst%20CRT_FRAG%20%3D%20%5B%0A%20%20%22varying%20vec2%20vUv%3B%20uniform%20sampler2D%20map%3B%20uniform%20float%20hasMap%2C%20aspect%2C%20screenAspect%2C%20time%2C%20noise%2C%20on%3B%22%2C%0A%20%20%22float%20hash(vec2%20p)%20%7B%20return%20fract(sin(dot(p%2C%20vec2(12.9898%2C%2078.233)))%20*%2043758.5453)%3B%20%7D%22%2C%0A%20%20%22vec3%20pick(vec2%20t)%20%7B%20return%20texture2D(map%2C%20clamp(t%2C%200.0%2C%201.0)).rgb%20*%20hasMap%3B%20%7D%22%2C%0A%20%20%22void%20main()%20%7B%22%2C%0A%20%20%22%20%20vec2%20uv%20%3D%20vUv%20*%202.0%20-%201.0%3B%20uv%20*%3D%201.0%20%2B%200.06%20*%20dot(uv%2C%20uv)%3B%20vec2%20q%20%3D%20uv%20*%200.5%20%2B%200.5%3B%22%2C%0A%20%20%2F%2F%20The%20tube's%20face%20is%20a%20rounded%20rectangle%20that%20falls%20off%20softly%20into%20the%20dark%20surround.%0A%20%20%22%20%20vec2%20dq%20%3D%20abs(uv)%20-%20vec2(0.86)%3B%20float%20corner%20%3D%20length(max(dq%2C%200.0))%20-%200.12%3B%22%2C%0A%20%20%22%20%20float%20face%20%3D%201.0%20-%20smoothstep(-0.02%2C%200.03%2C%20corner)%3B%22%2C%0A%20%20%22%20%20vec2%20c%20%3D%20q%20-%200.5%3B%20float%20r%20%3D%20aspect%20%2F%20screenAspect%3B%20if%20(r%20%3E%201.0)%20c.x%20%2F%3D%20r%3B%20else%20c.y%20*%3D%20r%3B%20vec2%20t%20%3D%20c%20%2B%200.5%3B%22%2C%0A%20%20%22%20%20float%20ab%20%3D%200.0022%20%2B%20noise%20*%200.01%3B%22%2C%0A%20%20%22%20%20vec3%20col%20%3D%20vec3(pick(t%20%2B%20vec2(ab%2C%200.0)).r%2C%20pick(t).g%2C%20pick(t%20-%20vec2(ab%2C%200.0)).b)%3B%22%2C%0A%20%20%2F%2F%20Phosphor%20bloom%3A%20bright%20parts%20of%20the%20picture%20glow%20a%20little%20past%20their%20edges.%0A%20%20%22%20%20vec3%20halo%20%3D%20(pick(t%20%2B%20vec2(0.006%2C%200.0))%20%2B%20pick(t%20-%20vec2(0.006%2C%200.0))%20%2B%20pick(t%20%2B%20vec2(0.0%2C%200.008))%20%2B%20pick(t%20-%20vec2(0.0%2C%200.008)))%20*%200.25%3B%22%2C%0A%20%20%22%20%20col%20%2B%3D%20halo%20*%20halo%20*%200.35%3B%22%2C%0A%20%20%2F%2F%20Scanlines%2C%20and%20the%20shadow%20mask%20of%20red%2C%20green%20and%20blue%20phosphor%20stripes.%0A%20%20%22%20%20col%20*%3D%200.78%20%2B%200.22%20*%20sin(q.y%20*%201900.0)%3B%22%2C%0A%20%20%22%20%20float%20m%20%3D%20q.x%20*%201100.0%3B%20col%20*%3D%200.9%20%2B%200.1%20*%20vec3(cos(m)%2C%20cos(m%20-%202.094)%2C%20cos(m%20%2B%202.094))%3B%22%2C%0A%20%20%22%20%20float%20n%20%3D%20hash(floor(q%20*%20vec2(420.0%2C%20320.0))%20%2B%20fract(time%20*%2041.0))%3B%22%2C%0A%20%20%22%20%20col%20%3D%20mix(col%2C%20vec3(n%20*%200.9)%2C%20noise)%3B%20col%20%2B%3D%20(n%20-%200.5)%20*%200.04%3B%22%2C%0A%20%20%22%20%20col%20%2B%3D%200.014%20*%20smoothstep(0.0%2C%200.02%2C%20fract(q.y%20*%201.5%20-%20time%20*%200.3))%3B%22%2C%0A%20%20%22%20%20float%20vig%20%3D%20smoothstep(1.4%2C%200.35%2C%20length(uv%20*%20vec2(0.92%2C%201.0)))%3B%22%2C%0A%20%20%22%20%20col%20*%3D%20vig%20*%20(0.96%20%2B%200.04%20*%20sin(time%20*%20113.0))%20*%20on%20*%201.12%3B%22%2C%0A%20%20%2F%2F%20An%20unlit%20tube%20is%20never%20black%3A%20grey-green%20glass%20with%20a%20soft%20window%20reflection%20across%20its%20curve.%0A%20%20%22%20%20col%20%2B%3D%20vec3(0.028%2C%200.034%2C%200.031)%3B%22%2C%0A%20%20%22%20%20col%20%2B%3D%200.05%20*%20smoothstep(0.22%2C%200.0%2C%20abs(uv.y%20-%200.5%20%2B%20uv.x%20*%200.35))%20*%20smoothstep(1.1%2C%200.3%2C%20length(uv))%3B%22%2C%0A%20%20%22%20%20gl_FragColor%20%3D%20vec4(col%20*%20face%2C%201.0)%3B%22%2C%0A%20%20%22%20%20%23include%20%3Ccolorspace_fragment%3E%22%2C%0A%20%20%22%7D%22%2C%0A%5D.join(%22%5Cn%22)%3B%0A%2F%2F%20Bulges%20a%20flat%20grid%20toward%20%2Bz%20like%20the%20face%20of%20a%20picture%20tube.%0Afunction%20tubeGeometry(w%2C%20h%2C%20bulge)%20%7B%0A%20%20const%20g%20%3D%20new%20THREE.PlaneGeometry(w%2C%20h%2C%2048%2C%2036)%2C%20p%20%3D%20g.attributes.position%3B%0A%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20p.count%3B%20i%2B%2B)%20%7B%20const%20x%20%3D%20p.getX(i)%20%2F%20(w%20%2F%202)%2C%20y%20%3D%20p.getY(i)%20%2F%20(h%20%2F%202)%3B%20p.setZ(i%2C%20bulge%20*%20(1%20-%20x%20*%20x%20*%200.55)%20*%20(1%20-%20y%20*%20y%20*%200.55)%20-%20bulge%20*%200.2)%3B%20%7D%0A%20%20g.computeVertexNormals()%3B%0A%20%20return%20g%3B%0A%7D%0A%2F%2F%20The%20set%20itself%2C%20after%20a%20real%20early-80s%20portable%3A%20a%20wood-grain%20vinyl%20wrap%2C%0A%2F%2F%20a%20satin%20silver%20bezel%20round%20a%20deep-set%20tube%2C%20a%20silver%20control%20plate%20with%20two%0A%2F%2F%20chrome%20channel%20dials%2C%20two%20small%20knobs%2C%20a%20perforated%20speaker%20in%20the%20wood%2C%20a%0A%2F%2F%20black%20plinth%20along%20the%20bottom%20and%20a%20tapering%20plastic%20back.%0Aconst%20tvGrain%20%3D%20once(()%20%3D%3E%20canvasTexture(1024%2C%20(g%2C%20n)%20%3D%3E%20%7B%20paintWood(g%2C%20n)%3B%20g.fillStyle%20%3D%20%22rgba(60%2C30%2C14%2C0.18)%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20%7D%2C%20%7B%20srgb%3A%20true%20%7D))%3B%0Aconst%20speakerHoles%20%3D%20once(()%20%3D%3E%20texture.print((g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%23fff%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20g.fillStyle%20%3D%20%22%23000%22%3B%20for%20(let%20y%20%3D%2010%3B%20y%20%3C%20n%3B%20y%20%2B%3D%2022)%20for%20(let%20x%20%3D%2010%20%2B%20(y%20%25%2044%20%3F%2011%20%3A%200)%3B%20x%20%3C%20n%3B%20x%20%2B%3D%2022)%20%7B%20g.beginPath()%3B%20g.arc(x%2C%20y%2C%205.5%2C%200%2C%207)%3B%20g.fill()%3B%20%7D%20%7D%2C%20%7B%20size%3A%20512%2C%20srgb%3A%20false%20%7D))%3B%0Afunction%20vinyl(color%20%3D%200xffffff)%20%7B%20return%20phys(%7B%20color%2C%20map%3A%20tvGrain()%2C%20roughness%3A%200.48%2C%20metalness%3A%200%2C%20clearcoat%3A%200.25%2C%20clearcoatRoughness%3A%200.4%20%7D)%3B%20%7D%0Afunction%20dialFace(labels)%20%7B%0A%20%20return%20texture.print((g%2C%20n)%20%3D%3E%20%7B%0A%20%20%20%20g.fillStyle%20%3D%20%22%23d9dcdf%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%0A%20%20%20%20const%20r%20%3D%20n%20*%200.4%3B%20g.translate(n%20%2F%202%2C%20n%20%2F%202)%3B%20g.fillStyle%20%3D%20%22%231c1c1e%22%3B%20g.font%20%3D%20%22700%20%22%20%2B%20Math.round(n%20*%200.07)%20%2B%20%22px%20Manrope%2C%20sans-serif%22%3B%20g.textAlign%20%3D%20%22center%22%3B%20g.textBaseline%20%3D%20%22middle%22%3B%0A%20%20%20%20labels.forEach((t%2C%20i)%20%3D%3E%20%7B%20const%20a%20%3D%20-Math.PI%20%2F%202%20%2B%20(i%20%2F%20labels.length)%20*%20Math.PI%20*%202%3B%20g.fillText(t%2C%20Math.cos(a)%20*%20r%2C%20Math.sin(a)%20*%20r)%3B%20%7D)%3B%0A%20%20%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%2060%3B%20i%2B%2B)%20%7B%20const%20a%20%3D%20(i%20%2F%2060)%20*%20Math.PI%20*%202%3B%20g.fillRect(Math.cos(a)%20*%20n%20*%200.47%20-%201%2C%20Math.sin(a)%20*%20n%20*%200.47%20-%201%2C%202%2C%202)%3B%20%7D%0A%20%20%7D%2C%20%7B%20size%3A%20512%20%7D)%3B%0A%7D%0Afunction%20tvDial(W%2C%20labels)%20%7B%0A%20%20const%20face%20%3D%20mesh(shape.disc(W%20*%200.085%2C%20W%20*%200.01)%2C%20%5Bstd(%7B%20map%3A%20dialFace(labels)%2C%20metalness%3A%200.2%2C%20roughness%3A%200.4%20%7D)%2C%20finish.polished(0xd5d8dc)%5D)%3B%0A%20%20const%20hub%20%3D%20mesh(shape.lathe(%5B%5B0%2C%200%5D%2C%20%5BW%20*%200.05%2C%200%5D%2C%20%5BW%20*%200.052%2C%20W%20*%200.012%5D%2C%20%5BW%20*%200.042%2C%20W%20*%200.035%5D%2C%20%5B0%2C%20W%20*%200.04%5D%5D)%2C%20finish.polished(0xe2e5e8)%2C%200%2C%200%2C%20W%20*%200.005)%3B%0A%20%20const%20grip%20%3D%20mesh(shape.box(W%20*%200.13%2C%20W%20*%200.026%2C%20W%20*%200.03%2C%20W%20*%200.012)%2C%20finish.polished(0xeceef0)%2C%200%2C%200%2C%20W%20*%200.045)%3B%0A%20%20grip.rotation.z%20%3D%20-0.35%3B%0A%20%20return%20group(face%2C%20hub%2C%20grip)%3B%0A%7D%0Afunction%20tvSmallKnob(W)%20%7B%0A%20%20return%20group(mesh(shape.lathe(%5B%5B0%2C%200%5D%2C%20%5BW%20*%200.026%2C%200%5D%2C%20%5BW%20*%200.027%2C%20W%20*%200.03%5D%2C%20%5BW%20*%200.022%2C%20W%20*%200.036%5D%2C%20%5B0%2C%20W%20*%200.037%5D%5D)%2C%20finish.knurled(0x1b1b1c))%2C%20mesh(shape.box(W%20*%200.004%2C%20W%20*%200.018%2C%20W%20*%200.003%2C%20W%20*%200.001)%2C%20finish.paint(0xf0f0ee%2C%200.4)%2C%200%2C%20W%20*%200.01%2C%20W%20*%200.038))%3B%0A%7D%0Afunction%20crtCabinet(W%2C%20H%2C%20D%2C%20cabinet)%20%7B%0A%20%20const%20shell%20%3D%20mesh(shape.box(W%2C%20H%2C%20D%20*%200.62%2C%20W%20*%200.035)%2C%20cabinet%20%7C%7C%20vinyl()%2C%200%2C%200%2C%20D%20*%200.19)%3B%0A%20%20const%20back%20%3D%20mesh(shape.box(W%20*%200.8%2C%20H%20*%200.82%2C%20D%20*%200.5%2C%20W%20*%200.08)%2C%20finish.plastic(0x5a5856%2C%200.55)%2C%200%2C%20-H%20*%200.03%2C%20-D%20*%200.25)%3B%0A%20%20const%20plinth%20%3D%20mesh(shape.box(W%20*%201.004%2C%20H%20*%200.07%2C%20D%20*%200.6%2C%20W%20*%200.012)%2C%20finish.plastic(0x141414%2C%200.42)%2C%200%2C%20-H%20*%200.5%20%2B%20H%20*%200.035%2C%20D%20*%200.2%20%2B%20W%20*%200.004)%3B%0A%20%20%2F%2F%20Cooling%20slots%20pressed%20into%20the%20top%20and%20back%2C%20and%20four%20rubber%20feet.%0A%20%20const%20slot%20%3D%20new%20THREE.BoxGeometry(W%20*%200.012%2C%20W%20*%200.004%2C%20D%20*%200.22)%2C%20dark%20%3D%20finish.plastic(0x070707%2C%200.7)%3B%0A%20%20const%20vents%20%3D%20many(slot%2C%20dark%2C%2014%2C%20(o%2C%20i)%20%3D%3E%20%7B%20o.position.set((i%20-%206.5)%20*%20W%20*%200.03%2C%20H%20%2F%202%20%2B%20W%20*%200.0005%2C%20D%20*%200.02)%3B%20%7D)%3B%0A%20%20const%20rear%20%3D%20many(new%20THREE.BoxGeometry(W%20*%200.5%2C%20W%20*%200.01%2C%20W%20*%200.004)%2C%20dark%2C%206%2C%20(o%2C%20i)%20%3D%3E%20%7B%20o.position.set(0%2C%20H%20*%200.18%20-%20i%20*%20W%20*%200.04%2C%20-D%20*%200.5%20-%20W%20*%200.001)%3B%20%7D)%3B%0A%20%20const%20feet%20%3D%20many(new%20THREE.CylinderGeometry(W%20*%200.03%2C%20W%20*%200.034%2C%20W%20*%200.016%2C%2020)%2C%20finish.rubber()%2C%204%2C%20(o%2C%20i)%20%3D%3E%20%7B%20o.position.set((i%20%25%202%20%3F%201%20%3A%20-1)%20*%20W%20*%200.4%2C%20-H%20%2F%202%20-%20W%20*%200.008%2C%20D%20*%200.2%20%2B%20(i%20%3C%202%20%3F%201%20%3A%20-1)%20*%20D%20*%200.22)%3B%20%7D)%3B%0A%20%20return%20group(shell%2C%20back%2C%20plinth%2C%20vents%2C%20rear%2C%20feet)%3B%0A%7D%0Afunction%20crtFace(%7B%20W%2C%20H%2C%20sw%2C%20sh%2C%20sx%2C%20front%20%7D)%20%7B%0A%20%20const%20silver%20%3D%20finish.brushed(0xbfc3c7)%3B%0A%20%20const%20bezel%20%3D%20mesh(shape.extrude(shape.cut(shape.rounded(sw%20%2B%20W%20*%200.1%2C%20sh%20%2B%20W%20*%200.1%2C%20W%20*%200.03)%2C%20sw%20%2B%20W%20*%200.014%2C%20sh%20%2B%20W%20*%200.014%2C%20W%20*%200.04)%2C%20W%20*%200.03%2C%20W%20*%200.008)%2C%20%5Bsilver%2C%20finish.polished(0xd8dbde)%5D%2C%20sx%2C%20H%20*%200.03%2C%20front%20%2B%20W%20*%200.01)%3B%0A%20%20const%20gasket%20%3D%20mesh(shape.extrude(shape.cut(shape.rounded(sw%20%2B%20W%20*%200.016%2C%20sh%20%2B%20W%20*%200.016%2C%20W%20*%200.042)%2C%20sw%2C%20sh%2C%20W%20*%200.04)%2C%20W%20*%200.03%2C%20W%20*%200.003)%2C%20finish.plastic(0x0e0e0f%2C%200.5)%2C%20sx%2C%20H%20*%200.03%2C%20front%20-%20W%20*%200.004)%3B%0A%20%20const%20px%20%3D%20sx%20%2B%20sw%20%2F%202%20%2B%20W%20*%200.13%2C%20panelW%20%3D%20W%20*%200.2%3B%0A%20%20const%20plate%20%3D%20mesh(shape.box(panelW%2C%20H%20*%200.44%2C%20W%20*%200.012%2C%20W%20*%200.008)%2C%20finish.brushed(0xc9ccd0)%2C%20px%2C%20H%20*%200.17%2C%20front%20%2B%20W%20*%200.004)%3B%0A%20%20const%20speaker%20%3D%20mesh(shape.box(panelW%2C%20H%20*%200.3%2C%20W%20*%200.01%2C%20W%20*%200.006)%2C%20phys(%7B%20map%3A%20tvGrain()%2C%20bumpMap%3A%20speakerHoles()%2C%20bumpScale%3A%204%2C%20roughness%3A%200.55%2C%20color%3A%200x8a6a52%20%7D)%2C%20px%2C%20-H%20*%200.27%2C%20front%20%2B%20W%20*%200.003)%3B%0A%20%20const%20d1%20%3D%20tvDial(W%2C%20%5B%222%22%2C%20%223%22%2C%20%224%22%2C%20%225%22%2C%20%226%22%2C%20%227%22%2C%20%228%22%2C%20%229%22%2C%20%2210%22%2C%20%2211%22%2C%20%2212%22%2C%20%2213%22%5D)%2C%20d2%20%3D%20tvDial(W%2C%20%5B%2214%22%2C%20%2220%22%2C%20%2230%22%2C%20%2240%22%2C%20%2250%22%2C%20%2260%22%2C%20%2270%22%2C%20%2283%22%5D)%3B%0A%20%20d1.position.set(px%2C%20H%20*%200.28%2C%20front%20%2B%20W%20*%200.012)%3B%20d2.position.set(px%2C%20H%20*%200.07%2C%20front%20%2B%20W%20*%200.012)%3B%0A%20%20const%20k1%20%3D%20tvSmallKnob(W)%2C%20k2%20%3D%20tvSmallKnob(W)%3B%0A%20%20k1.position.set(px%20-%20W%20*%200.05%2C%20-H%20*%200.09%2C%20front%20%2B%20W%20*%200.008)%3B%20k2.position.set(px%20%2B%20W%20*%200.05%2C%20-H%20*%200.09%2C%20front%20%2B%20W%20*%200.008)%3B%0A%20%20const%20badge%20%3D%20mesh(shape.box(W%20*%200.16%2C%20W%20*%200.016%2C%20W%20*%200.004%2C%20W%20*%200.002)%2C%20finish.polished(0xd9d9d9)%2C%20sx%20-%20sw%20*%200.3%2C%20-sh%20%2F%202%20-%20W%20*%200.035%20%2B%20H%20*%200.03%2C%20front%20%2B%20W%20*%200.026)%3B%0A%20%20return%20group(bezel%2C%20gasket%2C%20plate%2C%20speaker%2C%20d1%2C%20d2%2C%20k1%2C%20k2%2C%20badge)%3B%0A%7D%0Afunction%20crtAntenna(W%2C%20H)%20%7B%0A%20%20const%20base%20%3D%20mesh(new%20THREE.SphereGeometry(W%20*%200.06%2C%2032%2C%2016%2C%200%2C%20Math.PI%20*%202%2C%200%2C%20Math.PI%20%2F%202)%2C%20finish.plastic(0x16110d)%2C%200%2C%20H%20%2F%202%2C%200)%3B%0A%20%20const%20rods%20%3D%20many(new%20THREE.CylinderGeometry(W%20*%200.004%2C%20W%20*%200.006%2C%20W%20*%200.62%2C%2012)%2C%20finish.polished()%2C%202%2C%20(t%2C%20i)%20%3D%3E%20%7B%20t.position.set((i%20%3F%201%20%3A%20-1)%20*%20W%20*%200.12%2C%20H%20%2F%202%20%2B%20W%20*%200.28%2C%200)%3B%20t.rotation.z%20%3D%20(i%20%3F%20-1%20%3A%201)%20*%200.42%3B%20%7D)%3B%0A%20%20return%20group(base%2C%20rods)%3B%0A%7D%0A%2F%2F%20An%20old%20cathode-ray%20television%2C%20modelled%20on%20an%20early-80s%20portable%20(see%0A%2F%2F%20above).%20show(texture%2C%20aspect)%20puts%20any%20image%20or%20video%20texture%20on%20the%0A%2F%2F%20curved%20tube%20with%20a%20burst%20of%20static%3B%20tick(dt)%20animates%20it%20and%20returns%20energy%0A%2F%2F%20for%20live().%20antenna%20adds%20rabbit%20ears.%20It%20stands%20on%20its%20plinth%20(origin%20at%20the%0A%2F%2F%20centre%20of%20the%20body%3B%20size.height%20is%20the%20full%20height).%0A%2F%2F%20A%20scanned%203D%20object%20(a%20glTF%2FGLB%20photogrammetry%20scan%20in%20real-world%20metres)%2C%0A%2F%2F%20cached%20by%20URL%20and%20cloned%20per%20use%2C%20scaled%20so%20it%20is%20width%20(or%20height)%20scene%0A%2F%2F%20units%20across%2C%20standing%20on%20its%20own%20base.%20Returns%20%7B%20group%2C%20done%2C%20size%20%7D%3B%20size%0A%2F%2F%20fills%20in%20once%20loaded.%20Every%20mesh%20casts%20and%20takes%20shadows.%0Aconst%20scans%20%3D%20new%20Map()%3B%0Aexport%20function%20model(src%2C%20%7B%20width%2C%20height%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20group%20%3D%20new%20THREE.Group()%2C%20size%20%3D%20%7B%20width%3A%200%2C%20height%3A%200%2C%20depth%3A%200%2C%20scale%3A%201%20%7D%3B%0A%20%20if%20(!scans.has(src))%20scans.set(src%2C%20new%20Promise((ok%2C%20no)%20%3D%3E%20new%20GLTFLoader().load(src%2C%20(g)%20%3D%3E%20ok(g.scene)%2C%20undefined%2C%20no)))%3B%0A%20%20const%20done%20%3D%20scans.get(src).then((scene)%20%3D%3E%20%7B%0A%20%20%20%20const%20s%20%3D%20scene.clone(true)%2C%20b%20%3D%20new%20THREE.Box3().setFromObject(s)%2C%20d%20%3D%20b.getSize(new%20THREE.Vector3())%3B%0A%20%20%20%20const%20k%20%3D%20width%20%3F%20width%20%2F%20d.x%20%3A%20height%20%3F%20height%20%2F%20d.y%20%3A%201%3B%0A%20%20%20%20s.traverse((o)%20%3D%3E%20%7B%20if%20(o.isMesh)%20%7B%20o.castShadow%20%3D%20true%3B%20o.receiveShadow%20%3D%20true%3B%20%7D%20%7D)%3B%0A%20%20%20%20s.scale.setScalar(k)%3B%20s.position.y%20%3D%20-b.min.y%20*%20k%3B%20group.add(s)%3B%0A%20%20%20%20Object.assign(size%2C%20%7B%20width%3A%20d.x%20*%20k%2C%20height%3A%20d.y%20*%20k%2C%20depth%3A%20d.z%20*%20k%2C%20scale%3A%20k%20%7D)%3B%0A%20%20%20%20return%20group%3B%0A%20%20%7D).catch(()%20%3D%3E%20group)%3B%0A%20%20return%20%7B%20group%2C%20done%2C%20size%20%7D%3B%0A%7D%0A%2F%2F%20A%20scanned%20television%3A%20the%20scan%20as%20it%20is%2C%20with%20the%20picture%20tube%20laid%20on%20its%0A%2F%2F%20own%20glass.%20screen%20is%20the%20glass%20in%20the%20scan's%20metres%3A%20%7B%20x%2C%20y%2C%20w%2C%20h%2C%20z%2C%20bulge%20%7D%0A%2F%2F%20(centre%2C%20size%2C%20the%20depth%20of%20its%20rim%20and%20how%20far%20its%20middle%20bulges).%0Afunction%20scannedCrt(%7B%20width%2C%20scan%2C%20screen%20%7D)%20%7B%0A%20%20const%20m%20%3D%20model(scan%2C%20%7B%20width%20%7D)%2C%20sc%20%3D%20screen%3B%0A%20%20const%20u%20%3D%20%7B%20map%3A%20%7B%20value%3A%20null%20%7D%2C%20hasMap%3A%20%7B%20value%3A%200%20%7D%2C%20aspect%3A%20%7B%20value%3A%204%20%2F%203%20%7D%2C%20screenAspect%3A%20%7B%20value%3A%20sc.w%20%2F%20sc.h%20%7D%2C%20time%3A%20%7B%20value%3A%200%20%7D%2C%20noise%3A%20%7B%20value%3A%201%20%7D%2C%20on%3A%20%7B%20value%3A%201%20%7D%20%7D%3B%0A%20%20const%20tube%20%3D%20new%20THREE.ShaderMaterial(%7B%20uniforms%3A%20u%2C%20vertexShader%3A%20CRT_VERT%2C%20fragmentShader%3A%20CRT_FRAG%2C%20toneMapped%3A%20false%20%7D)%3B%0A%20%20const%20geo%20%3D%20tubeGeometry(sc.w%2C%20sc.h%2C%20sc.bulge)%2C%20face%20%3D%20new%20THREE.Group()%3B%0A%20%20face.add(mesh(geo%2C%20tube%2C%20sc.x%2C%20sc.y%2C%20sc.z%20%2B%200.0015)%2C%20mesh(geo.clone()%2C%20finish.glass(0.45)%2C%20sc.x%2C%20sc.y%2C%20sc.z%20%2B%200.003))%3B%0A%20%20const%20glow%20%3D%20new%20THREE.PointLight(0xc4d6ff%2C%200%2C%201.4%2C%202)%3B%20glow.position.set(sc.x%2C%20sc.y%2C%20sc.z%20%2B%200.16)%3B%20face.add(glow)%3B%0A%20%20m.done.then(()%20%3D%3E%20%7B%20const%20k%20%3D%20m.size.scale%3B%20face.scale.setScalar(k)%3B%20face.position.y%20%3D%20m.group.children%5B0%5D.position.y%3B%20%7D)%3B%0A%20%20m.group.add(face)%3B%0A%20%20let%20burst%20%3D%201%2C%20video%20%3D%20null%3B%0A%20%20const%20show%20%3D%20(tex%2C%20aspect)%20%3D%3E%20%7B%20u.map.value%20%3D%20tex%3B%20u.hasMap.value%20%3D%20tex%20%3F%201%20%3A%200%3B%20u.aspect.value%20%3D%20aspect%20%7C%7C%20(tex%20%26%26%20tex.userData.aspect)%20%7C%7C%204%20%2F%203%3B%20video%20%3D%20tex%20%26%26%20tex.userData.video%20%3F%20tex.userData.video%20%3A%20null%3B%20burst%20%3D%201%3B%20%7D%3B%0A%20%20const%20tick%20%3D%20(dt)%20%3D%3E%20%7B%20u.time.value%20%2B%3D%20dt%3B%20burst%20%3D%20Math.max(0%2C%20burst%20-%20dt%20*%202.4)%3B%20u.noise.value%20%3D%200.03%20%2B%20burst%20*%20burst%20*%200.97%3B%20glow.intensity%20%3D%20(u.hasMap.value%20*%200.9%20%2B%20burst%20*%200.6)%20*%20(0.94%20%2B%200.06%20*%20Math.sin(u.time.value%20*%20113))%3B%20return%20burst%20%2B%20(video%20%26%26%20!video.paused%20%3F%201%20%3A%200)%3B%20%7D%3B%0A%20%20return%20%7B%20group%3A%20m.group%2C%20screen%3A%20tube%2C%20show%2C%20tick%2C%20size%3A%20m.size%2C%20done%3A%20m.done%20%7D%3B%0A%7D%0Aexport%20function%20crt(%7B%20width%20%3D%202%2C%20cabinet%2C%20antenna%20%3D%20false%2C%20scan%2C%20screen%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(scan%20%26%26%20screen)%20return%20scannedCrt(%7B%20width%2C%20scan%2C%20screen%20%7D)%3B%0A%20%20const%20W%20%3D%20width%2C%20H%20%3D%20W%20*%200.72%2C%20D%20%3D%20W%20*%200.9%2C%20sw%20%3D%20W%20*%200.56%2C%20sh%20%3D%20sw%20*%200.76%2C%20sx%20%3D%20-W%20*%200.12%2C%20front%20%3D%20D%20%2F%202%20%2B%20D%20*%200.0%3B%0A%20%20const%20u%20%3D%20%7B%20map%3A%20%7B%20value%3A%20null%20%7D%2C%20hasMap%3A%20%7B%20value%3A%200%20%7D%2C%20aspect%3A%20%7B%20value%3A%204%20%2F%203%20%7D%2C%20screenAspect%3A%20%7B%20value%3A%20sw%20%2F%20sh%20%7D%2C%20time%3A%20%7B%20value%3A%200%20%7D%2C%20noise%3A%20%7B%20value%3A%201%20%7D%2C%20on%3A%20%7B%20value%3A%201%20%7D%20%7D%3B%0A%20%20const%20tubeMat%20%3D%20new%20THREE.ShaderMaterial(%7B%20uniforms%3A%20u%2C%20vertexShader%3A%20CRT_VERT%2C%20fragmentShader%3A%20CRT_FRAG%2C%20toneMapped%3A%20false%20%7D)%3B%0A%20%20const%20tube%20%3D%20tubeGeometry(sw%2C%20sh%2C%20W%20*%200.026)%2C%20face%20%3D%20front%20-%20W%20*%200.006%3B%0A%20%20const%20g%20%3D%20group(crtCabinet(W%2C%20H%2C%20D%2C%20cabinet)%2C%20crtFace(%7B%20W%2C%20H%2C%20sw%2C%20sh%2C%20sx%2C%20front%20%7D)%2C%20mesh(tube%2C%20tubeMat%2C%20sx%2C%20H%20*%200.03%2C%20face)%2C%20mesh(tube.clone()%2C%20finish.glass(0.6)%2C%20sx%2C%20H%20*%200.03%2C%20face%20%2B%20W%20*%200.006))%3B%0A%20%20if%20(antenna)%20g.add(crtAntenna(W%2C%20H))%3B%0A%20%20%2F%2F%20The%20picture%20lights%20the%20room%3A%20a%20soft%20cool%20glow%20in%20front%20of%20the%20tube%20that%20flickers%20with%20it.%0A%20%20const%20glow%20%3D%20new%20THREE.PointLight(0xc4d6ff%2C%200%2C%20W%20*%203.2%2C%202)%3B%20glow.position.set(sx%2C%20H%20*%200.03%2C%20front%20%2B%20W%20*%200.35)%3B%20g.add(glow)%3B%0A%20%20let%20burst%20%3D%201%2C%20video%20%3D%20null%3B%0A%20%20const%20show%20%3D%20(tex%2C%20aspect)%20%3D%3E%20%7B%20u.map.value%20%3D%20tex%3B%20u.hasMap.value%20%3D%20tex%20%3F%201%20%3A%200%3B%20u.aspect.value%20%3D%20aspect%20%7C%7C%20(tex%20%26%26%20tex.userData.aspect)%20%7C%7C%204%20%2F%203%3B%20video%20%3D%20tex%20%26%26%20tex.userData.video%20%3F%20tex.userData.video%20%3A%20null%3B%20burst%20%3D%201%3B%20%7D%3B%0A%20%20const%20tick%20%3D%20(dt)%20%3D%3E%20%7B%20u.time.value%20%2B%3D%20dt%3B%20burst%20%3D%20Math.max(0%2C%20burst%20-%20dt%20*%202.4)%3B%20u.noise.value%20%3D%200.03%20%2B%20burst%20*%20burst%20*%200.97%3B%20glow.intensity%20%3D%20(u.hasMap.value%20*%200.9%20%2B%20burst%20*%200.6)%20*%20W%20*%20(0.94%20%2B%200.06%20*%20Math.sin(u.time.value%20*%20113))%3B%20return%20burst%20%2B%20(video%20%26%26%20!video.paused%20%3F%201%20%3A%200)%3B%20%7D%3B%0A%20%20return%20%7B%20group%3A%20g%2C%20screen%3A%20tubeMat%2C%20show%2C%20tick%2C%20size%3A%20%7B%20width%3A%20W%2C%20height%3A%20H%2C%20depth%3A%20D%20%7D%20%7D%3B%0A%7D%0A%0A%2F%2F%20Football%20panels%3A%20every%20point%20on%20a%20sphere%20belongs%20to%20the%20nearest%20of%20the%2032%0A%2F%2F%20faces%20of%20a%20truncated%20icosahedron%20(12%20pentagons%2C%2020%20hexagons%3B%20pentagons%20are%0A%2F%2F%20weighted%20down%2C%20since%20they%20are%20the%20smaller%20faces).%20Returns%0A%2F%2F%20%7B%20map%2C%20bump%20%7D%20with%20dark%20pentagons%2C%20light%20hexagons%20and%20stitched%20seams%20in%20the%0A%2F%2F%20bump%2C%20for%20a%20ball%2C%20a%20Ballon%20d'Or%20or%20anything%20panelled%20like%20one.%0Afunction%20ballCentres()%20%7B%0A%20%20const%20f%20%3D%20(1%20%2B%20Math.sqrt(5))%20%2F%202%2C%20cyc%20%3D%20(a%2C%20b%2C%20c)%20%3D%3E%20%5B%5Ba%2C%20b%2C%20c%5D%2C%20%5Bb%2C%20c%2C%20a%5D%2C%20%5Bc%2C%20a%2C%20b%5D%5D%2C%20pent%20%3D%20%5B%5D%2C%20hex%20%3D%20%5B%5D%3B%0A%20%20for%20(const%20s1%20of%20%5B1%2C%20-1%5D)%20for%20(const%20s2%20of%20%5B1%2C%20-1%5D)%20pent.push(...cyc(0%2C%20s1%2C%20s2%20*%20f).map((v)%20%3D%3E%20new%20THREE.Vector3(...v).normalize()))%3B%0A%20%20for%20(const%20a%20of%20%5B1%2C%20-1%5D)%20for%20(const%20b%20of%20%5B1%2C%20-1%5D)%20for%20(const%20c%20of%20%5B1%2C%20-1%5D)%20hex.push(new%20THREE.Vector3(a%2C%20b%2C%20c).normalize())%3B%0A%20%20for%20(const%20s1%20of%20%5B1%2C%20-1%5D)%20for%20(const%20s2%20of%20%5B1%2C%20-1%5D)%20hex.push(...cyc(0%2C%20s1%20%2F%20f%2C%20s2%20*%20f).map((v)%20%3D%3E%20new%20THREE.Vector3(...v).normalize()))%3B%0A%20%20return%20%7B%20pent%2C%20hex%20%7D%3B%0A%7D%0Atexture.panels%20%3D%20once(()%20%3D%3E%20%7B%0A%20%20const%20%7B%20pent%2C%20hex%20%7D%20%3D%20ballCentres()%2C%20all%20%3D%20pent.concat(hex)%2C%20n%20%3D%20768%2C%20d%20%3D%20new%20THREE.Vector3()%3B%0A%20%20const%20mapC%20%3D%20document.createElement(%22canvas%22)%2C%20bumpC%20%3D%20document.createElement(%22canvas%22)%3B%0A%20%20mapC.width%20%3D%20mapC.height%20%3D%20bumpC.width%20%3D%20bumpC.height%20%3D%20n%3B%0A%20%20const%20mg%20%3D%20mapC.getContext(%222d%22)%2C%20bg%20%3D%20bumpC.getContext(%222d%22)%2C%20mi%20%3D%20mg.createImageData(n%2C%20n)%2C%20bi2%20%3D%20bg.createImageData(n%2C%20n)%3B%0A%20%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%3B%20y%2B%2B)%20%7B%0A%20%20%20%20const%20th%20%3D%20((y%20%2B%200.5)%20%2F%20n)%20*%20Math.PI%2C%20sn%20%3D%20Math.sin(th)%2C%20cs%20%3D%20Math.cos(th)%3B%0A%20%20%20%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%2B%2B)%20%7B%0A%20%20%20%20%20%20const%20ph%20%3D%20((x%20%2B%200.5)%20%2F%20n)%20*%20Math.PI%20*%202%3B%20d.set(-Math.cos(ph)%20*%20sn%2C%20cs%2C%20Math.sin(ph)%20*%20sn)%3B%0A%20%20%20%20%20%20let%20b1%20%3D%20-2%2C%20b2%20%3D%20-2%2C%20bi%20%3D%200%3B%0A%20%20%20%20%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20all.length%3B%20i%2B%2B)%20%7B%20const%20v%20%3D%20all%5Bi%5D.dot(d)%20-%20(i%20%3C%2012%20%3F%200.032%20%3A%200)%3B%20if%20(v%20%3E%20b1)%20%7B%20b2%20%3D%20b1%3B%20b1%20%3D%20v%3B%20bi%20%3D%20i%3B%20%7D%20else%20if%20(v%20%3E%20b2)%20b2%20%3D%20v%3B%20%7D%0A%20%20%20%20%20%20const%20edge%20%3D%20Math.min(1%2C%20(b1%20-%20b2)%20%2F%200.012)%2C%20k%20%3D%20(y%20*%20n%20%2B%20x)%20*%204%2C%20sv%20%3D%20255%20*%20Math.pow(edge%2C%200.6)%2C%20cv%20%3D%20(bi%20%3C%2012%20%3F%2022%20%3A%20238)%20*%20(0.25%20%2B%200.75%20*%20edge)%3B%0A%20%20%20%20%20%20mi.data%5Bk%5D%20%3D%20mi.data%5Bk%20%2B%201%5D%20%3D%20mi.data%5Bk%20%2B%202%5D%20%3D%20cv%3B%20mi.data%5Bk%20%2B%203%5D%20%3D%20255%3B%0A%20%20%20%20%20%20bi2.data%5Bk%5D%20%3D%20bi2.data%5Bk%20%2B%201%5D%20%3D%20bi2.data%5Bk%20%2B%202%5D%20%3D%20sv%3B%20bi2.data%5Bk%20%2B%203%5D%20%3D%20255%3B%0A%20%20%20%20%7D%0A%20%20%7D%0A%20%20mg.putImageData(mi%2C%200%2C%200)%3B%20bg.putImageData(bi2%2C%200%2C%200)%3B%0A%20%20const%20map%20%3D%20new%20THREE.CanvasTexture(mapC)%2C%20bump%20%3D%20new%20THREE.CanvasTexture(bumpC)%3B%0A%20%20map.colorSpace%20%3D%20THREE.SRGBColorSpace%3B%20map.anisotropy%20%3D%20bump.anisotropy%20%3D%208%3B%0A%20%20return%20%7B%20map%2C%20bump%20%7D%3B%0A%7D)%3B%0A%2F%2F%20A%20real-looking%20match%20ball%3A%20panels%2C%20seams%20and%20a%20slightly%20glossy%20coating.%0Aexport%20function%20ball(r%20%3D%200.11)%20%7B%0A%20%20const%20p%20%3D%20texture.panels()%3B%0A%20%20return%20mesh(new%20THREE.SphereGeometry(r%2C%2096%2C%2064)%2C%20phys(%7B%20map%3A%20p.map%2C%20bumpMap%3A%20p.bump%2C%20bumpScale%3A%203%2C%20roughness%3A%200.42%2C%20clearcoat%3A%200.55%2C%20clearcoatRoughness%3A%200.3%2C%20metalness%3A%200%20%7D))%3B%0A%7D%0A%2F%2F%20A%20framed%20picture%20for%20walls%20and%20shelves%3A%20a%20moulding%20(material%20edge)%2C%20a%0A%2F%2F%20mount%20colour%2C%20the%20image%20fitted%20inside%20and%20a%20sheet%20of%20glass%20over%20it.%0Aexport%20function%20frame(%7B%20image%2C%20w%20%3D%201%2C%20h%20%3D%201.3%2C%20depth%20%3D%200.05%2C%20edge%2C%20mount%20%3D%20%22%23f1ece3%22%2C%20pad%20%3D%200.12%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20ring%20%3D%20shape.cut(shape.rounded(w%2C%20h%2C%200.01)%2C%20w%20*%200.86%2C%20h%20-%20w%20*%200.14%2C%200.004)%3B%0A%20%20const%20moulding%20%3D%20mesh(shape.extrude(ring%2C%20depth%2C%200.012)%2C%20edge%20%7C%7C%20finish.gilt(0xc9a24b))%3B%0A%20%20const%20art%20%3D%20std(%7B%20color%3A%200xffffff%2C%20roughness%3A%200.6%20%7D)%3B%0A%20%20const%20pic%20%3D%20mesh(plateGeometry(w%20*%200.86%2C%20h%20-%20w%20*%200.14%2C%200.002)%2C%20art%2C%200%2C%200%2C%20-depth%20*%200.2)%3B%0A%20%20const%20glass%20%3D%20mesh(plateGeometry(w%20*%200.86%2C%20h%20-%20w%20*%200.14%2C%200.002)%2C%20finish.glass(0.3)%2C%200%2C%200%2C%20depth%20*%200.1)%3B%0A%20%20const%20done%20%3D%20!image%20%3F%20Promise.resolve()%20%3A%20new%20Promise((res)%20%3D%3E%20%7B%20const%20img%20%3D%20new%20Image()%3B%20img.onload%20%3D%20()%20%3D%3E%20%7B%20art.map%20%3D%20printCentred(img%2C%20%7B%20face%3A%20mount%2C%20pad%2C%20w%3A%20w%20*%200.86%2C%20h%3A%20h%20-%20w%20*%200.14%20%7D)%3B%20art.needsUpdate%20%3D%20true%3B%20res()%3B%20%7D%3B%20img.onerror%20%3D%20()%20%3D%3E%20res()%3B%20img.src%20%3D%20image%3B%20%7D)%3B%0A%20%20return%20%7B%20group%3A%20group(moulding%2C%20pic%2C%20glass)%2C%20done%20%7D%3B%0A%7D%0A%0A%2F%2F%20Turns%20an%20object%20about%20its%20vertical%20axis%20by%20hand%3A%20drag%20it%2C%20or%20swipe%20two%0A%2F%2F%20fingers%20left%20and%20right%20on%20a%20trackpad%20over%20el.%20It%20keeps%20a%20slow%20idle%20turn%0A%2F%2F%20(auto%2C%20radians%20a%20second)%20and%20coasts%20to%20rest.%20Returns%20tick(dt)%20for%20live()%2C%0A%2F%2F%20which%20returns%20energy%20while%20it%20moves.%0Aexport%20function%20turntable(st%2C%20object%2C%20el%2C%20%7B%20auto%20%3D%200.15%2C%20tilt%20%3D%200.12%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20s%20%3D%20%7B%20v%3A%200%2C%20down%3A%20null%2C%20hover%3A%200%20%7D%3B%0A%20%20el.addEventListener(%22pointerdown%22%2C%20(e)%20%3D%3E%20%7B%20s.down%20%3D%20e.clientX%3B%20el.setPointerCapture%3F.(e.pointerId)%3B%20%7D)%3B%0A%20%20el.addEventListener(%22pointermove%22%2C%20(e)%20%3D%3E%20%7B%20if%20(s.down%20!%3D%3D%20null)%20%7B%20s.v%20%3D%20(e.clientX%20-%20s.down)%20*%200.012%3B%20object.rotation.y%20%2B%3D%20s.v%3B%20s.down%20%3D%20e.clientX%3B%20st.request()%3B%20%7D%20s.hover%20%3D%20((e.clientY%20-%20el.getBoundingClientRect().top)%20%2F%20el.clientHeight%20-%200.5)%20*%20tilt%3B%20%7D)%3B%0A%20%20el.addEventListener(%22pointerup%22%2C%20()%20%3D%3E%20%7B%20s.down%20%3D%20null%3B%20%7D)%3B%0A%20%20el.addEventListener(%22wheel%22%2C%20(e)%20%3D%3E%20%7B%20if%20(Math.abs(e.deltaX)%20%3C%3D%20Math.abs(e.deltaY))%20return%3B%20e.preventDefault()%3B%20s.v%20%3D%20-e.deltaX%20*%200.004%3B%20%7D%2C%20%7B%20passive%3A%20false%20%7D)%3B%0A%20%20return%20(dt)%20%3D%3E%20%7B%0A%20%20%20%20if%20(s.down%20%3D%3D%3D%20null)%20%7B%20object.rotation.y%20%2B%3D%20s.v%20%2B%20auto%20*%20dt%3B%20s.v%20*%3D%20Math.pow(0.04%2C%20dt)%3B%20%7D%0A%20%20%20%20object.rotation.x%20%2B%3D%20(s.hover%20-%20object.rotation.x)%20*%20Math.min(1%2C%20dt%20*%204)%3B%0A%20%20%20%20return%20Math.abs(s.v)%20%2B%20(auto%20%3F%200.03%20%3A%200)%3B%0A%20%20%7D%3B%0A%7D%0A%0A%2F%2F%20Fades%20materials%20toward%20invisible%20(amount%200%20to%201)%20from%20their%20own%20opacity.%0Aexport%20function%20fade(materials%2C%20amount)%20%7B%0A%20%20for%20(const%20m%20of%20materials)%20%7B%0A%20%20%20%20if%20(m.userData.base%20%3D%3D%3D%20undefined)%20m.userData.base%20%3D%20m.opacity%3B%0A%20%20%20%20m.opacity%20%3D%20m.userData.base%20*%20(1%20-%20amount)%3B%0A%20%20%20%20m.depthWrite%20%3D%20m.userData.base%20%3E%3D%201%20%26%26%20amount%20%3C%200.5%3B%0A%20%20%7D%0A%7D%0A%0A%2F%2F%20Geometry%20with%20real%20edges%3A%20every%20extrusion%20gets%20a%20flat%20polished%20chamfer.%0Aexport%20const%20shape%20%3D%20%7B%0A%20%20polygon(sides%2C%20r%2C%20rot%20%3D%20Math.PI%20%2F%20sides)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%3B%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20sides%3B%20i%2B%2B)%20%7B%20const%20a%20%3D%20rot%20%2B%20(i%20*%20Math.PI%20*%202)%20%2F%20sides%3B%20s%5Bi%20%3F%20%22lineTo%22%20%3A%20%22moveTo%22%5D(Math.cos(a)%20*%20r%2C%20Math.sin(a)%20*%20r)%3B%20%7D%20return%20s%3B%20%7D%2C%0A%20%20points(list)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%3B%20list.forEach((%5Bx%2C%20y%5D%2C%20i)%20%3D%3E%20s%5Bi%20%3F%20%22lineTo%22%20%3A%20%22moveTo%22%5D(x%2C%20y))%3B%20return%20s%3B%20%7D%2C%0A%20%20rounded(w%2C%20h%2C%20r)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%2C%20x%20%3D%20w%20%2F%202%2C%20y%20%3D%20h%20%2F%202%3B%20s.moveTo(-x%20%2B%20r%2C%20-y)%3B%20s.lineTo(x%20-%20r%2C%20-y)%3B%20s.absarc(x%20-%20r%2C%20-y%20%2B%20r%2C%20r%2C%20-Math.PI%20%2F%202%2C%200)%3B%20s.lineTo(x%2C%20y%20-%20r)%3B%20s.absarc(x%20-%20r%2C%20y%20-%20r%2C%20r%2C%200%2C%20Math.PI%20%2F%202)%3B%20s.lineTo(-x%20%2B%20r%2C%20y)%3B%20s.absarc(-x%20%2B%20r%2C%20y%20-%20r%2C%20r%2C%20Math.PI%20%2F%202%2C%20Math.PI)%3B%20s.lineTo(-x%2C%20-y%20%2B%20r)%3B%20s.absarc(-x%20%2B%20r%2C%20-y%20%2B%20r%2C%20r%2C%20Math.PI%2C%20Math.PI%20*%201.5)%3B%20return%20s%3B%20%7D%2C%0A%20%20%2F%2F%20A%20rounded-rectangle%20opening%2C%20for%20trays%2C%20frames%20and%20bezels.%0A%20%20cut(s%2C%20w%2C%20h%2C%20r%20%3D%200.2)%20%7B%20s.holes.push(this.rounded(w%2C%20h%2C%20r))%3B%20return%20s%3B%20%7D%2C%0A%20%20%2F%2F%20Rounded%20rectangular%20openings%20at%20%5Bx%2C%20y%2C%20w%2C%20h%5D%3A%20switch%20plates%2C%20grilles%2C%20vents.%0A%20%20slots(s%2C%20list%2C%20r%20%3D%200.04)%20%7B%20for%20(const%20%5Bx%2C%20y%2C%20w%2C%20h%5D%20of%20list)%20%7B%20const%20p%20%3D%20new%20THREE.Path()%2C%20a%20%3D%20w%20%2F%202%2C%20b%20%3D%20h%20%2F%202%2C%20q%20%3D%20Math.min(r%2C%20a%2C%20b)%3B%20p.moveTo(x%20-%20a%20%2B%20q%2C%20y%20-%20b)%3B%20p.lineTo(x%20%2B%20a%20-%20q%2C%20y%20-%20b)%3B%20p.absarc(x%20%2B%20a%20-%20q%2C%20y%20-%20b%20%2B%20q%2C%20q%2C%20-Math.PI%20%2F%202%2C%200)%3B%20p.lineTo(x%20%2B%20a%2C%20y%20%2B%20b%20-%20q)%3B%20p.absarc(x%20%2B%20a%20-%20q%2C%20y%20%2B%20b%20-%20q%2C%20q%2C%200%2C%20Math.PI%20%2F%202)%3B%20p.lineTo(x%20-%20a%20%2B%20q%2C%20y%20%2B%20b)%3B%20p.absarc(x%20-%20a%20%2B%20q%2C%20y%20%2B%20b%20-%20q%2C%20q%2C%20Math.PI%20%2F%202%2C%20Math.PI)%3B%20p.lineTo(x%20-%20a%2C%20y%20-%20b%20%2B%20q)%3B%20p.absarc(x%20-%20a%20%2B%20q%2C%20y%20-%20b%20%2B%20q%2C%20q%2C%20Math.PI%2C%20Math.PI%20*%201.5)%3B%20s.holes.push(p)%3B%20%7D%20return%20s%3B%20%7D%2C%0A%20%20hole(s%2C%20r%2C%20x%20%3D%200%2C%20y%20%3D%200)%20%7B%20const%20h%20%3D%20new%20THREE.Path()%3B%20h.absarc(x%2C%20y%2C%20r%2C%200%2C%20Math.PI%20*%202%2C%20true)%3B%20s.holes.push(h)%3B%20return%20s%3B%20%7D%2C%0A%20%20%2F%2F%20Bevels%20of%200.05%20and%20up%20are%20rounded%20fillets%20that%20catch%20a%20highlight%3B%20smaller%20ones%20are%20crisp%20chamfers.%0A%20%20extrude%3A%20(s%2C%20depth%2C%20bevel%20%3D%200.03)%20%3D%3E%20new%20THREE.ExtrudeGeometry(s%2C%20%7B%20depth%2C%20bevelEnabled%3A%20bevel%20%3E%200%2C%20bevelThickness%3A%20bevel%2C%20bevelSize%3A%20bevel%2C%20bevelSegments%3A%20bevel%20%3E%3D%200.05%20%3F%206%20%3A%202%2C%20curveSegments%3A%2096%20%7D).translate(0%2C%200%2C%20-depth%20%2F%202)%2C%0A%20%20%2F%2F%20A%20sculpted%20keycap%20or%20button%3A%20a%20rounded%20block%20whose%20top%20is%20narrower%20than%20its%0A%20%20%2F%2F%20base.%20w%20by%20d%20footprint%2C%20h%20tall%2C%20origin%20at%20the%20centre%2C%20top%20toward%20%2Bz.%0A%20%20%2F%2F%20The%20top%20is%20dished%20like%20a%20real%20keycap%20(dish%20is%20its%20depth).%0A%20%20cap(w%2C%20d%2C%20h%2C%20%7B%20taper%20%3D%200.84%2C%20radius%20%3D%200.1%2C%20dish%20%3D%200.025%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20%20%20const%20g%20%3D%20new%20RoundedBoxGeometry(w%2C%20d%2C%20h%2C%205%2C%20Math.min(radius%2C%20w%20%2F%202%2C%20d%20%2F%202%2C%20h%20%2F%202))%2C%20p%20%3D%20g.attributes.position%2C%20n%20%3D%20g.attributes.normal%2C%20half%20%3D%20(w%20*%20taper)%20%2F%202%3B%0A%20%20%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20p.count%3B%20i%2B%2B)%20%7B%0A%20%20%20%20%20%20const%20t%20%3D%20(p.getZ(i)%20%2B%20h%20%2F%202)%20%2F%20h%2C%20x%20%3D%20p.getX(i)%20*%20(1%20-%20(1%20-%20taper)%20*%20t)%3B%0A%20%20%20%20%20%20p.setX(i%2C%20x)%3B%20p.setY(i%2C%20p.getY(i)%20*%20(1%20-%20(1%20-%20taper)%20*%200.6%20*%20t))%3B%0A%20%20%20%20%20%20if%20(t%20%3E%200.97%20%26%26%20Math.abs(x)%20%3C%20half)%20%7B%0A%20%20%20%20%20%20%20%20p.setZ(i%2C%20p.getZ(i)%20-%20dish%20*%20(1%20-%20(x%20%2F%20half)%20**%202))%3B%0A%20%20%20%20%20%20%20%20if%20(n.getZ(i)%20%3E%200.99)%20%7B%20const%20sx%20%3D%20(2%20*%20dish%20*%20x)%20%2F%20(half%20*%20half)%2C%20l%20%3D%20Math.hypot(sx%2C%201)%3B%20n.setXYZ(i%2C%20sx%20%2F%20l%2C%200%2C%201%20%2F%20l)%3B%20%7D%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%20%20%20%20return%20g%3B%0A%20%20%7D%2C%0A%20%20disc%3A%20(r%2C%20h%2C%20seg%20%3D%2096)%20%3D%3E%20new%20THREE.CylinderGeometry(r%2C%20r%2C%20h%2C%20seg).rotateX(Math.PI%20%2F%202)%2C%0A%20%20box%3A%20(w%2C%20h%2C%20d%2C%20r%20%3D%200.02)%20%3D%3E%20new%20RoundedBoxGeometry(w%2C%20h%2C%20d%2C%202%2C%20Math.min(r%2C%20w%20%2F%202%2C%20h%20%2F%202%2C%20d%20%2F%202))%2C%0A%20%20lathe%3A%20(profile%2C%20seg%20%3D%2096)%20%3D%3E%20new%20THREE.LatheGeometry(profile.map((%5Br%2C%20y%5D)%20%3D%3E%20new%20THREE.Vector2(r%2C%20y))%2C%20seg).rotateX(Math.PI%20%2F%202)%2C%0A%7D%3B%0A%0A%2F%2F%20Extruded%20shapes%20take%20%5BfaceMaterial%2C%20sideMaterial%5D%3A%20a%20brushed%20face%20with%20a%0A%2F%2F%20polished%20chamfer%20is%20finish.brushed()%20and%20finish.polished().%0Aexport%20function%20mesh(geo%2C%20mat%2C%20x%20%3D%200%2C%20y%20%3D%200%2C%20z%20%3D%200)%20%7B%20const%20m%20%3D%20new%20THREE.Mesh(geo%2C%20mat)%3B%20m.position.set(x%2C%20y%2C%20z)%3B%20return%20m%3B%20%7D%0Aexport%20function%20group(...kids)%20%7B%20const%20g%20%3D%20new%20THREE.Group()%3B%20kids.forEach((k)%20%3D%3E%20g.add(k))%3B%20return%20g%3B%20%7D%0A%2F%2F%20One%20draw%20call%20for%20n%20copies%3B%20place(obj%2C%20i)%20sets%20each%20copy's%20transform.%0Aexport%20function%20many(geo%2C%20mat%2C%20n%2C%20place)%20%7B%0A%20%20const%20im%20%3D%20new%20THREE.InstancedMesh(geo%2C%20mat%2C%20n)%2C%20t%20%3D%20new%20THREE.Object3D()%3B%0A%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20n%3B%20i%2B%2B)%20%7B%20t.position.set(0%2C%200%2C%200)%3B%20t.rotation.set(0%2C%200%2C%200)%3B%20t.scale.set(1%2C%201%2C%201)%3B%20place(t%2C%20i)%3B%20t.updateMatrix()%3B%20im.setMatrixAt(i%2C%20t.matrix)%3B%20%7D%0A%20%20return%20im%3B%0A%7D%0A%2F%2F%20Placement%20for%20many()%3A%20n%20copies%20on%20a%20circle%20of%20radius%20r%20at%20depth%20z.%0Aexport%20const%20around%20%3D%20(n%2C%20r%2C%20z%20%3D%200%2C%20offset%20%3D%200)%20%3D%3E%20(t%2C%20i)%20%3D%3E%20%7B%20const%20a%20%3D%20offset%20%2B%20(i%20*%20Math.PI%20*%202)%20%2F%20n%3B%20t.position.set(Math.cos(a)%20*%20r%2C%20Math.sin(a)%20*%20r%2C%20z)%3B%20t.rotation.z%20%3D%20a%3B%20%7D%3B%0A%0A%2F%2F%20Bursts%20parts%20apart%20in%20sequence.%20parts%3A%20%5B%7B%20obj%2C%20to%3A%20%5Bx%2C%20y%2C%20z%5D%2C%20spin%3A%20%5Bx%2C%20y%2C%20z%5D%20%7D%5D%2C%0A%2F%2F%20outermost%20first.%20Returns%20explode(t)%20for%20t%20from%200%20(assembled)%20to%201%20(apart).%0Aexport%20function%20exploder(parts%2C%20%7B%20stagger%20%3D%200.08%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20gap%20%3D%20parts.length%20%3E%201%20%3F%20Math.min(stagger%2C%200.6%20%2F%20(parts.length%20-%201))%20%3A%200%3B%0A%20%20const%20span%20%3D%201%20-%20gap%20*%20(parts.length%20-%201)%3B%0A%20%20for%20(const%20p%20of%20parts)%20%7B%20p.home%20%3D%20p.obj.position.clone()%3B%20p.turn%20%3D%20p.obj.rotation.clone()%3B%20p.spin%20%3D%20p.spin%20%7C%7C%20%5B0%2C%200%2C%200%5D%3B%20%7D%0A%20%20return%20(t)%20%3D%3E%20parts.forEach((p%2C%20i)%20%3D%3E%20%7B%0A%20%20%20%20const%20k%20%3D%20ease.smooth(i%20*%20gap%2C%20i%20*%20gap%20%2B%20span%2C%20t)%3B%0A%20%20%20%20p.obj.position.set(p.home.x%20%2B%20p.to%5B0%5D%20*%20k%2C%20p.home.y%20%2B%20p.to%5B1%5D%20*%20k%2C%20p.home.z%20%2B%20p.to%5B2%5D%20*%20k)%3B%0A%20%20%20%20p.obj.rotation.set(p.turn.x%20%2B%20p.spin%5B0%5D%20*%20k%2C%20p.turn.y%20%2B%20p.spin%5B1%5D%20*%20k%2C%20p.turn.z%20%2B%20p.spin%5B2%5D%20*%20k)%3B%0A%20%20%7D)%3B%0A%7D%0A%0A%2F%2F%20Where%20each%20label%20and%20leader%20line%20goes.%20boxes%3A%20each%20part's%20screen%20box%20in%20px.%0A%2F%2F%20Labels%20sit%20in%20two%20columns%20OUTSIDE%20the%20whole%20object's%20silhouette%2C%20and%20each%0A%2F%2F%20leader%20line%20starts%20on%20its%20part's%20own%20outer%20edge%2C%20so%20a%20label%20or%20a%20line%20never%0A%2F%2F%20covers%20the%20product.%20Parts%20left%20of%20centre%20go%20left%2C%20right%20of%20centre%20go%20right%2C%0A%2F%2F%20and%20stacked%20parts%20alternate.%20Pure%20maths%2C%20no%20DOM.%0Aexport%20function%20placeCallouts(boxes%2C%20width%2C%20height%2C%20%7B%20gap%20%3D%200.04%2C%20margin%20%3D%2024%2C%20spacing%20%3D%2048%2C%20room%20%3D%20190%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20x0%20%3D%20Math.min(...boxes.map((b)%20%3D%3E%20b.minX))%2C%20x1%20%3D%20Math.max(...boxes.map((b)%20%3D%3E%20b.maxX))%2C%20mid%20%3D%20(x0%20%2B%20x1)%20%2F%202%3B%0A%20%20%2F%2F%20A%20side%20with%20less%20than%20190px%20before%20the%20screen%20edge%20cannot%20hold%20a%20label%3A%20use%20the%20other%20side.%0A%20%20const%20roomL%20%3D%20x0%20-%20width%20*%20gap%2C%20roomR%20%3D%20width%20-%20(x1%20%2B%20width%20*%20gap)%2C%20only%20%3D%20roomL%20%3C%20room%20%26%26%20roomR%20%3E%3D%20room%20%3F%20%22right%22%20%3A%20roomR%20%3C%20room%20%26%26%20roomL%20%3E%3D%20room%20%3F%20%22left%22%20%3A%20null%3B%0A%20%20const%20spots%20%3D%20boxes.map((b%2C%20i)%20%3D%3E%20%7B%0A%20%20%20%20const%20cx%20%3D%20(b.minX%20%2B%20b.maxX)%20%2F%202%2C%20stacked%20%3D%20Math.abs(cx%20-%20mid)%20%3C%20(x1%20-%20x0)%20*%200.08%3B%0A%20%20%20%20const%20side%20%3D%20only%20%3F%3F%20(stacked%20%3F%20(i%20%25%202%20%3F%20%22right%22%20%3A%20%22left%22)%20%3A%20cx%20%3C%20mid%20%3F%20%22left%22%20%3A%20%22right%22)%3B%0A%20%20%20%20return%20%7B%20i%2C%20side%2C%20ax%3A%20side%20%3D%3D%3D%20%22left%22%20%3F%20b.minX%20%3A%20b.maxX%2C%20ay%3A%20(b.minY%20%2B%20b.maxY)%20%2F%202%20%7D%3B%0A%20%20%7D)%3B%0A%20%20const%20colL%20%3D%20Math.max(margin%2C%20x0%20-%20width%20*%20gap)%2C%20colR%20%3D%20Math.min(width%20-%20margin%2C%20x1%20%2B%20width%20*%20gap)%3B%0A%20%20for%20(const%20side%20of%20%5B%22left%22%2C%20%22right%22%5D)%20%7B%0A%20%20%20%20const%20col%20%3D%20spots.filter((o)%20%3D%3E%20o.side%20%3D%3D%3D%20side).sort((p%2C%20q)%20%3D%3E%20p.ay%20-%20q.ay)%3B%0A%20%20%20%20let%20prev%20%3D%20margin%20-%20spacing%3B%0A%20%20%20%20for%20(const%20o%20of%20col)%20%7B%20o.lx%20%3D%20side%20%3D%3D%3D%20%22left%22%20%3F%20colL%20%3A%20colR%3B%20o.ly%20%3D%20Math.max(o.ay%2C%20prev%20%2B%20spacing)%3B%20prev%20%3D%20o.ly%3B%20%7D%0A%20%20%20%20const%20over%20%3D%20prev%20-%20(height%20-%20margin)%3B%0A%20%20%20%20if%20(over%20%3E%200)%20for%20(const%20o%20of%20col)%20o.ly%20-%3D%20over%3B%0A%20%20%7D%0A%20%20return%20spots%3B%0A%7D%0A%0A%2F%2F%20Numbered%20labels%20tied%20to%20parts%20by%20leader%20lines%2C%20always%20outside%20the%20product.%0A%2F%2F%20parts%3A%20the%20Object3Ds%20to%20label%3B%20labels%3A%20elements%3B%20lines%3A%20SVG%20%3Cg%3E%20elements%0A%2F%2F%20holding%20a%20%3Cline%3E%20and%20a%20%3Ccircle%3E.%20Returns%20update()%2C%20called%20from%20st.after.%0Aexport%20function%20callouts(st%2C%20parts%2C%20labels%2C%20lines%20%3D%20%5B%5D%2C%20opts%20%3D%20%7B%7D)%20%7B%0A%20%20const%20box%20%3D%20new%20THREE.Box3()%2C%20v%20%3D%20new%20THREE.Vector3()%3B%0A%20%20const%20screen%20%3D%20(obj)%20%3D%3E%20%7B%0A%20%20%20%20box.setFromObject(obj)%3B%0A%20%20%20%20const%20r%20%3D%20%7B%20minX%3A%201e9%2C%20minY%3A%201e9%2C%20maxX%3A%20-1e9%2C%20maxY%3A%20-1e9%20%7D%3B%0A%20%20%20%20for%20(let%20k%20%3D%200%3B%20k%20%3C%208%3B%20k%2B%2B)%20%7B%0A%20%20%20%20%20%20v.set(k%20%26%201%20%3F%20box.max.x%20%3A%20box.min.x%2C%20k%20%26%202%20%3F%20box.max.y%20%3A%20box.min.y%2C%20k%20%26%204%20%3F%20box.max.z%20%3A%20box.min.z).project(st.camera)%3B%0A%20%20%20%20%20%20const%20x%20%3D%20((v.x%20%2B%201)%20%2F%202)%20*%20st.width%2C%20y%20%3D%20((1%20-%20v.y)%20%2F%202)%20*%20st.height%3B%0A%20%20%20%20%20%20r.minX%20%3D%20Math.min(r.minX%2C%20x)%3B%20r.maxX%20%3D%20Math.max(r.maxX%2C%20x)%3B%20r.minY%20%3D%20Math.min(r.minY%2C%20y)%3B%20r.maxY%20%3D%20Math.max(r.maxY%2C%20y)%3B%0A%20%20%20%20%7D%0A%20%20%20%20return%20r%3B%0A%20%20%7D%3B%0A%20%20return%20()%20%3D%3E%20%7B%0A%20%20%20%20for%20(const%20o%20of%20placeCallouts(parts.map(screen)%2C%20st.width%2C%20st.height%2C%20opts))%20%7B%0A%20%20%20%20%20%20const%20el%20%3D%20labels%5Bo.i%5D%3B%0A%20%20%20%20%20%20el.dataset.side%20%3D%20o.side%3B%0A%20%20%20%20%20%20el.style.translate%20%3D%20o.side%20%3D%3D%3D%20%22left%22%20%3F%20%22-100%25%200%22%20%3A%20%220%200%22%3B%0A%20%20%20%20%20%20el.style.transform%20%3D%20%22translate(%22%20%2B%20o.lx.toFixed(1)%20%2B%20%22px%2C%20%22%20%2B%20o.ly.toFixed(1)%20%2B%20%22px)%22%3B%0A%20%20%20%20%20%20const%20g%20%3D%20lines%5Bo.i%5D%3B%0A%20%20%20%20%20%20if%20(!g)%20continue%3B%0A%20%20%20%20%20%20const%20%5Bline%2C%20dot%5D%20%3D%20g.children%3B%0A%20%20%20%20%20%20line.setAttribute(%22x1%22%2C%20o.ax)%3B%20line.setAttribute(%22y1%22%2C%20o.ay)%3B%20line.setAttribute(%22x2%22%2C%20o.lx)%3B%20line.setAttribute(%22y2%22%2C%20o.ly)%3B%0A%20%20%20%20%20%20dot.setAttribute(%22cx%22%2C%20o.ax)%3B%20dot.setAttribute(%22cy%22%2C%20o.ay)%3B%0A%20%20%20%20%7D%0A%20%20%7D%3B%0A%7D%0A%0A%2F%2F%20A%20grid%20of%20labels%20on%20one%20canvas%20(keycap%20legends%2C%20tile%20captions%2C%20badges).%0A%2F%2F%20labels%3A%20strings%2C%20or%20%5Bprimary%2C%20secondary%5D.%20color%3A%20ink.%20Returns%20the%20atlas.%0Aexport%20function%20atlas(labels%2C%20%7B%20cols%20%3D%208%2C%20cell%20%3D%20128%2C%20color%20%3D%20%22%23e9e4d6%22%2C%20font%20%3D%20%22700%2060px%20Manrope%2C%20sans-serif%22%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20rows%20%3D%20Math.ceil(labels.length%20%2F%20cols)%2C%20c%20%3D%20document.createElement(%22canvas%22)%3B%0A%20%20c.width%20%3D%20cols%20*%20cell%3B%20c.height%20%3D%20rows%20*%20cell%3B%0A%20%20const%20g%20%3D%20c.getContext(%222d%22)%3B%0A%20%20g.fillStyle%20%3D%20color%3B%20g.textAlign%20%3D%20%22center%22%3B%20g.textBaseline%20%3D%20%22middle%22%3B%0A%20%20const%20px%20%3D%20(n)%20%3D%3E%20font.replace(%2F%5Cd%2Bpx%2F%2C%20n%20%2B%20%22px%22)%3B%0A%20%20labels.forEach((l%2C%20i)%20%3D%3E%20%7B%0A%20%20%20%20const%20%5Ba%2C%20b%5D%20%3D%20Array.isArray(l)%20%3F%20l%20%3A%20%5Bl%5D%2C%20x%20%3D%20(i%20%25%20cols)%20*%20cell%20%2B%20cell%20%2F%202%2C%20y%20%3D%20Math.floor(i%20%2F%20cols)%20*%20cell%20%2B%20cell%20%2F%202%3B%0A%20%20%20%20g.font%20%3D%20px(b%20%3F%2052%20%3A%20a.length%20%3E%205%20%3F%2028%20%3A%20a.length%20%3E%203%20%3F%2034%20%3A%20a.length%20%3E%201%20%3F%2044%20%3A%2064)%3B%0A%20%20%20%20g.fillText(a%2C%20x%2C%20y%20-%20(b%20%3F%2016%20%3A%200))%3B%0A%20%20%20%20if%20(b)%20%7B%20g.font%20%3D%20px(26)%3B%20g.fillText(b%2C%20x%2C%20y%20%2B%2034)%3B%20%7D%0A%20%20%7D)%3B%0A%20%20const%20t%20%3D%20new%20THREE.CanvasTexture(c)%3B%0A%20%20t.colorSpace%20%3D%20THREE.SRGBColorSpace%3B%20t.anisotropy%20%3D%208%3B%0A%20%20return%20%7B%20texture%3A%20t%2C%20cols%2C%20rows%2C%20uv%3A%20(i)%20%3D%3E%20%5B(i%20%25%20cols)%20%2F%20cols%2C%201%20-%20(Math.floor(i%20%2F%20cols)%20%2B%201)%20%2F%20rows%5D%20%7D%3B%0A%7D%0A%0A%2F%2F%20One%20instanced%20plane%20per%20label%2C%20each%20showing%20its%20own%20atlas%20cell%2C%20for%20printed%0A%2F%2F%20legends%20on%20instanced%20parts.%20items%3A%20atlas%20indices%2C%20one%20per%20instance%3B%0A%2F%2F%20place(obj%2C%20i)%20positions%20each%20decal%20just%20above%20its%20part.%0Aexport%20function%20decals(at%2C%20items%2C%20place%2C%20%7B%20size%20%3D%200.78%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20geo%20%3D%20new%20THREE.PlaneGeometry(size%2C%20size)%2C%20uv%20%3D%20new%20Float32Array(items.length%20*%202)%3B%0A%20%20items.forEach((k%2C%20i)%20%3D%3E%20%7B%20const%20%5Bu%2C%20v%5D%20%3D%20at.uv(k)%3B%20uv%5Bi%20*%202%5D%20%3D%20u%3B%20uv%5Bi%20*%202%20%2B%201%5D%20%3D%20v%3B%20%7D)%3B%0A%20%20geo.setAttribute(%22instUV%22%2C%20new%20THREE.InstancedBufferAttribute(uv%2C%202))%3B%0A%20%20const%20mat%20%3D%20new%20THREE.MeshStandardMaterial(%7B%20map%3A%20at.texture%2C%20transparent%3A%20true%2C%20depthWrite%3A%20false%2C%20roughness%3A%200.55%2C%20metalness%3A%200%2C%20polygonOffset%3A%20true%2C%20polygonOffsetFactor%3A%20-2%20%7D)%3B%0A%20%20mat.onBeforeCompile%20%3D%20(sh)%20%3D%3E%20%7B%0A%20%20%20%20sh.vertexShader%20%3D%20sh.vertexShader.replace(%22%23include%20%3Ccommon%3E%22%2C%20%22%23include%20%3Ccommon%3E%5Cnattribute%20vec2%20instUV%3B%22)%0A%20%20%20%20%20%20.replace(%22%23include%20%3Cuv_vertex%3E%22%2C%20%22%23include%20%3Cuv_vertex%3E%5Cn%23ifdef%20USE_MAP%5CnvMapUv%20%3D%20(%20mapTransform%20*%20vec3(%20uv%20*%20vec2(%20%22%20%2B%20(1%20%2F%20at.cols).toFixed(6)%20%2B%20%22%2C%20%22%20%2B%20(1%20%2F%20at.rows).toFixed(6)%20%2B%20%22%20)%20%2B%20instUV%2C%201.0%20)%20).xy%3B%5Cn%23endif%22)%3B%0A%20%20%7D%3B%0A%20%20mat.customProgramCacheKey%20%3D%20()%20%3D%3E%20%22decal%22%20%2B%20at.cols%20%2B%20%22x%22%20%2B%20at.rows%3B%0A%20%20return%20many(geo%2C%20mat%2C%20items.length%2C%20place)%3B%0A%7D%0A%0A%2F%2F%20Rigid%20spheres%20in%20a%20box%3A%20gravity%2C%20bounce%2C%20collisions%20between%20bodies%20and%20a%0A%2F%2F%20push%20away%20from%20the%20pointer%2C%20with%20tumbling%20spin.%20bodies%3A%20%5B%7B%20obj%2C%20r%20%7D%5D.%20No%0A%2F%2F%20THREE%20needed.%20step(dt%2C%20pointer)%20returns%20the%20average%20kinetic%20energy%2C%20so%20the%0A%2F%2F%20caller%20can%20stop%20rendering%20once%20everything%20has%20settled.%0Aexport%20function%20physics(bodies%2C%20%7B%20bounds%20%3D%20%5B4%2C%203%2C%203%5D%2C%20gravity%20%3D%200%2C%20bounce%20%3D%200.6%2C%20damp%20%3D%200.4%2C%20push%20%3D%2022%2C%20spin%20%3D%201%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20AX%20%3D%20%5B%22x%22%2C%20%22y%22%2C%20%22z%22%5D%3B%0A%20%20for%20(const%20b%20of%20bodies)%20%7B%20b.v%20%3D%20b.v%20%7C%7C%20%7B%20x%3A%200%2C%20y%3A%200%2C%20z%3A%200%20%7D%3B%20b.w%20%3D%20b.w%20%7C%7C%20%7B%20x%3A%20Math.random()%20-%200.5%2C%20y%3A%20Math.random()%20-%200.5%2C%20z%3A%20Math.random()%20-%200.5%20%7D%3B%20%7D%0A%20%20const%20step%20%3D%20(dt%2C%20ptr)%20%3D%3E%20%7B%0A%20%20%20%20const%20n%20%3D%202%2C%20h%20%3D%20dt%20%2F%20n%3B%0A%20%20%20%20for%20(let%20s%20%3D%200%3B%20s%20%3C%20n%3B%20s%2B%2B)%20%7B%0A%20%20%20%20%20%20for%20(const%20b%20of%20bodies)%20%7B%0A%20%20%20%20%20%20%20%20const%20p%20%3D%20b.obj.position%3B%0A%20%20%20%20%20%20%20%20b.v.y%20%2B%3D%20gravity%20*%20h%3B%0A%20%20%20%20%20%20%20%20if%20(ptr%20%26%26%20ptr.active)%20%7B%0A%20%20%20%20%20%20%20%20%20%20const%20dx%20%3D%20p.x%20-%20ptr.x%2C%20dy%20%3D%20p.y%20-%20ptr.y%2C%20dz%20%3D%20p.z%20-%20ptr.z%2C%20dist%20%3D%20Math.hypot(dx%2C%20dy%2C%20dz)%2C%20reach%20%3D%20b.r%20*%203.2%3B%0A%20%20%20%20%20%20%20%20%20%20if%20(dist%20%3C%20reach%20%26%26%20dist%20%3E%201e-4)%20%7B%20const%20k%20%3D%20(push%20*%20(1%20-%20dist%20%2F%20reach)%20*%20h)%20%2F%20dist%3B%20b.v.x%20%2B%3D%20dx%20*%20k%3B%20b.v.y%20%2B%3D%20dy%20*%20k%3B%20b.v.z%20%2B%3D%20dz%20*%20k%3B%20%7D%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20const%20drag%20%3D%20Math.exp(-damp%20*%20h)%3B%0A%20%20%20%20%20%20%20%20AX.forEach((a%2C%20i)%20%3D%3E%20%7B%20b.v%5Ba%5D%20*%3D%20drag%3B%20p%5Ba%5D%20%2B%3D%20b.v%5Ba%5D%20*%20h%3B%20const%20max%20%3D%20bounds%5Bi%5D%20-%20b.r%3B%20if%20(p%5Ba%5D%20%3E%20max)%20%7B%20p%5Ba%5D%20%3D%20max%3B%20if%20(b.v%5Ba%5D%20%3E%200)%20b.v%5Ba%5D%20*%3D%20-bounce%3B%20%7D%20else%20if%20(p%5Ba%5D%20%3C%20-max)%20%7B%20p%5Ba%5D%20%3D%20-max%3B%20if%20(b.v%5Ba%5D%20%3C%200)%20b.v%5Ba%5D%20*%3D%20-bounce%3B%20%7D%20%7D)%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20bodies.length%3B%20i%2B%2B)%20for%20(let%20j%20%3D%20i%20%2B%201%3B%20j%20%3C%20bodies.length%3B%20j%2B%2B)%20%7B%0A%20%20%20%20%20%20%20%20const%20a%20%3D%20bodies%5Bi%5D%2C%20c%20%3D%20bodies%5Bj%5D%2C%20pa%20%3D%20a.obj.position%2C%20pc%20%3D%20c.obj.position%3B%0A%20%20%20%20%20%20%20%20const%20dx%20%3D%20pc.x%20-%20pa.x%2C%20dy%20%3D%20pc.y%20-%20pa.y%2C%20dz%20%3D%20pc.z%20-%20pa.z%2C%20dist%20%3D%20Math.hypot(dx%2C%20dy%2C%20dz)%2C%20min%20%3D%20a.r%20%2B%20c.r%3B%0A%20%20%20%20%20%20%20%20if%20(dist%20%3E%3D%20min%20%7C%7C%20dist%20%3C%201e-5)%20continue%3B%0A%20%20%20%20%20%20%20%20const%20nx%20%3D%20dx%20%2F%20dist%2C%20ny%20%3D%20dy%20%2F%20dist%2C%20nz%20%3D%20dz%20%2F%20dist%2C%20over%20%3D%20(min%20-%20dist)%20%2F%202%3B%0A%20%20%20%20%20%20%20%20pa.x%20-%3D%20nx%20*%20over%3B%20pa.y%20-%3D%20ny%20*%20over%3B%20pa.z%20-%3D%20nz%20*%20over%3B%20pc.x%20%2B%3D%20nx%20*%20over%3B%20pc.y%20%2B%3D%20ny%20*%20over%3B%20pc.z%20%2B%3D%20nz%20*%20over%3B%0A%20%20%20%20%20%20%20%20const%20rel%20%3D%20(c.v.x%20-%20a.v.x)%20*%20nx%20%2B%20(c.v.y%20-%20a.v.y)%20*%20ny%20%2B%20(c.v.z%20-%20a.v.z)%20*%20nz%3B%0A%20%20%20%20%20%20%20%20if%20(rel%20%3E%3D%200)%20continue%3B%0A%20%20%20%20%20%20%20%20const%20imp%20%3D%20(-(1%20%2B%20bounce)%20*%20rel)%20%2F%202%3B%0A%20%20%20%20%20%20%20%20a.v.x%20-%3D%20nx%20*%20imp%3B%20a.v.y%20-%3D%20ny%20*%20imp%3B%20a.v.z%20-%3D%20nz%20*%20imp%3B%20c.v.x%20%2B%3D%20nx%20*%20imp%3B%20c.v.y%20%2B%3D%20ny%20*%20imp%3B%20c.v.z%20%2B%3D%20nz%20*%20imp%3B%0A%20%20%20%20%20%20%20%20a.w.y%20%2B%3D%20imp%20*%200.5%3B%20c.w.y%20-%3D%20imp%20*%200.5%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%20%20%20%20let%20energy%20%3D%200%3B%0A%20%20%20%20for%20(const%20b%20of%20bodies)%20%7B%0A%20%20%20%20%20%20const%20r%20%3D%20b.obj.rotation%2C%20k%20%3D%20Math.exp(-0.6%20*%20dt)%3B%0A%20%20%20%20%20%20AX.forEach((a)%20%3D%3E%20%7B%20r%5Ba%5D%20%2B%3D%20b.w%5Ba%5D%20*%20dt%20*%20spin%3B%20b.w%5Ba%5D%20*%3D%20k%3B%20%7D)%3B%0A%20%20%20%20%20%20energy%20%2B%3D%20b.v.x%20**%202%20%2B%20b.v.y%20**%202%20%2B%20b.v.z%20**%202%20%2B%20(b.w.x%20**%202%20%2B%20b.w.y%20**%202%20%2B%20b.w.z%20**%202)%20*%200.25%3B%0A%20%20%20%20%7D%0A%20%20%20%20return%20energy%20%2F%20Math.max(1%2C%20bodies.length)%3B%0A%20%20%7D%3B%0A%20%20return%20%7B%20step%2C%20bodies%20%7D%3B%0A%7D%0A%0A%2F%2F%20The%20pointer%20as%20a%20point%20in%20the%20scene%2C%20on%20the%20plane%20z%20%3D%20depth.%20Live%20object%3A%0A%2F%2F%20%7B%20x%2C%20y%2C%20z%2C%20active%20%7D%3B%20active%20is%20false%20while%20the%20pointer%20is%20off%20the%20canvas.%0Aexport%20function%20pointer(st%2C%20depth%20%3D%200)%20%7B%0A%20%20const%20p%20%3D%20%7B%20x%3A%200%2C%20y%3A%200%2C%20z%3A%20depth%2C%20active%3A%20false%20%7D%2C%20ray%20%3D%20new%20THREE.Raycaster()%2C%20plane%20%3D%20new%20THREE.Plane(new%20THREE.Vector3(0%2C%200%2C%201)%2C%20-depth)%2C%20hit%20%3D%20new%20THREE.Vector3()%2C%20ndc%20%3D%20new%20THREE.Vector2()%3B%0A%20%20addEventListener(%22pointermove%22%2C%20(e)%20%3D%3E%20%7B%0A%20%20%20%20const%20b%20%3D%20st.canvas.getBoundingClientRect()%3B%0A%20%20%20%20p.active%20%3D%20e.clientX%20%3E%3D%20b.left%20%26%26%20e.clientX%20%3C%3D%20b.right%20%26%26%20e.clientY%20%3E%3D%20b.top%20%26%26%20e.clientY%20%3C%3D%20b.bottom%3B%0A%20%20%20%20if%20(!p.active)%20return%3B%0A%20%20%20%20ndc.set(((e.clientX%20-%20b.left)%20%2F%20b.width)%20*%202%20-%201%2C%20-((e.clientY%20-%20b.top)%20%2F%20b.height)%20*%202%20%2B%201)%3B%0A%20%20%20%20ray.setFromCamera(ndc%2C%20st.camera)%3B%0A%20%20%20%20if%20(ray.ray.intersectPlane(plane%2C%20hit))%20%7B%20p.x%20%3D%20hit.x%3B%20p.y%20%3D%20hit.y%3B%20%7D%0A%20%20%7D%2C%20%7B%20passive%3A%20true%20%7D)%3B%0A%20%20return%20p%3B%0A%7D%0A%0A%2F%2F%20Runs%20frames%20continuously%20while%20tick(dt)%20returns%20more%20than%200.02%20(the%0A%2F%2F%20energy%20from%20physics.step)%2C%20then%20sleeps%20until%20the%20pointer%20moves%20again.%0Aexport%20function%20live(st%2C%20tick)%20%7B%0A%20%20let%20on%20%3D%20false%2C%20last%20%3D%200%3B%0A%20%20const%20run%20%3D%20(now)%20%3D%3E%20%7B%0A%20%20%20%20const%20dt%20%3D%20Math.min(0.033%2C%20(now%20-%20last)%20%2F%201000%20%7C%7C%200.016)%3B%0A%20%20%20%20last%20%3D%20now%3B%0A%20%20%20%20const%20energy%20%3D%20tick(dt)%3B%0A%20%20%20%20st.frame()%3B%0A%20%20%20%20on%20%3D%20energy%20%3E%200.02%20%26%26%20st.visible%3B%0A%20%20%20%20if%20(on)%20requestAnimationFrame(run)%3B%0A%20%20%7D%3B%0A%20%20const%20wake%20%3D%20()%20%3D%3E%20%7B%20if%20(!on%20%26%26%20st.visible)%20%7B%20on%20%3D%20true%3B%20last%20%3D%20performance.now()%3B%20requestAnimationFrame(run)%3B%20%7D%20%7D%3B%0A%20%20addEventListener(%22pointermove%22%2C%20wake%2C%20%7B%20passive%3A%20true%20%7D)%3B%0A%20%20wake()%3B%0A%20%20return%20wake%3B%0A%7D%0A%0A%2F%2F%20A%20scroll%20story%20as%20shots%3A%20%5B%7B%20at%2C%20cut%2C%20pose(t)%20%7D%5D%2C%20sorted%20by%20at%20(progress%0A%2F%2F%20where%20the%20shot%20starts).%20cut%3A%20true%20starts%20the%20shot%20with%20a%20hard%20cut%2C%20hidden%20by%0A%2F%2F%20a%20short%20flash%20through%20the%20page%20background.%20Returns%20play(progress).%0Aexport%20function%20shots(list%2C%20st)%20%7B%0A%20%20let%20last%20%3D%20-1%2C%20flash%20%3D%20null%3B%0A%20%20if%20(st)%20%7B%0A%20%20%20%20flash%20%3D%20document.createElement(%22div%22)%3B%0A%20%20%20%20flash.className%20%3D%20%22scene-cut%22%3B%0A%20%20%20%20flash.setAttribute(%22aria-hidden%22%2C%20%22true%22)%3B%0A%20%20%20%20st.canvas.parentElement.appendChild(flash)%3B%0A%20%20%7D%0A%20%20return%20(p)%20%3D%3E%20%7B%0A%20%20%20%20let%20i%20%3D%200%3B%0A%20%20%20%20while%20(i%20%2B%201%20%3C%20list.length%20%26%26%20p%20%3E%3D%20list%5Bi%20%2B%201%5D.at)%20i%2B%2B%3B%0A%20%20%20%20const%20s%20%3D%20list%5Bi%5D%2C%20end%20%3D%20i%20%2B%201%20%3C%20list.length%20%3F%20list%5Bi%20%2B%201%5D.at%20%3A%201%3B%0A%20%20%20%20if%20(i%20!%3D%3D%20last%20%26%26%20last%20!%3D%3D%20-1%20%26%26%20(list%5BMath.max(i%2C%20last)%5D.cut)%20%26%26%20flash)%20%7B%20flash.classList.remove(%22is-cut%22)%3B%20void%20flash.offsetWidth%3B%20flash.classList.add(%22is-cut%22)%3B%20%7D%0A%20%20%20%20last%20%3D%20i%3B%0A%20%20%20%20s.pose(ease.clamp((p%20-%20s.at)%20%2F%20Math.max(1e-6%2C%20end%20-%20s.at))%2C%20i)%3B%0A%20%20%20%20return%20i%3B%0A%20%20%7D%3B%0A%7D%0A%0A%2F%2F%20Follows%20the%20page's%20motion%20system%3A%20--progress%20and%20%22scrub%22%2C%20--open%20and%0A%2F%2F%20%22portal%22%2C%20and%20the%20intro%20hand-off.%20Each%20change%20asks%20for%20one%20frame.%0Aexport%20function%20follow(root%2C%20st)%20%7B%0A%20%20const%20num%20%3D%20(v)%20%3D%3E%20parseFloat(root.style.getPropertyValue(v))%20%7C%7C%200%3B%0A%20%20const%20state%20%3D%20%7B%20progress%3A%20num(%22--progress%22)%2C%20open%3A%20num(%22--open%22)%2C%20enter%3A%20document.querySelector(%22.s-intro%3Anot(.is-out)%22)%20%3F%200%20%3A%201%20%7D%3B%0A%20%20const%20ask%20%3D%20()%20%3D%3E%20st%20%26%26%20st.request()%3B%0A%20%20root.addEventListener(%22scrub%22%2C%20(e)%20%3D%3E%20%7B%20state.progress%20%3D%20e.detail%3B%20ask()%3B%20%7D)%3B%0A%20%20%2F%2F%20While%20the%20portal%20opens%20the%20scene%20is%20mostly%20covered%2C%20so%20it%20renders%20at%201x%20to%20keep%20scrolling%20smooth.%0A%20%20const%20full%20%3D%20st%20%3F%20st.renderer.getPixelRatio()%20%3A%201%3B%0A%20%20root.addEventListener(%22portal%22%2C%20(e)%20%3D%3E%20%7B%0A%20%20%20%20const%20was%20%3D%20state.open%20%3E%200.02%2C%20now%20%3D%20e.detail%20%3E%200.02%3B%0A%20%20%20%20state.open%20%3D%20e.detail%3B%0A%20%20%20%20if%20(st%20%26%26%20was%20!%3D%3D%20now%20%26%26%20root.getAttribute(%22data-portal%22)%20!%3D%3D%20%22frame%22)%20%7B%20st.renderer.setPixelRatio(now%20%3F%201%20%3A%20full)%3B%20st.renderer.setSize(st.width%2C%20st.height%2C%20false)%3B%20if%20(st.resize)%20st.resize(st.width%2C%20st.height)%3B%20%7D%0A%20%20%20%20ask()%3B%0A%20%20%7D)%3B%0A%20%20if%20(state.enter%20%3C%201)%20document.addEventListener(%22intro%3Adone%22%2C%20()%20%3D%3E%20%7B%0A%20%20%20%20const%20t0%20%3D%20performance.now()%3B%0A%20%20%20%20const%20step%20%3D%20(now)%20%3D%3E%20%7B%20state.enter%20%3D%20Math.min(1%2C%20(now%20-%20t0)%20%2F%201800)%3B%20if%20(st)%20st.frame()%3B%20if%20(state.enter%20%3C%201)%20requestAnimationFrame(step)%3B%20%7D%3B%0A%20%20%20%20requestAnimationFrame(step)%3B%0A%20%20%7D%2C%20%7B%20once%3A%20true%20%7D)%3B%0A%20%20return%20state%3B%0A%7D%0A%0A%2F%2F%20Shows%20chapters%20(%5Bdata-at%3D%22from%2Cto%22%5D%20in%20progress)%20as%20the%20root%20scrolls.%0A%2F%2F%20Works%20without%20WebGL%2C%20so%20the%20copy%20still%20changes%20on%20a%20static%20fallback.%0Aexport%20function%20chapters(root)%20%7B%0A%20%20const%20els%20%3D%20%5B...root.querySelectorAll(%22%5Bdata-at%5D%22)%5D%3B%0A%20%20const%20show%20%3D%20(p)%20%3D%3E%20els.forEach((el)%20%3D%3E%20%7B%20const%20%5Ba%2C%20b%5D%20%3D%20el.dataset.at.split(%22%2C%22).map(Number)%3B%20el.classList.toggle(%22is-active%22%2C%20p%20%3E%3D%20a%20%26%26%20p%20%3C%20b)%3B%20%7D)%3B%0A%20%20root.addEventListener(%22scrub%22%2C%20(e)%20%3D%3E%20show(e.detail))%3B%0A%20%20show(parseFloat(root.style.getPropertyValue(%22--progress%22))%20%7C%7C%200)%3B%0A%7D%0A%0A%2F%2F%20Renders%20the%20first%20frame%2C%20reveals%20the%20canvas%20and%20tells%20the%20intro%20screen%20the%0A%2F%2F%20scene%20is%20ready.%20Call%20it%20once%20everything%20is%20built%2C%20or%20with%20null%20on%20fallback.%0A%2F%2F%20Film%20finish%20over%20the%20whole%20scene%3A%20bloom%20on%20true%20highlights%20only%2C%20a%20colour%0A%2F%2F%20grade%20(lift%2C%20gain%20and%20saturation)%2C%20a%20vignette%20and%20fine%20animated%20grain.%0Aconst%20FINISH_SHADER%20%3D%20%7B%0A%20%20uniforms%3A%20%7B%20tDiffuse%3A%20%7B%20value%3A%20null%20%7D%2C%20lift%3A%20%7B%20value%3A%20null%20%7D%2C%20gain%3A%20%7B%20value%3A%20null%20%7D%2C%20sat%3A%20%7B%20value%3A%201%20%7D%2C%20vignette%3A%20%7B%20value%3A%200.3%20%7D%2C%20grain%3A%20%7B%20value%3A%200.03%20%7D%2C%20time%3A%20%7B%20value%3A%200%20%7D%20%7D%2C%0A%20%20vertexShader%3A%20%22varying%20vec2%20vUv%3B%20void%20main()%20%7B%20vUv%20%3D%20uv%3B%20gl_Position%20%3D%20projectionMatrix%20*%20modelViewMatrix%20*%20vec4(position%2C%201.0)%3B%20%7D%22%2C%0A%20%20fragmentShader%3A%20%22uniform%20sampler2D%20tDiffuse%3B%20uniform%20vec3%20lift%2C%20gain%3B%20uniform%20float%20sat%2C%20vignette%2C%20grain%2C%20time%3B%20varying%20vec2%20vUv%3B%5Cn%22%20%2B%0A%20%20%20%20%22float%20hash(vec2%20p)%20%7B%20return%20fract(sin(dot(p%2C%20vec2(12.9898%2C%2078.233))%20%2B%20time)%20*%2043758.5453)%3B%20%7D%5Cn%22%20%2B%0A%20%20%20%20%22void%20main()%20%7B%20vec4%20c%20%3D%20texture2D(tDiffuse%2C%20vUv)%3B%20vec3%20col%20%3D%20c.rgb%20*%20gain%20%2B%20lift%20*%20(1.0%20-%20c.rgb)%3B%20float%20l%20%3D%20dot(col%2C%20vec3(0.2126%2C%200.7152%2C%200.0722))%3B%20col%20%3D%20mix(vec3(l)%2C%20col%2C%20sat)%3B%5Cn%22%20%2B%0A%20%20%20%20%22%20%20vec2%20d%20%3D%20vUv%20-%200.5%3B%20col%20*%3D%201.0%20-%20vignette%20*%20smoothstep(0.25%2C%200.85%2C%20length(d%20*%20vec2(1.15%2C%201.0))%20*%201.4)%3B%20col%20%2B%3D%20(hash(vUv%20*%20900.0)%20-%200.5)%20*%20grain%3B%20gl_FragColor%20%3D%20vec4(col%2C%20c.a)%3B%20%7D%22%2C%0A%7D%3B%0A%2F%2F%20Selective%20bloom%3A%20only%20light%20sources%20glow%2C%20in%20their%20own%20colour.%20A%20second%0A%2F%2F%20pass%20renders%20the%20scene%20with%20every%20non-glow%20surface%20black%20(so%20polished%20metal%0A%2F%2F%20reflecting%20a%20softbox%20never%20blooms%20and%20nothing%20gets%20a%20white%20haze)%2C%20blurs%20it%2C%0A%2F%2F%20and%20adds%20it%20to%20the%20normal%20render.%20Then%20a%20gentle%20grade%2C%20vignette%20and%20grain.%0A%2F%2F%20lift%20raises%20the%20blacks%3A%20keep%20it%20at%200%20unless%20the%20world%20is%20hazy%20on%20purpose.%0Aconst%20MIX_SHADER%20%3D%20%7B%0A%20%20uniforms%3A%20%7B%20baseTexture%3A%20%7B%20value%3A%20null%20%7D%2C%20bloomTexture%3A%20%7B%20value%3A%20null%20%7D%2C%20amount%3A%20%7B%20value%3A%201%20%7D%20%7D%2C%0A%20%20vertexShader%3A%20%22varying%20vec2%20vUv%3B%20void%20main()%20%7B%20vUv%20%3D%20uv%3B%20gl_Position%20%3D%20projectionMatrix%20*%20modelViewMatrix%20*%20vec4(position%2C%201.0)%3B%20%7D%22%2C%0A%20%20fragmentShader%3A%20%22uniform%20sampler2D%20baseTexture%2C%20bloomTexture%3B%20uniform%20float%20amount%3B%20varying%20vec2%20vUv%3B%20void%20main()%20%7B%20vec4%20b%20%3D%20texture2D(baseTexture%2C%20vUv)%3B%20gl_FragColor%20%3D%20vec4(b.rgb%20%2B%20texture2D(bloomTexture%2C%20vUv).rgb%20*%20amount%2C%20b.a)%3B%20%7D%22%2C%0A%7D%3B%0A%2F%2F%20ao%20(0%20to%201)%20adds%20ground-truth%20ambient%20occlusion%2C%20so%20corners%2C%20contacts%20and%0A%2F%2F%20folds%20darken%20the%20way%20they%20do%20in%20a%20photograph%3B%20aa%20smooths%20edges%20with%20SMAA%0A%2F%2F%20(the%20composer%20bypasses%20the%20canvas's%20own%20antialiasing).%0Aexport%20function%20post(st%2C%20%7B%20bloom%20%3D%200.7%2C%20radius%20%3D%200.5%2C%20lift%20%3D%20%5B0%2C%200%2C%200%5D%2C%20gain%20%3D%20%5B1%2C%201%2C%201%5D%2C%20sat%20%3D%201%2C%20vignette%20%3D%200.24%2C%20grain%20%3D%200.022%2C%20ao%20%3D%200%2C%20aoRadius%20%3D%200.4%2C%20aa%20%3D%20true%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(!st)%20return%20null%3B%0A%20%20const%20r%20%3D%20st.renderer%2C%20black%20%3D%20new%20THREE.MeshBasicMaterial(%7B%20color%3A%200x000000%20%7D)%2C%20saved%20%3D%20new%20Map()%3B%0A%20%20let%20glows%20%3D%20false%3B%0A%20%20st.scene.traverse((o)%20%3D%3E%20%7B%20%5B%5D.concat(o.material%20%7C%7C%20%5B%5D).forEach((m)%20%3D%3E%20%7B%20if%20(m.userData.glow)%20glows%20%3D%20true%3B%20%7D)%3B%20%7D)%3B%0A%20%20const%20composer%20%3D%20new%20EffectComposer(r)%2C%20finish%20%3D%20new%20ShaderPass(FINISH_SHADER)%3B%0A%20%20Object.assign(finish.uniforms%2C%20%7B%20lift%3A%20%7B%20value%3A%20new%20THREE.Vector3(...lift)%20%7D%2C%20gain%3A%20%7B%20value%3A%20new%20THREE.Vector3(...gain)%20%7D%20%7D)%3B%0A%20%20finish.uniforms.sat.value%20%3D%20sat%3B%20finish.uniforms.vignette.value%20%3D%20vignette%3B%20finish.uniforms.grain.value%20%3D%20grain%3B%0A%20%20composer.addPass(new%20RenderPass(st.scene%2C%20st.camera))%3B%0A%20%20if%20(ao%20%3E%200)%20%7B%20const%20gtao%20%3D%20new%20GTAOPass(st.scene%2C%20st.camera%2C%20st.width%2C%20st.height)%3B%20gtao.blendIntensity%20%3D%20ao%3B%20gtao.updateGtaoMaterial(%7B%20radius%3A%20aoRadius%2C%20distanceExponent%3A%201.4%2C%20thickness%3A%201%2C%20scale%3A%201%2C%20samples%3A%2016%20%7D)%3B%20composer.addPass(gtao)%3B%20%7D%0A%20%20let%20glowPass%20%3D%20null%2C%20bloomPass%20%3D%20null%3B%0A%20%20if%20(glows%20%26%26%20bloom%20%3E%200)%20%7B%0A%20%20%20%20glowPass%20%3D%20new%20EffectComposer(r)%3B%20glowPass.renderToScreen%20%3D%20false%3B%0A%20%20%20%20bloomPass%20%3D%20new%20UnrealBloomPass(new%20THREE.Vector2(st.width%2C%20st.height)%2C%201%2C%20radius%2C%200)%3B%0A%20%20%20%20glowPass.addPass(new%20RenderPass(st.scene%2C%20st.camera))%3B%20glowPass.addPass(bloomPass)%3B%0A%20%20%20%20const%20mix%20%3D%20new%20ShaderPass(MIX_SHADER%2C%20%22baseTexture%22)%3B%0A%20%20%20%20mix.uniforms.bloomTexture.value%20%3D%20glowPass.renderTarget2.texture%3B%20mix.uniforms.amount.value%20%3D%20bloom%3B%0A%20%20%20%20composer.addPass(mix)%3B%0A%20%20%7D%0A%20%20composer.addPass(new%20OutputPass())%3B%20composer.addPass(finish)%3B%0A%20%20if%20(aa)%20composer.addPass(new%20SMAAPass())%3B%0A%20%20const%20darken%20%3D%20()%20%3D%3E%20st.scene.traverse((o)%20%3D%3E%20%7B%20if%20(o.isMesh%20%26%26%20o.material%20%26%26%20!%5B%5D.concat(o.material).some((m)%20%3D%3E%20m.userData.glow))%20%7B%20saved.set(o%2C%20o.material)%3B%20o.material%20%3D%20black%3B%20%7D%20%7D)%3B%0A%20%20const%20restore%20%3D%20()%20%3D%3E%20%7B%20saved.forEach((m%2C%20o)%20%3D%3E%20%7B%20o.material%20%3D%20m%3B%20%7D)%3B%20saved.clear()%3B%20%7D%3B%0A%20%20st.render%20%3D%20()%20%3D%3E%20%7B%0A%20%20%20%20finish.uniforms.time.value%20%3D%20(performance.now()%20%2F%201000)%20%25%20100%3B%0A%20%20%20%20if%20(glowPass)%20%7B%20const%20fog%20%3D%20st.scene.fog%3B%20st.scene.fog%20%3D%20null%3B%20darken()%3B%20glowPass.render()%3B%20restore()%3B%20st.scene.fog%20%3D%20fog%3B%20%7D%0A%20%20%20%20composer.render()%3B%0A%20%20%7D%3B%0A%20%20st.resize%20%3D%20(w%2C%20h)%20%3D%3E%20%7B%20%5Bcomposer%2C%20glowPass%5D.forEach((c)%20%3D%3E%20%7B%20if%20(c)%20%7B%20c.setPixelRatio(r.getPixelRatio())%3B%20c.setSize(w%2C%20h)%3B%20%7D%20%7D)%3B%20%7D%3B%0A%20%20st.resize(st.width%2C%20st.height)%3B%0A%20%20return%20%7B%20composer%2C%20bloom%3A%20bloomPass%2C%20finish%20%7D%3B%0A%7D%0A%0A%2F%2F%20A%20floor%20that%20catches%20real%20soft%20shadows%20from%20the%20studio%20key%20light%2C%20plus%20a%0A%2F%2F%20soft%20contact%20shadow%20right%20under%20the%20object%2C%20so%20it%20never%20floats%20in%20a%20void.%0A%2F%2F%20up%20is%20the%20axis%20that%20points%20away%20from%20the%20floor%20(y%20by%20default).%0Aexport%20function%20ground(st%2C%20%7B%20at%20%3D%20-1%2C%20size%20%3D%2040%2C%20opacity%20%3D%200.42%2C%20contact%20%3D%200.55%2C%20up%20%3D%20%22y%22%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(!st)%20return%20null%3B%0A%20%20st.renderer.shadowMap.enabled%20%3D%20true%3B%20st.renderer.shadowMap.type%20%3D%20THREE.PCFShadowMap%3B%0A%20%20st.scene.traverse((o)%20%3D%3E%20%7B%20if%20(o.isMesh%20%26%26%20!o.userData.backdrop)%20%7B%20o.castShadow%20%3D%20true%3B%20o.receiveShadow%20%3D%20true%3B%20%7D%20if%20(o.isDirectionalLight)%20%7B%20o.castShadow%20%3D%20true%3B%20o.shadow.mapSize.set(2048%2C%202048)%3B%20Object.assign(o.shadow.camera%2C%20%7B%20left%3A%20-size%20%2F%203%2C%20right%3A%20size%20%2F%203%2C%20top%3A%20size%20%2F%203%2C%20bottom%3A%20-size%20%2F%203%2C%20near%3A%200.5%2C%20far%3A%2060%20%7D)%3B%20o.shadow.bias%20%3D%20-0.0004%3B%20o.shadow.normalBias%20%3D%200.02%3B%20%7D%20%7D)%3B%0A%20%20const%20floor%20%3D%20new%20THREE.Mesh(new%20THREE.PlaneGeometry(size%2C%20size)%2C%20new%20THREE.ShadowMaterial(%7B%20opacity%2C%20transparent%3A%20true%20%7D))%3B%0A%20%20const%20blob%20%3D%20new%20THREE.Mesh(new%20THREE.PlaneGeometry(size%20%2F%202.2%2C%20size%20%2F%202.2)%2C%20new%20THREE.MeshBasicMaterial(%7B%20map%3A%20contactTexture()%2C%20transparent%3A%20true%2C%20opacity%3A%20contact%2C%20depthWrite%3A%20false%2C%20toneMapped%3A%20false%20%7D))%3B%0A%20%20const%20g%20%3D%20group(floor%2C%20blob)%3B%0A%20%20floor.receiveShadow%20%3D%20true%3B%20blob.position.z%20%3D%200.01%3B%20floor.userData.backdrop%20%3D%20blob.userData.backdrop%20%3D%20true%3B%0A%20%20if%20(up%20%3D%3D%3D%20%22y%22)%20%7B%20g.rotation.x%20%3D%20-Math.PI%20%2F%202%3B%20g.position.y%20%3D%20at%3B%20%7D%20else%20g.position.z%20%3D%20at%3B%0A%20%20st.scene.add(g)%3B%0A%20%20return%20g%3B%0A%7D%0Aconst%20contactTexture%20%3D%20once(()%20%3D%3E%20canvasTexture(256%2C%20(g%2C%20n)%20%3D%3E%20%7B%20const%20r%20%3D%20g.createRadialGradient(n%20%2F%202%2C%20n%20%2F%202%2C%200%2C%20n%20%2F%202%2C%20n%20%2F%202%2C%20n%20%2F%202)%3B%20r.addColorStop(0%2C%20%22rgba(0%2C0%2C0%2C0.9)%22)%3B%20r.addColorStop(0.45%2C%20%22rgba(0%2C0%2C0%2C0.35)%22)%3B%20r.addColorStop(1%2C%20%22rgba(0%2C0%2C0%2C0)%22)%3B%20g.fillStyle%20%3D%20r%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20%7D))%3B%0A%0A%2F%2F%20Depth%20around%20the%20object%3A%20a%20graded%20backdrop%20dome%20(top%20to%20bottom%20colour)%20and%0A%2F%2F%20distance%20fog%20in%20the%20same%20colour%20family%2C%20like%20a%20lit%20studio%20or%20a%20hazy%20world.%0Aexport%20function%20atmosphere(st%2C%20%7B%20top%20%3D%200x1b1f27%2C%20bottom%20%3D%200x060709%2C%20fog%20%3D%20null%2C%20near%20%3D%2060%2C%20far%20%3D%20240%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(!st)%20return%20null%3B%0A%20%20const%20mat%20%3D%20new%20THREE.ShaderMaterial(%7B%20side%3A%20THREE.BackSide%2C%20depthWrite%3A%20false%2C%20uniforms%3A%20%7B%20top%3A%20%7B%20value%3A%20new%20THREE.Color(top)%20%7D%2C%20bottom%3A%20%7B%20value%3A%20new%20THREE.Color(bottom)%20%7D%20%7D%2C%0A%20%20%20%20vertexShader%3A%20%22varying%20vec3%20vDir%3B%20void%20main()%20%7B%20vDir%20%3D%20normalize(position)%3B%20gl_Position%20%3D%20projectionMatrix%20*%20modelViewMatrix%20*%20vec4(position%2C%201.0)%3B%20%7D%22%2C%0A%20%20%20%20fragmentShader%3A%20%22uniform%20vec3%20top%2C%20bottom%3B%20varying%20vec3%20vDir%3B%20void%20main()%20%7B%20gl_FragColor%20%3D%20vec4(mix(bottom%2C%20top%2C%20smoothstep(-0.35%2C%200.7%2C%20vDir.y))%2C%201.0)%3B%5Cn%23include%20%3Ctonemapping_fragment%3E%5Cn%23include%20%3Ccolorspace_fragment%3E%5Cn%7D%22%20%7D)%3B%0A%20%20const%20dome%20%3D%20new%20THREE.Mesh(new%20THREE.SphereGeometry(400%2C%2048%2C%2024)%2C%20mat)%3B%0A%20%20dome.userData.backdrop%20%3D%20true%3B%20dome.renderOrder%20%3D%20-1%3B%0A%20%20st.scene.add(dome)%3B%0A%20%20st.scene.fog%20%3D%20new%20THREE.Fog(fog%20%3F%3F%20bottom%2C%20near%2C%20far)%3B%0A%20%20return%20dome%3B%0A%7D%0A%0A%2F%2F%20Product%20screens%20for%20other%20sections%2C%20rendered%20from%20the%20real%20model%3A%20every%0A%2F%2F%20canvas%5Bdata-screen%5D%20on%20the%20page%20gets%20a%20still%20of%20object%20from%20a%20named%20angle%0A%2F%2F%20(three-quarter%2C%20top%2C%20profile%2C%20detail)%2C%20in%20an%20optional%20data-colourway%0A%2F%2F%20(%22light%22%20or%20%22accent%22)%2C%20on%20a%20transparent%20background.%20colourways%20maps%20a%20name%0A%2F%2F%20to%20%7B%20materialKey%3A%20hex%20%7D%20over%20the%20materials%20passed%20in.%20Runs%20once%2C%20before%20ready().%0Aconst%20SCREEN_ANGLES%20%3D%20%7B%20%22three-quarter%22%3A%20%7B%20rot%3A%20%5B-0.95%2C%200%2C%20-0.42%5D%2C%20zoom%3A%201%2C%20light%3A%200.8%20%7D%2C%20top%3A%20%7B%20rot%3A%20%5B0%2C%200%2C%200%5D%2C%20zoom%3A%201%2C%20light%3A%200.4%20%7D%2C%20profile%3A%20%7B%20rot%3A%20%5B-1.38%2C%200%2C%20-0.16%5D%2C%20zoom%3A%201%2C%20light%3A%201.2%20%7D%2C%20detail%3A%20%7B%20rot%3A%20%5B-0.9%2C%200%2C%20-0.62%5D%2C%20zoom%3A%200.45%2C%20light%3A%201%2C%20aim%3A%20%5B0.5%2C%20-0.2%5D%20%7D%20%7D%3B%0Aexport%20function%20screens(st%2C%20object%2C%20%7B%20materials%20%3D%20%7B%7D%2C%20colourways%20%3D%20%7B%7D%2C%20light%2C%20angles%20%3D%20%7B%7D%2C%20variants%20%3D%20%7B%7D%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20list%20%3D%20%5B...document.querySelectorAll(%22canvas%5Bdata-screen%5D%22)%5D%3B%0A%20%20if%20(!st%20%7C%7C%20!list.length)%20return%3B%0A%20%20const%20pose%20%3D%20(o)%20%3D%3E%20%5Bo%2C%20o.position.clone()%2C%20o.rotation.clone()%2C%20o.scale.clone()%5D%3B%0A%20%20const%20rest%20%3D%20%5B%5D%3B%20object.traverse((o)%20%3D%3E%20rest.push(pose(o)))%3B%0A%20%20const%20shoot%20%3D%20(cs)%20%3D%3E%20%7B%0A%20%20%20%20const%20now%20%3D%20rest.map((%5Bo%5D)%20%3D%3E%20pose(o))%2C%20apply%20%3D%20(set)%20%3D%3E%20set.forEach((%5Bo%2C%20p%2C%20r%2C%20k%5D)%20%3D%3E%20%7B%20o.position.copy(p)%3B%20o.rotation.copy(r)%3B%20o.scale.copy(k)%3B%20%7D)%3B%0A%20%20%20%20const%20r%20%3D%20st.renderer%2C%20cam%20%3D%20st.camera%2C%20keep%20%3D%20%7B%20cam%3A%20cam.position.clone()%2C%20q%3A%20cam.quaternion.clone()%2C%20ratio%3A%20r.getPixelRatio()%2C%20exposure%3A%20r.toneMappingExposure%20%7D%3B%0A%20%20%20%20apply(rest)%3B%0A%20%20%20%20const%20fog%20%3D%20st.scene.fog%2C%20hidden%20%3D%20%5B%5D%3B%20st.scene.fog%20%3D%20null%3B%0A%20%20%20%20st.scene.traverse((o)%20%3D%3E%20%7B%20if%20(o.userData.backdrop%20%26%26%20o.visible)%20%7B%20o.visible%20%3D%20false%3B%20hidden.push(o)%3B%20%7D%20%7D)%3B%0A%20%20%20%20const%20named%20%3D%20Object.assign(%7B%7D%2C%20SCREEN_ANGLES%2C%20angles)%3B%0A%20%20%20%20cs.forEach((c)%20%3D%3E%20screenshot(%7B%20st%2C%20object%2C%20c%2C%20named%2C%20variant%3A%20variants%5Bc.dataset.variant%5D%2C%20scheme%3A%20colourways%5Bc.dataset.colourway%5D%2C%20materials%2C%20light%20%7D))%3B%0A%20%20%20%20apply(now)%3B%20st.scene.fog%20%3D%20fog%3B%20hidden.forEach((o)%20%3D%3E%20%7B%20o.visible%20%3D%20true%3B%20%7D)%3B%0A%20%20%20%20cam.position.copy(keep.cam)%3B%20cam.quaternion.copy(keep.q)%3B%0A%20%20%20%20r.setPixelRatio(keep.ratio)%3B%20r.toneMappingExposure%20%3D%20keep.exposure%3B%20r.setSize(st.width%2C%20st.height%2C%20false)%3B%0A%20%20%20%20cam.aspect%20%3D%20st.width%20%2F%20st.height%3B%20cam.updateProjectionMatrix()%3B%20st.request%20%26%26%20st.request()%3B%0A%20%20%7D%3B%0A%20%20if%20(typeof%20ResizeObserver%20%3D%3D%3D%20%22undefined%22)%20return%20shoot(list)%3B%0A%20%20%2F%2F%20Each%20canvas%20is%20shot%20once%20it%20has%20its%20laid-out%20size%2C%20again%20if%20that%20size%0A%20%20%2F%2F%20changes%2C%20and%20again%20(with%20a%20soft%20fade)%20when%20a%20tab%20changes%20its%20angle%20or%20colourway.%0A%20%20const%20ro%20%3D%20new%20ResizeObserver((es)%20%3D%3E%20shoot(es.map((e)%20%3D%3E%20e.target).filter((c)%20%3D%3E%20c.clientWidth%20%3E%201%20%26%26%20Math.abs(c.clientWidth%20*%20Math.min(devicePixelRatio%2C%202)%20-%20c.width)%20%3E%202)))%3B%0A%20%20const%20mo%20%3D%20new%20MutationObserver((ms)%20%3D%3E%20%7B%20const%20cs%20%3D%20%5B...new%20Set(ms.map((m)%20%3D%3E%20m.target))%5D%3B%20cs.forEach((c)%20%3D%3E%20%7B%20c.classList.remove(%22is-fresh%22)%3B%20void%20c.offsetWidth%3B%20c.classList.add(%22is-fresh%22)%3B%20%7D)%3B%20shoot(cs)%3B%20%7D)%3B%0A%20%20list.forEach((c)%20%3D%3E%20%7B%20ro.observe(c)%3B%20mo.observe(c%2C%20%7B%20attributes%3A%20true%2C%20attributeFilter%3A%20%5B%22data-screen%22%2C%20%22data-colourway%22%2C%20%22data-variant%22%5D%20%7D)%3B%20if%20(c.hasAttribute(%22data-orbit%22))%20orbit(c%2C%20shoot)%3B%20%7D)%3B%0A%7D%0A%2F%2F%20data-orbit%3A%20drag%20a%20product%20screen%20to%20turn%20the%20real%20model%2C%20with%20a%20little%20glide%20after%20release.%0Afunction%20orbit(c%2C%20shoot)%20%7B%0A%20%20const%20turn%20%3D%20(c.turn%20%3D%20%7B%20x%3A%200%2C%20z%3A%200%20%7D)%3B%20let%20last%20%3D%20null%2C%20vx%20%3D%200%2C%20vz%20%3D%200%2C%20queued%20%3D%200%3B%0A%20%20const%20frame%20%3D%20()%20%3D%3E%20%7B%20queued%20%3D%200%3B%20shoot(%5Bc%5D)%3B%20%7D%3B%0A%20%20const%20ask%20%3D%20()%20%3D%3E%20%7B%20if%20(!queued)%20queued%20%3D%20requestAnimationFrame(frame)%3B%20%7D%3B%0A%20%20const%20glide%20%3D%20()%20%3D%3E%20%7B%20vz%20*%3D%200.92%3B%20vx%20*%3D%200.92%3B%20turn.z%20%2B%3D%20vz%3B%20turn.x%20%3D%20Math.max(-0.5%2C%20Math.min(0.35%2C%20turn.x%20%2B%20vx))%3B%20ask()%3B%20if%20(Math.abs(vz)%20%2B%20Math.abs(vx)%20%3E%200.0008%20%26%26%20!last)%20requestAnimationFrame(glide)%3B%20%7D%3B%0A%20%20c.style.touchAction%20%3D%20%22pan-y%22%3B%20c.style.cursor%20%3D%20%22grab%22%3B%0A%20%20c.addEventListener(%22pointerdown%22%2C%20(e)%20%3D%3E%20%7B%20last%20%3D%20%5Be.clientX%2C%20e.clientY%5D%3B%20c.setPointerCapture(e.pointerId)%3B%20c.style.cursor%20%3D%20%22grabbing%22%3B%20%7D)%3B%0A%20%20c.addEventListener(%22pointermove%22%2C%20(e)%20%3D%3E%20%7B%20if%20(!last)%20return%3B%20vz%20%3D%20(e.clientX%20-%20last%5B0%5D)%20*%200.009%3B%20vx%20%3D%20(e.clientY%20-%20last%5B1%5D)%20*%200.005%3B%20last%20%3D%20%5Be.clientX%2C%20e.clientY%5D%3B%20turn.z%20%2B%3D%20vz%3B%20turn.x%20%3D%20Math.max(-0.5%2C%20Math.min(0.35%2C%20turn.x%20%2B%20vx))%3B%20ask()%3B%20%7D)%3B%0A%20%20const%20end%20%3D%20()%20%3D%3E%20%7B%20if%20(!last)%20return%3B%20last%20%3D%20null%3B%20c.style.cursor%20%3D%20%22grab%22%3B%20requestAnimationFrame(glide)%3B%20%7D%3B%0A%20%20c.addEventListener(%22pointerup%22%2C%20end)%3B%20c.addEventListener(%22pointercancel%22%2C%20end)%3B%0A%7D%0Afunction%20screenshot(%7B%20st%2C%20object%2C%20c%2C%20named%2C%20variant%2C%20scheme%2C%20materials%2C%20light%20%7D)%20%7B%0A%20%20const%20r%20%3D%20st.renderer%2C%20cam%20%3D%20st.camera%2C%20a%20%3D%20named%5Bc.dataset.screen%5D%20%7C%7C%20named%5B%22three-quarter%22%5D%2C%20ratio%20%3D%20Math.min(devicePixelRatio%2C%20c.turn%20%3F%201.5%20%3A%202)%3B%0A%20%20c.width%20%3D%20Math.round((c.clientWidth%20%7C%7C%20640)%20*%20ratio)%3B%20c.height%20%3D%20Math.round((c.clientHeight%20%7C%7C%20400)%20*%20ratio)%3B%0A%20%20r.setPixelRatio(1)%3B%20r.setSize(c.width%2C%20c.height%2C%20false)%3B%20r.toneMappingExposure%20%3D%201%3B%0A%20%20cam.aspect%20%3D%20c.width%20%2F%20c.height%3B%20cam.updateProjectionMatrix()%3B%0A%20%20if%20(variant)%20variant(true)%3B%0A%20%20const%20t%20%3D%20c.turn%20%7C%7C%20%7B%20x%3A%200%2C%20z%3A%200%20%7D%3B%0A%20%20object.position.set(0%2C%200%2C%200)%3B%20object.rotation.set(a.rot%5B0%5D%20%2B%20t.x%2C%20a.rot%5B1%5D%2C%20a.rot%5B2%5D%20%2B%20t.z)%3B%20object.scale.setScalar(1)%3B%20object.updateMatrixWorld(true)%3B%0A%20%20%2F%2F%20Frame%20the%20posed%20object's%20real%20bounds%20with%20a%20little%20air%2C%20whatever%20the%20canvas%20shape.%0A%20%20const%20box%20%3D%20visibleBox(object)%2C%20mid%20%3D%20box.getCenter(new%20THREE.Vector3())%2C%20size%20%3D%20box.getSize(new%20THREE.Vector3())%3B%0A%20%20const%20tan%20%3D%20Math.tan(THREE.MathUtils.degToRad(cam.fov)%20%2F%202)%2C%20aim%20%3D%20a.aim%20%7C%7C%20%5B0%2C%200%5D%3B%0A%20%20const%20fit%20%3D%20(Math.max(size.x%20%2F%202%20%2F%20(tan%20*%20cam.aspect)%2C%20size.y%20%2F%202%20%2F%20tan)%20*%201.14%20%2B%20size.z%20%2F%202)%20*%20a.zoom%2C%20x%20%3D%20mid.x%20%2B%20(aim%5B0%5D%20*%20size.x)%20%2F%202%2C%20y%20%3D%20mid.y%20%2B%20(aim%5B1%5D%20*%20size.y)%20%2F%202%3B%0A%20%20cam.position.set(x%2C%20y%2C%20mid.z%20%2B%20fit)%3B%20cam.lookAt(x%2C%20y%2C%20mid.z)%3B%20cam.updateMatrixWorld()%3B%0A%20%20if%20(light)%20light.relight(a.light)%3B%0A%20%20const%20undo%20%3D%20recolour(materials%2C%20scheme)%3B%0A%20%20r.render(st.scene%2C%20cam)%3B%0A%20%20if%20(variant)%20variant(false)%3B%0A%20%20c.getContext(%222d%22).drawImage(r.domElement%2C%200%2C%200%2C%20c.width%2C%20c.height)%3B%0A%20%20undo()%3B%20c.classList.add(%22is-live%22)%3B%0A%7D%0A%2F%2F%20Bounds%20of%20what%20is%20actually%20shown%2C%20so%20a%20variant%20that%20hides%20parts%20is%20framed%20tightly.%0Afunction%20visibleBox(object)%20%7B%0A%20%20const%20box%20%3D%20new%20THREE.Box3()%2C%20part%20%3D%20new%20THREE.Box3()%3B%0A%20%20if%20(!object.traverseVisible)%20return%20box.setFromObject(object)%3B%0A%20%20object.traverseVisible((o)%20%3D%3E%20%7B%0A%20%20%20%20if%20(!o.geometry)%20return%3B%0A%20%20%20%20if%20(o.isInstancedMesh)%20%7B%20o.computeBoundingBox()%3B%20part.copy(o.boundingBox)%3B%20%7D%20else%20%7B%20if%20(!o.geometry.boundingBox)%20o.geometry.computeBoundingBox()%3B%20part.copy(o.geometry.boundingBox)%3B%20%7D%0A%20%20%20%20box.union(part.applyMatrix4(o.matrixWorld))%3B%0A%20%20%7D)%3B%0A%20%20return%20box%3B%0A%7D%0Afunction%20recolour(materials%2C%20scheme)%20%7B%0A%20%20const%20was%20%3D%20%5B%5D%3B%0A%20%20for%20(const%20%5Bk%2C%20hex%5D%20of%20Object.entries(scheme%20%7C%7C%20%7B%7D))%20if%20(materials%5Bk%5D)%20%7B%20was.push(%5Bmaterials%5Bk%5D%2C%20materials%5Bk%5D.color.getHex()%5D)%3B%20materials%5Bk%5D.color.setHex(hex)%3B%20%7D%0A%20%20return%20()%20%3D%3E%20was.forEach((%5Bm%2C%20hex%5D)%20%3D%3E%20m.color.setHex(hex))%3B%0A%7D%0A%0Aexport%20function%20ready(st)%20%7B%0A%20%20if%20(st)%20%7B%20if%20(st.renderer.compile)%20st.renderer.compile(st.scene%2C%20st.camera)%3B%20st.frame()%3B%20st.canvas.classList.add(%22is-live%22)%3B%20%7D%0A%20%20document.dispatchEvent(new%20Event(%22scene%3Aready%22))%3B%0A%7D%0A%0A%2F%2F%20Builds%20a%20lower%20scene%20ahead%20of%20time%2C%20so%20its%20camera%20is%20already%20showing%20a%0A%2F%2F%20picture%20when%20the%20visitor%20arrives%3A%20once%20the%20browser%20is%20idle%20after%20load%2C%20or%0A%2F%2F%20as%20soon%20as%20the%20canvas%20comes%20within%20two%20screens%2C%20whichever%20is%20first.%20Scenes%0A%2F%2F%20build%20one%20at%20a%20time%2C%20so%20the%20page%20never%20stalls%20on%20several%20at%20once.%0Alet%20buildQueue%20%3D%20Promise.resolve()%3B%0Aexport%20function%20soon(canvas%2C%20build)%20%7B%0A%20%20let%20done%20%3D%20false%3B%0A%20%20const%20go%20%3D%20()%20%3D%3E%20%7B%20if%20(done)%20return%3B%20done%20%3D%20true%3B%20io.disconnect()%3B%20buildQueue%20%3D%20buildQueue.then(()%20%3D%3E%20new%20Promise((res)%20%3D%3E%20%7B%20setTimeout(()%20%3D%3E%20%7B%20try%20%7B%20build()%3B%20%7D%20finally%20%7B%20setTimeout(res%2C%2060)%3B%20%7D%20%7D%2C%200)%3B%20%7D))%3B%20%7D%3B%0A%20%20const%20io%20%3D%20new%20IntersectionObserver((es)%20%3D%3E%20%7B%20if%20(es.some((e)%20%3D%3E%20e.isIntersecting))%20go()%3B%20%7D%2C%20%7B%20rootMargin%3A%20%22200%25%200px%22%20%7D)%3B%0A%20%20io.observe(canvas)%3B%0A%20%20const%20idle%20%3D%20window.requestIdleCallback%20%7C%7C%20((f)%20%3D%3E%20setTimeout(f%2C%201200))%3B%0A%20%20const%20later%20%3D%20()%20%3D%3E%20idle(go%2C%20%7B%20timeout%3A%204000%20%7D)%3B%0A%20%20if%20(document.readyState%20%3D%3D%3D%20%22complete%22)%20later()%3B%20else%20addEventListener(%22load%22%2C%20later%2C%20%7B%20once%3A%20true%20%7D)%3B%0A%7D%0A" } }</script>
<script type="module">
import { THREE, stage, studio, model, turntable, live, pointer, follow, ready, ease } from "druve/scene-kit";

const root = document.querySelector(".s-hero__scrub");
const canvas = root && root.querySelector("[data-scene]");
const WIDTH = 6.4;

function loadMap(url) {
  return new Promise((ok) => new THREE.TextureLoader().load(url, (t) => { t.colorSpace = THREE.NoColorSpace; ok(t); }, undefined, () => ok(null)));
}

function bakedLight(scale, top) {
  const group = new THREE.Group(), geo = new THREE.PlaneGeometry(1.3 * scale, 0.65 * scale);
  const mats = [
    { url: "assets/table-shadow.png", blending: THREE.MultiplyBlending, color: 0xffffff },
    { url: "assets/table-caustic.png", blending: THREE.AdditiveBlending, color: 0xb06a38 },
  ];
  mats.forEach(({ url, blending, color }, i) => loadMap(url).then((map) => {
    if (!map) return;
    const mat = new THREE.MeshBasicMaterial({ map, blending, color, transparent: true, premultipliedAlpha: blending === THREE.MultiplyBlending, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 - i });
    const plane = new THREE.Mesh(geo, mat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = top + 0.0006 * scale * (i + 1);
    plane.renderOrder = 2 + i;
    group.add(plane);
  }));
  return group;
}

function lift(scan) {
  scan.done.then(() => scan.group.traverse((o) => {
    if (!o.isMesh) return;
    if (o.name === "Tabletop") { o.material.color.setScalar(2.6); o.material.envMapIntensity = 1.6; }
    if (o.material && o.material.userData && o.material.userData.film) o.material.envMapIntensity = 2.2;
  }));
}

function direct(st, { diorama, state, look }) {
  st.draw = () => {
    const push = ease.smooth(0, 1, state.progress);
    diorama.position.x = st.wide ? 0.9 : 0;
    st.camera.position.set(2.3 - push * 0.7 + look.x * 0.4 + (st.wide ? 0.9 : 0), 2.5 - push * 0.4 + look.y * 0.2, 5.4 - push * 1.0);
    st.camera.lookAt(0.5 + (st.wide ? 0.9 : 0), 0.55, 0);
  };
}

function animate(st, { tick, look, ptr }) {
  live(st, (dt) => {
    const tx = ptr.active ? ptr.x / 6 : 0, ty = ptr.active ? ptr.y / 5 : 0;
    const energy = Math.abs(tx - look.x) + Math.abs(ty - look.y);
    look.x += (tx - look.x) * Math.min(1, dt * 2.2);
    look.y += (ty - look.y) * Math.min(1, dt * 2.2);
    return energy + tick(dt);
  });
}

function build() {
  const st = stage(canvas, { fov: 26 });
  if (!st) { ready(null); return; }
  st.renderer.setClearColor(0x000000, 0);
  studio(st, { key: 1.1, hdri: "assets/studio.hdr", intensity: 0.9 }).relight(0.7, 1.0);
  const scan = model("assets/pourover.glb", { width: WIDTH });
  const diorama = new THREE.Group();
  diorama.add(scan.group);
  st.scene.add(diorama);
  lift(scan);
  scan.done.then(() => { diorama.add(bakedLight(scan.size.scale, 0.035 * scan.size.scale)); st.request(); });
  const tick = turntable(st, diorama, canvas, { auto: 0.04, tilt: 0.06 });
  const state = follow(root, st), ptr = pointer(st, 0), look = { x: 0, y: 0 };
  direct(st, { diorama, state, look });
  animate(st, { tick, look, ptr });
  ready(st);
}

if (canvas) build();
</script>
<script type="module">
import { THREE, stage, studio, model, live, follow, chapters, soon, ready, ease } from "druve/scene-kit";

const section = document.querySelector(".s-craft");
const root = section && section.querySelector("[data-scrub]");
const canvas = section && section.querySelector("[data-scene]");
const WIDTH = 6.4, TOP = 0.035;
// shots in the model's own metres: camera and target as [x, height above the table, depth toward the viewer]
const SHOTS = [
  { cam: [0.14, 0.33, 0.36], at: [0.02, 0.2, 0.0] },
  { cam: [-0.1, 0.13, 0.36], at: [-0.15, 0.03, 0.1] },
  { cam: [0.4, 0.13, 0.3], at: [0.24, 0.03, 0.0] },
];
const a = new THREE.Vector3(), b = new THREE.Vector3();

function loadMap(url) {
  return new Promise((ok) => new THREE.TextureLoader().load(url, (t) => { t.colorSpace = THREE.NoColorSpace; ok(t); }, undefined, () => ok(null)));
}

function bakedLight(scale) {
  const group = new THREE.Group(), geo = new THREE.PlaneGeometry(1.3 * scale, 0.65 * scale);
  [["assets/table-shadow.png", THREE.MultiplyBlending, 0xffffff], ["assets/table-caustic.png", THREE.AdditiveBlending, 0xb06a38]].forEach(([url, blending, color], i) => loadMap(url).then((map) => {
    if (!map) return;
    const mat = new THREE.MeshBasicMaterial({ map, blending, color, transparent: true, premultipliedAlpha: blending === THREE.MultiplyBlending, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 - i });
    const plane = new THREE.Mesh(geo, mat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = TOP * scale + 0.0006 * scale * (i + 1);
    plane.renderOrder = 2 + i;
    group.add(plane);
  }));
  return group;
}

function shotAt(p, k) {
  const t = Math.min(0.999, Math.max(0, p)) * SHOTS.length, i = Math.floor(t), f = ease.smooth(0.8, 1.0, t - i);
  const s0 = SHOTS[i], s1 = SHOTS[Math.min(SHOTS.length - 1, i + 1)];
  const put = (v, key) => v.set(...[0, 1, 2].map((n) => (s0[key][n] + (s1[key][n] - s0[key][n]) * f) * k)).add(new THREE.Vector3(0, TOP * k, 0));
  put(a, "cam");
  put(b, "at");
}

function lift(scan) {
  scan.done.then(() => scan.group.traverse((o) => {
    if (!o.isMesh) return;
    if (o.name === "Tabletop") { o.material.color.setScalar(2.6); o.material.envMapIntensity = 1.6; }
    if (o.material && o.material.userData && o.material.userData.film) o.material.envMapIntensity = 2.2;
  }));
}

function direct(st, { state, scale }) {
  st.draw = () => {
    shotAt(state.progress, scale.k);
    st.camera.position.copy(a);
    st.camera.lookAt(b);
  };
}

function build() {
  const st = stage(canvas, { fov: 32 });
  if (!st) { ready(null); return; }
  st.renderer.setClearColor(0x000000, 0);
  st.camera.near = 0.04;
  st.camera.updateProjectionMatrix();
  studio(st, { key: 1.1, hdri: "assets/studio.hdr", intensity: 0.9 }).relight(0.7, 1.0);
  const scan = model("assets/pourover.glb", { width: WIDTH }), scale = { k: WIDTH / 1.3 };
  st.scene.add(scan.group);
  lift(scan);
  scan.done.then(() => { scale.k = scan.size.scale; st.scene.add(bakedLight(scale.k)); st.request(); });
  const state = follow(root, st);
  chapters(root);
  direct(st, { state, scale });
  ready(st);
}

if (canvas) soon(canvas, build);
</script>
</body>
</html>
```

## Run it

```bash
# save the file below as index.html and open it in a browser
# or serve the folder: npx serve .
```

## Quality checks

- **Check** (hero): accent "Over" has capitals; script faces read best in lowercase
- **Check** (hero): no textures or maps: surfaces will look flat (add a brushed, engraved or printed detail)
- **Check** (craft): no textures or maps: surfaces will look flat (add a brushed, engraved or printed detail)

## Keep building

Paste this line into your next request to keep the same palette, type and stack:

```text
druve-project {"v":1,"title":"Pour Over","palette":"paper-terracotta","fonts":"editorial","stack":"html","accent":null}
```

Nothing was run or previewed. Open the page and look at it in both themes before shipping.
