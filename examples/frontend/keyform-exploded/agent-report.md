# Keyform

Built 6 of 6 section(s) in 6 model call(s).

## Design decisions

- **What:** landing page, bold register, single HTML file
- **Palette:** obsidian, brushed steel and pale silver (light and dark)
- **Type:** Syncopate for headings, Manrope for text, Shadows Into Light mixed into headings
- **Scroll:** smooth scrolling with Lenis and GSAP ScrollTrigger (reveals, parallax, pinning, scroll-scrubbed sequences, scroll-feel zones, slide-up pages)
- **Depth:** WebGL scene in the hero section, studio-lit, with a static SVG fallback
- **Intro:** a blueprint drawing of the subject draws itself while the page loads, then slides away
- **Opening:** the 3D stage settles into a framed card inside the page margins and scrolls on, while the scene eases back
- **Exploded view:** requested, so the scene must burst into labelled, individually detailed parts
- **Ribbon:** one thick, smooth line in the accent colour draws itself across the gap after features, joining it to the next section
- **Product configurator:** the showcase renders the real 3D model, which the visitor drags to turn, with finish and view pickers and per-finish specs
- **Interaction:** hover moments (reveal, tilt, magnet, lift), finished buttons, accordions and sliders; touch and keyboard see everything
- **Sections:** intro → hero → features → showcase → how → cta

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
<title>Keyform</title>
<script>(function(){var r=document.documentElement;document.addEventListener("scene:ready",function(){r.setAttribute("data-scene-ready","")});try{var k="site-theme",s=localStorage.getItem(k),d=true;r.setAttribute("data-theme",s||(d?"dark":"light"))}catch(e){r.setAttribute("data-theme","dark")}})();</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syncopate:wght@400;700&family=Manrope:wght@400;700&family=Shadows+Into+Light:wght@400&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lenis@1.3.28/dist/lenis.css">
<style>
:root, [data-theme="light"] { --bg: #EEF0F2; --surface: #FFFFFF; --ink: #0D1116; --muted: #4B5560; --line: #D5DAE0; --accent: #34446E; --accent-ink: #FFFFFF; }
[data-theme="dark"] { --bg: #0A0E12; --surface: #12181E; --ink: #E8EBEE; --muted: #9AA4AE; --line: #232B33; --accent: #C3C8DC; --accent-ink: #0A0E12; }
:root {
  --font-display: 'Syncopate', ui-sans-serif, sans-serif;
  --font-body: 'Manrope', ui-sans-serif, sans-serif;
  --font-accent: 'Shadows Into Light', cursive;
  --accent-scale: 0.8;
  --display-weight: 700;
  --display-tracking: 0.01em; --display-case: uppercase;
  --step--1: clamp(0.83rem, 0.8rem + 0.15vw, 0.9rem); --step-0: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
  --step-1: clamp(1.2rem, 1.1rem + 0.5vw, 1.45rem); --step-2: clamp(1.45rem, 1.25rem + 1vw, 2rem);
  --step-3: clamp(1.7rem, 1.3rem + 1.6vw, 2.6rem); --step-4: clamp(1.9rem, 1.3rem + 2.6vw, 3.4rem);
  --step-5: clamp(2.2rem, 1.4rem + 3.6vw, 4.6rem);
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
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  [data-hover="reveal"] > [data-hover-layer] { position: absolute; inset: 0; pointer-events: none; opacity: 0; -webkit-mask-image: radial-gradient(circle 9rem at var(--mx, 50%) var(--my, 50%), #000 55%, transparent); mask-image: radial-gradient(circle 9rem at var(--mx, 50%) var(--my, 50%), #000 55%, transparent); transition: opacity var(--dur-2) var(--ease); }
  [data-hover="reveal"].is-hover > [data-hover-layer] { opacity: 1; }
  [data-hover="lift"] [data-hover-show] { opacity: 0; transform: translateY(0.75rem); transition: opacity var(--dur-2) var(--ease), transform var(--dur-2) var(--ease); }
  [data-hover="lift"].is-hover [data-hover-show], [data-hover="lift"]:focus-within [data-hover-show] { opacity: 1; transform: none; }
  [data-hover="lift"] [data-hover-show]:nth-child(2) { transition-delay: 60ms; } [data-hover="lift"] [data-hover-show]:nth-child(3) { transition-delay: 120ms; }
}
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
[data-slide] { position: relative; background: var(--bg); border-radius: var(--radius-l) var(--radius-l) 0 0; box-shadow: 0 -1px 0 var(--line), 0 -1.5rem 3rem rgb(0 0 0 / 0.28); }
.is-under { position: sticky; }
.slide-shade { position: absolute; inset: 0; z-index: 30; background: var(--bg); opacity: 0; pointer-events: none; }
.s-intro { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; padding: var(--space-7) var(--space-5); color: var(--ink); background: linear-gradient(color-mix(in srgb, var(--muted) 16%, transparent) 1px, transparent 1px) 0 0 / 2.5rem 2.5rem, linear-gradient(90deg, color-mix(in srgb, var(--muted) 16%, transparent) 1px, transparent 1px) 0 0 / 2.5rem 2.5rem, radial-gradient(circle at 50% 45%, var(--surface), var(--bg) 70%); transition: transform 1.1s cubic-bezier(0.76, 0, 0.24, 1), visibility 0s linear 1.1s; animation: intro-fallback 1ms 10s forwards; }
.s-intro svg { width: min(80vw, 30rem); height: auto; max-height: 62vh; color: var(--muted); }
.s-intro [pathLength] { stroke-dasharray: 1; stroke-dashoffset: 1; animation: intro-draw 1.4s var(--ease) forwards; animation-delay: calc(var(--i, 0) * 55ms); }
.s-intro text { opacity: 0; animation: intro-fade 0.6s 1.3s forwards; }
.intro-title { position: absolute; left: var(--space-5); top: var(--space-5); margin: 0; font-family: var(--font-display); font-size: var(--step-0); letter-spacing: 0.35em; text-transform: uppercase; }
.intro-count { position: absolute; right: var(--space-5); bottom: var(--space-5); margin: 0; font-family: var(--font-display); font-size: var(--step-3); font-variant-numeric: tabular-nums; }
.intro-note { position: absolute; left: var(--space-5); bottom: var(--space-5); margin: 0; font-size: var(--step--1); letter-spacing: 0.3em; text-transform: uppercase; color: var(--muted); }
.s-intro.is-out { transform: translateY(-100%); visibility: hidden; }
.intro-lock, .intro-lock body { overflow: hidden; }
@keyframes intro-draw { to { stroke-dashoffset: 0; } } @keyframes intro-fade { to { opacity: 1; } } @keyframes intro-fallback { to { visibility: hidden; } }
@media (prefers-reduced-motion: reduce) { .s-intro { display: none; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }

.s-hero { height: 520vh; background: var(--bg); }
.s-hero__stage { position: sticky; top: 0; height: 100vh; overflow: hidden; background: radial-gradient(70% 60% at 64% 52%, color-mix(in oklab, var(--surface) 82%, var(--accent) 9%), var(--bg) 80%); }
.s-hero__canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 1.2s var(--ease); }
.s-hero__canvas.is-live { opacity: 1; }
.s-hero__fallback { position: absolute; inset: 0; margin: auto; width: min(80vw, 34rem); height: auto; color: var(--muted); transition: opacity var(--dur-3) var(--ease); }
.s-hero__canvas.is-live ~ .s-hero__fallback { opacity: 0; }
.s-hero__lines { position: absolute; inset: 0; width: 100%; height: 100%; color: var(--muted); }
.s-hero__lines line { stroke: currentColor; stroke-width: 1; }
.s-hero__lines circle { fill: var(--bg); stroke: var(--ink); }
.s-hero__spots span { position: absolute; left: 0; top: 0; margin-top: -0.75em; padding-inline: 0.7rem; font-size: var(--step--1); letter-spacing: 0.12em; text-transform: uppercase; white-space: nowrap; }
.s-hero__spots span[data-side="left"] { text-align: right; }
.s-hero__spots b { font-weight: 400; color: var(--muted); }
.s-hero__spots i { font-style: normal; display: none; }
.s-hero__spots, .s-hero__lines { opacity: 0; transition: opacity var(--dur-3) var(--ease); }
.s-hero.is-exploded .s-hero__spots, .s-hero.is-exploded .s-hero__lines { opacity: 1; }
.s-hero__chapter { position: absolute; inset: auto var(--space-5) var(--space-7); opacity: 0; transform: translateY(1.5rem); transition: opacity var(--dur-3) var(--ease), transform var(--dur-3) var(--ease); pointer-events: none; }
.s-hero__chapter.is-active { opacity: 1; transform: none; pointer-events: auto; }
.s-hero__chapter h1, .s-hero__chapter h2 { font-size: var(--step-3); max-width: 14ch; }
.s-hero__chapter .lede { max-width: 30ch; }
.s-hero__legend { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: var(--space-1) var(--space-5); font-size: var(--step--1); color: var(--muted); }
.s-hero__legend b { font-weight: 400; color: var(--ink); margin-right: var(--space-2); }
@media (min-width: 48rem) {
  .s-hero__spots i { display: inline; }
  .s-hero__legend { display: none; }
  .s-hero__chapter { inset: 50% auto auto max(var(--space-6), calc((100vw - var(--container)) / 2)); width: 28rem; translate: 0 -50%; }
  .s-hero__chapter--low { inset: auto auto var(--space-7) max(var(--space-6), calc((100vw - var(--container)) / 2)); translate: none; width: 20rem; }
}
@media (prefers-reduced-motion: reduce) {
  .s-hero { height: auto; }
  .s-hero__stage { position: relative; height: auto; padding: var(--space-8) var(--space-5); display: grid; gap: var(--space-6); }
  .s-hero__fallback, .s-hero__chapter, .s-hero__chapter--low { position: relative; inset: auto; translate: none; opacity: 1; transform: none; width: auto; }
  .s-hero__spots, .s-hero__lines, .s-hero__canvas { display: none; }
  .s-hero__legend { display: flex; }
}

.s-features { padding-block: var(--space-8); background: var(--bg); }
.s-features__grid { display: grid; gap: var(--space-7); align-items: center; }
.s-features__copy { display: grid; gap: var(--space-4); }
.s-features h2 { font-size: var(--step-3); max-width: 14ch; margin: 0; }
.s-features__tabs { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-3); }
.s-features__tabs button { padding: var(--space-2) var(--space-4); border: 1px solid var(--line); border-radius: var(--radius-pill); background: transparent; font-size: var(--step--1); letter-spacing: 0.04em; cursor: pointer; transition: background var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease), scale var(--dur-1) var(--ease); }
.s-features__tabs button:hover { border-color: color-mix(in oklab, var(--ink) 45%, transparent); }
.s-features__tabs button:active { scale: 0.97; }
.s-features__tabs [aria-checked="true"] { background: color-mix(in oklab, var(--ink) 12%, transparent); border-color: var(--ink); }
.s-features__panels { min-height: 6.5em; }
.s-features__panels p { margin: 0; max-width: 46ch; color: var(--muted); }
.s-features__figure { margin: 0; display: grid; place-items: center; aspect-ratio: 4 / 3; border-radius: var(--radius-l); background: radial-gradient(70% 70% at 50% 45%, color-mix(in oklab, var(--ink) 7%, var(--surface)), var(--surface)); box-shadow: inset 0 0 0 1px var(--line), 0 18px 40px -24px color-mix(in oklab, var(--bg) 70%, transparent); color: var(--ink); }
.s-features__figure svg { grid-area: 1 / 1; width: 82%; height: auto; }
@media (min-width: 48rem) {
  .s-features__grid { grid-template-columns: 1fr 1.15fr; }
}

.s-showcase { padding-block: var(--space-8); background: var(--surface); }
.s-showcase__grid { display: grid; gap: var(--space-6); }
.s-showcase__head { display: grid; gap: var(--space-3); }
.s-showcase h2 { font-size: var(--step-3); max-width: 15ch; margin: 0; }
.s-showcase__stage { position: relative; aspect-ratio: 4 / 3; border-radius: var(--radius-l); overflow: hidden; background: radial-gradient(70% 60% at 50% 42%, color-mix(in oklab, var(--ink) 8%, var(--bg)), var(--bg) 80%); box-shadow: inset 0 0 0 1px var(--line); }
.s-showcase__stage::before { content: ""; position: absolute; inset: auto 16% 12%; height: 12%; border-radius: 50%; background: radial-gradient(closest-side, color-mix(in oklab, var(--bg) 45%, transparent), transparent); }
.s-showcase__stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
.s-showcase__stage svg { position: absolute; inset: 24% 14%; width: 72%; height: auto; color: var(--muted); transition: opacity var(--dur-3) var(--ease); }
.s-showcase__stage canvas.is-live ~ svg { opacity: 0; }
.s-showcase__hint { position: absolute; left: var(--space-4); bottom: var(--space-3); margin: 0; font-size: var(--step--1); color: var(--muted); pointer-events: none; }
.s-showcase__controls { display: grid; gap: var(--space-5); align-content: start; }
.s-showcase__group { display: grid; gap: var(--space-2); }
.s-showcase__label { margin: 0; font-size: var(--step--1); color: var(--muted); }
.s-showcase__finishes { display: flex; flex-wrap: wrap; gap: var(--space-2); }
.s-showcase__finishes button, .s-showcase__views button { border: 1px solid var(--line); background: transparent; cursor: pointer; transition: border-color var(--dur-1) var(--ease), background var(--dur-1) var(--ease), scale var(--dur-1) var(--ease); }
.s-showcase__finishes button { display: inline-flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-4) var(--space-2) var(--space-2); border-radius: var(--radius-pill); }
.s-showcase__finishes button:hover, .s-showcase__views button:hover { border-color: color-mix(in oklab, var(--ink) 45%, transparent); }
.s-showcase__finishes button:active, .s-showcase__views button:active { scale: 0.97; }
.s-showcase [aria-checked="true"] { border-color: var(--ink); background: color-mix(in oklab, var(--ink) 10%, transparent); }
.s-showcase__swatch { width: 1.75rem; height: 1.75rem; border-radius: 50%; background: var(--bg); box-shadow: inset 0 0 0 1px var(--line), 0 2px 6px -2px color-mix(in oklab, var(--bg) 80%, transparent); }
.s-showcase__views { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-2); }
.s-showcase__views button { display: grid; gap: var(--space-1); padding: var(--space-1) var(--space-1) var(--space-2); border-radius: var(--radius-m); font-size: var(--step--1); color: var(--muted); }
.s-showcase__views canvas { width: 100%; aspect-ratio: 4 / 3; border-radius: calc(var(--radius-m) - 4px); background: var(--bg); }
.s-showcase__views [aria-checked="true"] { color: var(--ink); }
.s-showcase__spec { display: grid; margin: 0; border-top: 1px solid var(--line); }
.s-showcase__spec div { display: flex; justify-content: space-between; gap: var(--space-4); padding-block: var(--space-3); border-bottom: 1px solid var(--line); }
.s-showcase__spec dt { color: var(--muted); }
.s-showcase__spec dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; }
@media (min-width: 48rem) {
  .s-showcase__grid { grid-template-columns: 1.6fr 1fr; align-items: start; }
  .s-showcase__head { grid-column: 1 / -1; }
}

.s-how { padding-block: var(--space-8) calc(var(--space-8) * 1.4); background: var(--bg); }
.s-how h2 { font-size: var(--step-3); max-width: 16ch; }
.s-how__steps { list-style: none; padding: 0; margin: var(--space-7) 0 0; display: grid; gap: var(--space-5); }
.s-how__steps li { padding-top: var(--space-5); border-top: 1px solid var(--line); }
.s-how__steps span { font-size: var(--step--1); letter-spacing: 0.2em; color: var(--muted); }
.s-how__steps h3 { font-size: var(--step-1); margin: var(--space-2) 0; }
.s-how__steps p { color: var(--muted); margin: 0; }
@media (min-width: 48rem) { .s-how__steps { grid-template-columns: repeat(3, 1fr); } }

.s-cta { padding-block: var(--space-8) var(--space-6); background: linear-gradient(var(--surface), color-mix(in oklab, var(--accent) 16%, var(--bg))); }
.s-cta__inner { display: grid; justify-items: center; gap: var(--space-6); text-align: center; }
.s-cta h2 { font-size: var(--step-4); max-width: 12ch; }
.s-cta__btn { padding: var(--space-4) var(--space-7); letter-spacing: 0.14em; text-transform: uppercase; font-size: var(--step--1); }
.s-cta__foot { margin-top: var(--space-8); color: var(--muted); font-size: var(--step--1); }
</style>
</head>
<body>
<main>
<div class="s-intro">
  <svg viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="A rough blueprint of a compact mechanical keyboard with dimension lines">
    <path pathLength="1" stroke-width="0.6" d="M14 100h292M160 14v172"/>
    <path pathLength="1" stroke-width="1.5" d="M40 60c0-6 4-10 10-10h220c6 0 10 4 10 10v76c0 6-4 10-10 10H50c-6 0-10-4-10-10z"/>
    <path pathLength="1" stroke-width="0.9" d="M52 62h18v16H52zM74 62h18v16H74zM96 62h18v16H96zM118 62h18v16h-18zM140 62h18v16h-18zM162 62h18v16h-18zM184 62h18v16h-18zM206 62h18v16h-18zM228 62h18v16h-18z"/>
    <path pathLength="1" stroke-width="0.9" d="M52 84h18v16H52zM74 84h18v16H74zM96 84h18v16H96zM118 84h18v16h-18zM140 84h18v16h-18zM162 84h18v16h-18zM184 84h18v16h-18zM206 84h18v16h-18zM228 84h40v16h-40z"/>
    <path pathLength="1" stroke-width="0.9" d="M52 106h18v16H52zM74 106h18v16H74zM96 106h106v16H96zM206 106h18v16h-18zM228 106h18v16h-18z"/>
    <path pathLength="1" stroke-width="1.2" d="M261 69c0-5 4-8 8-8s8 3 8 8-4 8-8 8-8-3-8-8z"/>
    <path pathLength="1" stroke-width="0.5" d="M40 160h240M40 156v8M280 156v8M296 50v96M292 50h8M292 146h8"/>
    <path pathLength="1" stroke-width="0.5" d="M269 61l18-22h22"/>
    <text x="160" y="176" font-size="7" fill="currentColor" stroke="none" text-anchor="middle">60% LAYOUT / 1:2</text>
    <text x="287" y="35" font-size="7" fill="currentColor" stroke="none">KNOB</text>
  </svg>
</div>

<header class="s-hero" data-portal="frame" data-feel="heavy">
  <div class="s-hero__stage" data-stage>
    <canvas class="s-hero__canvas" data-scene aria-hidden="true"></canvas>
    <svg class="s-hero__fallback" viewBox="0 0 320 140" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" role="img" aria-label="The Keyform keyboard: a black 61-key board with white modifier keys and a glowing edge">
      <path d="M20 24c0-6 4-10 10-10h260c6 0 10 4 10 10v92c0 6-4 10-10 10H30c-6 0-10-4-10-10z"/>
      <path d="M36 30h248M36 54h248M36 78h248M36 102h248" stroke-dasharray="16 6"/>
    </svg>
    <svg class="s-hero__lines" aria-hidden="true"><g><line/><circle r="3"/></g><g><line/><circle r="3"/></g><g><line/><circle r="3"/></g><g><line/><circle r="3"/></g><g><line/><circle r="3"/></g></svg>
    <div class="s-hero__spots" aria-hidden="true">
      <span><b>[01]</b> <i>Doubleshot keycaps</i></span><span><b>[02]</b> <i>Linear switches</i></span><span><b>[03]</b> <i>Anodised plate</i></span><span><b>[04]</b> <i>Hot-swap PCB</i></span><span><b>[05]</b> <i>Milled case, RGB edge</i></span>
    </div>

    <div class="s-hero__chapter" data-at="-1,0.2">
      <h1>Sixty-one keys, one <span data-accent>edge</span></h1>
      <p class="lede">A compact board with a glowing rim. Keep scrolling and we take it apart.</p>
    </div>
    <div class="s-hero__chapter" data-at="0.23,0.4">
      <h2>Legends that go all the way <span data-accent>through</span></h2>
      <p class="lede">Two plastics moulded as one, so the letters never wear off.</p>
    </div>
    <div class="s-hero__chapter s-hero__chapter--low" data-at="0.43,0.74">
      <h2>Five layers, all <span data-accent>serviceable</span></h2>
      <ol class="s-hero__legend">
        <li><b>01</b> Keycaps</li><li><b>02</b> Switches</li><li><b>03</b> Plate</li><li><b>04</b> PCB</li><li><b>05</b> Case</li>
      </ol>
    </div>
  </div>
</header>

<section class="s-features" id="craft">
  <div class="wrap s-features__grid">
    <div class="s-features__copy">
      <h2 data-split>Made to be <span data-accent>opened</span></h2>
      <p class="lede" data-reveal>Every layer comes out with the tool in the box, and goes back the same way.</p>
      <div class="s-features__tabs" data-choose="topic" aria-label="What makes it serviceable" data-reveal>
        <button type="button" data-value="gasket">Gasket mount</button>
        <button type="button" data-value="swap">Hot-swap</button>
        <button type="button" data-value="firmware">Open firmware</button>
      </div>
      <div class="s-features__panels">
        <p data-when="topic:gasket">The plate floats on strips of silicone instead of screwing to the case, so every key lands soft and the sound stays low.</p>
        <p data-when="topic:swap">Pull any switch with your fingers and press in another. The sockets take the pins, so there is nothing to solder.</p>
        <p data-when="topic:firmware">Remap any key, build layers and set the lighting from a browser tab. Your layout lives on the board, not the computer.</p>
      </div>
    </div>
    <figure class="s-features__figure" data-hover="tilt">
      <svg data-when="topic:gasket" viewBox="0 0 320 220" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="The plate resting on two soft silicone strips inside the case">
        <path d="M22 172c60 2 216 1 276-1M24 172c-2-34 0-70 2-96M296 171c3-31 1-66-1-95"/>
        <path d="M58 118c40-2 164-1 204 1" stroke-width="5"/>
        <path d="M60 132c8-6 14 6 22 0s14 6 22 0 14 6 22 0M196 132c8-6 14 6 22 0s14 6 22 0 14 6 22 0" stroke-width="1.6"/>
        <path d="M90 116V84M130 116V84M170 116V84M210 116V84" stroke-width="1.4"/>
        <path d="M82 84c6-12 10-14 16-1M122 84c6-12 10-14 16-1M162 84c6-12 10-14 16-1M202 84c6-12 10-14 16-1" stroke-width="1.4"/>
        <path d="M262 64c10 8 14 22 8 38" stroke-width="1.2"/><path d="M266 100l4 4 3-6" stroke-width="1.2"/>
      </svg>
      <svg data-when="topic:swap" hidden viewBox="0 0 320 220" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="A switch lifting out of its socket on the board">
        <path d="M40 176c78 2 162 1 240-1" stroke-width="5"/>
        <path d="M126 168c1-7 0-12 1-16h66c1 5 0 10 1 16"/>
        <path d="M128 112c-1-20 1-34 0-46h64c1 14-1 28 0 46zM138 66c4-12 40-13 44 0"/>
        <path d="M150 112v14M170 112v18" stroke-width="1.5"/>
        <path d="M160 58c0-12 0-22 1-34M150 34c4-6 7-9 11-11 4 2 7 5 10 11" stroke-width="1.4"/>
      </svg>
      <svg data-when="topic:firmware" hidden viewBox="0 0 320 220" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="A grid of keys with one key being remapped">
        <path d="M30 60h36v30H30zM72 60h36v30H72zM114 60h36v30h-36zM156 60h36v30h-36zM198 60h36v30h-36zM240 60h50v30h-50zM30 96h52v30H30zM88 96h36v30H88zM130 96h36v30h-36zM172 96h36v30h-36zM214 96h76v30h-76zM30 132h260v30H30z"/>
        <path d="M156 60h36v30h-36z" stroke-width="3.2"/>
        <path d="M174 52c10-20 40-26 62-18M230 28l7 6-8 5" stroke-width="1.4"/>
      </svg>
    </figure>
  </div>
</section>

<section class="s-showcase" id="colourways">
  <div class="wrap s-showcase__grid">
    <div class="s-showcase__head">
      <h2 data-split>Pick a finish, turn it <span data-accent>over</span></h2>
      <p class="lede" data-reveal>Same milled case and switches in every finish. Only the colours change.</p>
    </div>
    <div class="s-showcase__stage">
      <canvas id="colourways-view" data-screen="three-quarter" data-colourway="" data-orbit role="img" aria-label="Keyform, rendered in the chosen finish; drag to turn it"></canvas>
      <svg viewBox="0 0 320 140" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M20 24c0-6 4-10 10-10h260c6 0 10 4 10 10v92c0 6-4 10-10 10H30c-6 0-10-4-10-10z"/><path d="M36 34h248M36 58h248M36 82h248M36 106h248" stroke-dasharray="16 6"/></svg>
      <p class="s-showcase__hint">Drag to turn it</p>
    </div>
    <div class="s-showcase__controls">
      <div class="s-showcase__group">
        <p class="s-showcase__label" id="finish-label">Finish</p>
        <div class="s-showcase__finishes" data-choose="colourway" data-for="#colourways-view, #colourways .s-showcase__views canvas" aria-labelledby="finish-label">
          <button type="button" data-value=""><canvas class="s-showcase__swatch" data-screen="detail" data-colourway="" aria-hidden="true"></canvas>Obsidian</button>
          <button type="button" data-value="light"><canvas class="s-showcase__swatch" data-screen="detail" data-colourway="light" aria-hidden="true"></canvas>Glacier</button>
          <button type="button" data-value="accent"><canvas class="s-showcase__swatch" data-screen="detail" data-colourway="accent" aria-hidden="true"></canvas>Ember</button>
        </div>
      </div>
      <div class="s-showcase__group">
        <p class="s-showcase__label" id="view-label">View</p>
        <div class="s-showcase__views" data-choose="screen" data-for="#colourways-view" aria-labelledby="view-label">
          <button type="button" data-value="three-quarter"><canvas data-screen="three-quarter" data-colourway="" aria-hidden="true"></canvas><span>Angle</span></button>
          <button type="button" data-value="top"><canvas data-screen="top" data-colourway="" aria-hidden="true"></canvas><span>Above</span></button>
          <button type="button" data-value="profile"><canvas data-screen="profile" data-colourway="" aria-hidden="true"></canvas><span>Profile</span></button>
          <button type="button" data-value="detail"><canvas data-screen="detail" data-colourway="" aria-hidden="true"></canvas><span>Detail</span></button>
        </div>
      </div>
      <dl class="s-showcase__spec" data-when="colourway:"><div><dt>Keycaps</dt><dd>Black PBT, white modifiers</dd></div><div><dt>Switches</dt><dd>Linear, 45 g</dd></div><div><dt>Case</dt><dd>Obsidian, rainbow edge</dd></div></dl>
      <dl class="s-showcase__spec" data-when="colourway:light" hidden><div><dt>Keycaps</dt><dd>Navy alphas, frost modifiers</dd></div><div><dt>Switches</dt><dd>Silent tactile, 55 g</dd></div><div><dt>Case</dt><dd>Glacier silver</dd></div></dl>
      <dl class="s-showcase__spec" data-when="colourway:accent" hidden><div><dt>Keycaps</dt><dd>Smoke alphas, ember modifiers</dd></div><div><dt>Switches</dt><dd>Heavy linear, 62 g</dd></div><div><dt>Case</dt><dd>Smoked bronze</dd></div></dl>
    </div>
  </div>
</section>

<section class="s-how" id="process" data-slide>
  <div class="wrap">
    <h2 data-split>From box to <span data-accent>desk</span></h2>
    <ol class="s-how__steps">
      <li data-reveal><span>01</span><h3>Register</h3><p>Leave your email. No payment, no obligation.</p></li>
      <li data-reveal><span>02</span><h3>Choose</h3><p>Pick the case colour and the switches when your turn comes.</p></li>
      <li data-reveal><span>03</span><h3>Type</h3><p>It ships built, tested and ready to plug in.</p></li>
    </ol>
  </div>
</section>

<section class="s-cta" id="register" data-slide>
  <div class="wrap s-cta__inner">
    <h2 data-split>Reserve a <span data-accent>board</span></h2>
    <a class="btn btn--solid s-cta__btn" href="#top" data-hover="magnet"><span>Reserve yours</span></a>
  </div>
  <footer class="wrap s-cta__foot"><p>Keyform, a demonstration page.</p></footer>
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
  add("intro-title", "Keyform"); add("intro-note", "Loading"); var count = add("intro-count", "000");
  el.querySelectorAll("[pathLength]").forEach(function (p, i) { p.style.setProperty("--i", i); });
  var need = [document.fonts ? document.fonts.ready : 0, new Promise(function (r) { if (document.readyState === "complete") r(); else window.addEventListener("load", r, { once: true }); }), new Promise(function (r) { setTimeout(r, 1800); })];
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
  var RIBBONS = ["s-features"];
  gsap.registerPlugin(ST);
  var lenis = new libs.Lenis({ lerp: 0.07, wheelMultiplier: 0.62, touchMultiplier: 1.1 });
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
  var landing = function (t) {
    if (t.reelAnchor) return t.reelAnchor();
    var cover = t.classList && t.classList.contains("is-under") ? t.nextElementSibling : null, st = cover && ST.getAll().filter(function (x) { return x.trigger === cover; })[0];
    if (st) return st.start;
    if (typeof t.offsetTop !== "number") return t.getBoundingClientRect().top + window.scrollY;
    var y = 0;
    for (var n = t; n; n = n.offsetParent) y += n.offsetTop;
    return y;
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
  document.querySelectorAll("[data-track]").forEach(function (el) { var row = el.querySelector("[data-track-row]"); if (!row) return; var far = function () { return Math.max(0, row.scrollWidth - el.clientWidth); }; gsap.to(row, { x: function () { return -far(); }, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: function () { return "+=" + far(); }, pin: true, scrub: true, invalidateOnRefresh: true } }); });
  document.querySelectorAll("[data-reel]").forEach(function (el) {
    var rows = Array.prototype.slice.call(el.querySelectorAll("[data-reel-row]")), stage = el.querySelector("[data-reel-stage]") || el, wrap = rows[0] && rows[0].parentNode;
    if (!rows.length) return;
    el.classList.add("is-reel");
    var vh = window.innerHeight, S0 = 0.9, R = 24, PACE = 1.6, sum = function (a, b) { return a + b; };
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
  var layer = 2;
  document.querySelectorAll("[data-slide]").forEach(function (el) { var prev = el.previousElementSibling; if (prev && prev.hasAttribute("data-portal")) return; el.style.zIndex = layer++; gsap.fromTo(el, { y: "12vh" }, { y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: true } }); if (!prev || prev.hasAttribute("data-reel")) return; var chrome = Array.prototype.some.call(prev.querySelectorAll("*"), function (n) { return getComputedStyle(n).position === "fixed"; }); if (chrome) return; var stick = function () { prev.style.top = (window.innerHeight - prev.offsetHeight) + "px"; }; prev.classList.add("is-under"); stick(); window.addEventListener("resize", stick); ST.create({ trigger: el, start: "top top", onEnter: function () { prev.style.visibility = "hidden"; }, onLeaveBack: function () { prev.style.visibility = ""; } }); var shade = document.createElement("div"); shade.className = "slide-shade"; prev.appendChild(shade); gsap.fromTo(shade, { opacity: 0 }, { opacity: 0.65, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } }); });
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
  var offs = [initAccordions(), initSliders(), initSplits(), initDisclosures()];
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

initMotion({ gsap: window.gsap, ScrollTrigger: window.ScrollTrigger, Lenis: window.Lenis });
initHover({ glass: false });
</script>
<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/", "druve/scene-kit": "data:text/javascript,%2F%2F%20Druve%20scene%20kit%3A%20the%20parts%20of%20a%20photographed-looking%2C%20scroll-driven%203D%0A%2F%2F%20scene%20that%20never%20change%20between%20products%2C%20so%20section%20code%20only%20describes%0A%2F%2F%20the%20object.%20Plain%20three.js%3B%20works%20in%20any%20stack.%0Aimport%20*%20as%20THREE%20from%20%22three%22%3B%0Aimport%20%7B%20RoundedBoxGeometry%20%7D%20from%20%22three%2Faddons%2Fgeometries%2FRoundedBoxGeometry.js%22%3B%0Aimport%20%7B%20EffectComposer%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FEffectComposer.js%22%3B%0Aimport%20%7B%20RenderPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FRenderPass.js%22%3B%0Aimport%20%7B%20UnrealBloomPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FUnrealBloomPass.js%22%3B%0Aimport%20%7B%20ShaderPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FShaderPass.js%22%3B%0Aimport%20%7B%20OutputPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FOutputPass.js%22%3B%0A%0Aexport%20%7B%20THREE%20%7D%3B%0A%0Aexport%20const%20ease%20%3D%20%7B%0A%20%20clamp%3A%20(x%2C%20a%20%3D%200%2C%20b%20%3D%201)%20%3D%3E%20Math.min(b%2C%20Math.max(a%2C%20x))%2C%0A%20%20mix%3A%20(a%2C%20b%2C%20t)%20%3D%3E%20a%20%2B%20(b%20-%20a)%20*%20t%2C%0A%20%20smooth%3A%20(a%2C%20b%2C%20x)%20%3D%3E%20%7B%20const%20t%20%3D%20Math.min(1%2C%20Math.max(0%2C%20(x%20-%20a)%20%2F%20(b%20-%20a)))%3B%20return%20t%20*%20t%20*%20(3%20-%202%20*%20t)%3B%20%7D%2C%0A%20%20out3%3A%20(t)%20%3D%3E%201%20-%20(1%20-%20t)%20**%203%2C%0A%7D%3B%0A%0A%2F%2F%20Renderer%2C%20camera%20and%20render-on-demand.%20null%20when%20motion%20is%20reduced%20or%0A%2F%2F%20WebGL%20is%20missing%2C%20so%20the%20caller%20keeps%20its%20static%20fallback.%0Aexport%20function%20stage(canvas%2C%20%7B%20fov%20%3D%2024%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(matchMedia(%22(prefers-reduced-motion%3A%20reduce)%22).matches)%20return%20null%3B%0A%20%20let%20renderer%3B%0A%20%20try%20%7B%20renderer%20%3D%20new%20THREE.WebGLRenderer(%7B%20canvas%2C%20antialias%3A%20true%2C%20alpha%3A%20true%20%7D)%3B%20%7D%20catch%20(err)%20%7B%20return%20null%3B%20%7D%0A%20%20renderer.setPixelRatio(Math.min(devicePixelRatio%2C%202))%3B%0A%20%20renderer.toneMapping%20%3D%20THREE.ACESFilmicToneMapping%3B%0A%20%20const%20st%20%3D%20%7B%20canvas%2C%20renderer%2C%20scene%3A%20new%20THREE.Scene()%2C%20camera%3A%20new%20THREE.PerspectiveCamera(fov%2C%201%2C%200.1%2C%20200)%2C%20width%3A%201%2C%20height%3A%201%2C%20wide%3A%20false%2C%20visible%3A%20true%2C%20draw()%20%7B%7D%2C%20after()%20%7B%7D%20%7D%3B%0A%20%20let%20queued%20%3D%20false%3B%0A%20%20st.frame%20%3D%20()%20%3D%3E%20%7B%20st.draw()%3B%20st.camera.updateMatrixWorld()%3B%20if%20(st.render)%20st.render()%3B%20else%20renderer.render(st.scene%2C%20st.camera)%3B%20st.after()%3B%20%7D%3B%0A%20%20st.request%20%3D%20()%20%3D%3E%20%7B%20if%20(queued%20%7C%7C%20!st.visible)%20return%3B%20queued%20%3D%20true%3B%20requestAnimationFrame(()%20%3D%3E%20%7B%20queued%20%3D%20false%3B%20st.frame()%3B%20%7D)%3B%20%7D%3B%0A%20%20const%20size%20%3D%20()%20%3D%3E%20%7B%0A%20%20%20%20st.width%20%3D%20canvas.clientWidth%20%7C%7C%201%3B%20st.height%20%3D%20canvas.clientHeight%20%7C%7C%201%3B%0A%20%20%20%20renderer.setSize(st.width%2C%20st.height%2C%20false)%3B%0A%20%20%20%20if%20(st.resize)%20st.resize(st.width%2C%20st.height)%3B%0A%20%20%20%20st.camera.aspect%20%3D%20st.width%20%2F%20st.height%3B%20st.camera.updateProjectionMatrix()%3B%0A%20%20%20%20st.wide%20%3D%20st.width%20%3E%3D%20768%3B%20st.request()%3B%0A%20%20%7D%3B%0A%20%20new%20ResizeObserver(size).observe(canvas)%3B%0A%20%20new%20IntersectionObserver((%5Be%5D)%20%3D%3E%20%7B%20st.visible%20%3D%20e.isIntersecting%3B%20st.request()%3B%20%7D).observe(canvas)%3B%0A%20%20size()%3B%0A%20%20return%20st%3B%0A%7D%0A%0A%2F%2F%20A%20dark%20room%20of%20emissive%20softboxes%20baked%20into%20the%20environment%2C%20plus%20a%20key%0A%2F%2F%20light.%20Includes%20a%20front%20card%20and%20a%20back%20wall%2C%20so%20faces%20turned%20toward%20or%0A%2F%2F%20away%20from%20the%20camera%20still%20catch%20light.%20relight()%20turns%20it%20between%20shots.%0Aconst%20SOFTBOXES%20%3D%20%5B%5B12%2C%202.4%2C%200%2C%209%2C%201%2C%203.4%5D%2C%20%5B2.4%2C%2010%2C%20-8%2C%201%2C%204%2C%205.5%5D%2C%20%5B0.7%2C%2010%2C%208%2C%200%2C%20-3%2C%208%5D%2C%20%5B7%2C%201%2C%202%2C%20-7%2C%205%2C%200.7%5D%2C%20%5B2.5%2C%202.5%2C%206%2C%205%2C%206%2C%201.8%5D%2C%20%5B9%2C%204%2C%200%2C%202%2C%2011%2C%201.1%5D%2C%20%5B14%2C%208%2C%200%2C%200%2C%20-10%2C%200.8%5D%2C%20%5B4%2C%2010%2C%20-9%2C%200%2C%20-5%2C%202.2%5D%5D%3B%0Aexport%20function%20studio(st%2C%20%7B%20boxes%20%3D%20SOFTBOXES%2C%20key%20%3D%201.3%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20room%20%3D%20new%20THREE.Scene()%3B%0A%20%20room.background%20%3D%20new%20THREE.Color(0x030405)%3B%0A%20%20for%20(const%20%5Bw%2C%20h%2C%20x%2C%20y%2C%20z%2C%20k%5D%20of%20boxes)%20%7B%0A%20%20%20%20const%20m%20%3D%20new%20THREE.Mesh(new%20THREE.PlaneGeometry(w%2C%20h)%2C%20new%20THREE.MeshBasicMaterial(%7B%20color%3A%20new%20THREE.Color(k%2C%20k%2C%20k%20*%201.05)%2C%20side%3A%20THREE.DoubleSide%2C%20toneMapped%3A%20false%20%7D))%3B%0A%20%20%20%20m.position.set(x%2C%20y%2C%20z)%3B%20m.lookAt(0%2C%200%2C%200)%3B%20room.add(m)%3B%0A%20%20%7D%0A%20%20const%20pm%20%3D%20new%20THREE.PMREMGenerator(st.renderer)%3B%0A%20%20st.scene.environment%20%3D%20pm.fromScene(room%2C%200.015).texture%3B%0A%20%20pm.dispose()%3B%0A%20%20const%20light%20%3D%20new%20THREE.DirectionalLight(0xffffff%2C%20key)%3B%0A%20%20st.scene.add(light)%3B%0A%20%20const%20relight%20%3D%20(angle%20%3D%200%2C%20exposure%20%3D%201)%20%3D%3E%20%7B%0A%20%20%20%20st.scene.environmentRotation.y%20%3D%20angle%3B%0A%20%20%20%20light.position.set(Math.sin(angle)%20*%206%2C%204%20%2B%20Math.cos(angle%20*%201.3)%20*%202%2C%20Math.cos(angle)%20*%206)%3B%0A%20%20%20%20st.renderer.toneMappingExposure%20%3D%20exposure%3B%0A%20%20%7D%3B%0A%20%20relight()%3B%0A%20%20return%20%7B%20light%2C%20relight%20%7D%3B%0A%7D%0A%0A%2F%2F%20Canvas%20textures%20for%20surface%20detail.%20Shared%20ones%20are%20made%20once.%0Afunction%20canvasTexture(n%2C%20paint%2C%20%7B%20srgb%20%3D%20false%2C%20repeat%20%3D%201%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20c%20%3D%20document.createElement(%22canvas%22)%3B%0A%20%20c.width%20%3D%20c.height%20%3D%20n%3B%0A%20%20paint(c.getContext(%222d%22)%2C%20n)%3B%0A%20%20const%20t%20%3D%20new%20THREE.CanvasTexture(c)%3B%0A%20%20if%20(srgb)%20t.colorSpace%20%3D%20THREE.SRGBColorSpace%3B%0A%20%20t.anisotropy%20%3D%208%3B%20t.wrapS%20%3D%20t.wrapT%20%3D%20THREE.RepeatWrapping%3B%20t.repeat.set(repeat%2C%20repeat)%3B%0A%20%20return%20t%3B%0A%7D%0Aconst%20once%20%3D%20(make)%20%3D%3E%20%7B%20let%20t%3B%20return%20()%20%3D%3E%20t%20%7C%7C%20(t%20%3D%20make())%3B%20%7D%3B%0Aconst%20rainbowStrip%20%3D%20once(()%20%3D%3E%20canvasTexture(1024%2C%20(g%2C%20n)%20%3D%3E%20%7B%20const%20l%20%3D%20g.createLinearGradient(0%2C%200%2C%20n%2C%200)%2C%20hues%20%3D%20%5B205%2C%20265%2C%20320%2C%2018%2C%2048%2C%20150%2C%20205%5D%3B%20hues.forEach((h%2C%20i)%20%3D%3E%20l.addColorStop(i%20%2F%20(hues.length%20-%201)%2C%20%22hsl(%22%20%2B%20h%20%2B%20%22%2C96%25%2C60%25)%22))%3B%20g.fillStyle%20%3D%20l%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20%7D%2C%20%7B%20srgb%3A%20true%20%7D))%3B%0Aexport%20const%20texture%20%3D%20%7B%0A%20%20brushed%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%238c8c8c%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20for%20(let%20i%20%3D%200%3B%20i%20%3C%203000%3B%20i%2B%2B)%20%7B%20const%20v%20%3D%20(95%20%2B%20Math.random()%20*%20100)%20%7C%200%3B%20g.fillStyle%20%3D%20%22rgba(%22%20%2B%20v%20%2B%20%22%2C%22%20%2B%20v%20%2B%20%22%2C%22%20%2B%20v%20%2B%20%22%2C0.4)%22%3B%20g.fillRect(Math.random()%20*%20n%2C%20Math.random()%20*%20n%2C%2040%20%2B%20Math.random()%20*%20260%2C%201)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%201.6%20%7D))%2C%0A%20%20perlage%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%23777%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%20%2B%2030%3B%20y%20%2B%3D%2026)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%20%2B%2030%3B%20x%20%2B%3D%2026)%20%7B%20const%20r%20%3D%20g.createRadialGradient(x%20-%205%2C%20y%20-%205%2C%200%2C%20x%2C%20y%2C%2019)%3B%20r.addColorStop(0%2C%20%22%23d0d0d0%22)%3B%20r.addColorStop(0.6%2C%20%22%236a6a6a%22)%3B%20r.addColorStop(1%2C%20%22%239a9a9a%22)%3B%20g.fillStyle%20%3D%20r%3B%20g.beginPath()%3B%20g.arc(x%2C%20y%2C%2019%2C%200%2C%207)%3B%20g.fill()%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%203%20%7D))%2C%0A%20%20stripes%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%2040)%20%7B%20const%20l%20%3D%20g.createLinearGradient(x%2C%200%2C%20x%20%2B%2040%2C%200)%3B%20l.addColorStop(0%2C%20%22%23555%22)%3B%20l.addColorStop(0.5%2C%20%22%23d5d5d5%22)%3B%20l.addColorStop(1%2C%20%22%23555%22)%3B%20g.fillStyle%20%3D%20l%3B%20g.fillRect(x%2C%200%2C%2040%2C%20n)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%202%20%7D))%2C%0A%20%20knurl%3A%20once(()%20%3D%3E%20canvasTexture(256%2C%20(g%2C%20n)%20%3D%3E%20%7B%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%208)%20%7B%20g.fillStyle%20%3D%20x%20%25%2016%20%3F%20%22%23444%22%20%3A%20%22%23ddd%22%3B%20g.fillRect(x%2C%200%2C%208%2C%20n)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%204%20%7D))%2C%0A%20%20%2F%2F%20A%20raised%20grid%3A%20returns%20%7B%20map%2C%20bump%20%7D%20for%20a%20dial%2C%20keycap%20or%20panel%20face.%0A%20%20grid(%7B%20cell%20%3D%2022%2C%20colors%20%3D%20%5B%22%234a72d8%22%2C%20%22%2324469f%22%2C%20%22%2308133a%22%5D%2C%20size%20%3D%201024%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20%20%20const%20map%20%3D%20canvasTexture(size%2C%20(g%2C%20n)%20%3D%3E%20%7B%0A%20%20%20%20%20%20const%20grd%20%3D%20g.createRadialGradient(n%20*%200.4%2C%20n%20*%200.36%2C%200%2C%20n%20%2F%202%2C%20n%20%2F%202%2C%20n%20*%200.64)%3B%0A%20%20%20%20%20%20colors.forEach((c%2C%20i)%20%3D%3E%20grd.addColorStop(i%20%2F%20(colors.length%20-%201)%2C%20c))%3B%0A%20%20%20%20%20%20g.fillStyle%20%3D%20grd%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%0A%20%20%20%20%20%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%3B%20y%20%2B%3D%20cell)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%20cell)%20%7B%0A%20%20%20%20%20%20%20%20g.fillStyle%20%3D%20%22rgba(255%2C255%2C255%2C0.16)%22%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%20cell%20-%207%2C%202)%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%202%2C%20cell%20-%207)%3B%0A%20%20%20%20%20%20%20%20g.fillStyle%20%3D%20%22rgba(0%2C0%2C25%2C0.42)%22%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%20cell%20-%205%2C%20cell%20-%205%2C%203)%3B%20g.fillRect(x%20%2B%20cell%20-%205%2C%20y%20%2B%203%2C%203%2C%20cell%20-%205)%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%2C%20%7B%20srgb%3A%20true%20%7D)%3B%0A%20%20%20%20const%20bump%20%3D%20canvasTexture(size%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%23000%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20g.fillStyle%20%3D%20%22%23fff%22%3B%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%3B%20y%20%2B%3D%20cell)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%20cell)%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%20cell%20-%207%2C%20cell%20-%207)%3B%20%7D)%3B%0A%20%20%20%20return%20%7B%20map%2C%20bump%20%7D%3B%0A%20%20%7D%2C%0A%20%20%2F%2F%20Underglow%3A%20one%20wide%2C%20seamless%20band%20of%20colour.%20span%20is%20the%20object's%20size%20in%0A%20%20%2F%2F%20scene%20units%2C%20so%20a%20single%20sweep%20of%20hues%20runs%20across%20it%20instead%20of%20repeating%0A%20%20%2F%2F%20as%20thin%20streaks.%20Scroll%20it%20with%20map.offset.x.%0A%20%20rainbow%3A%20(span%20%3D%201)%20%3D%3E%20%7B%20const%20t%20%3D%20rainbowStrip().clone()%3B%20t.repeat.set(1%20%2F%20span%2C%201%20%2F%20span)%3B%20t.needsUpdate%20%3D%20true%3B%20return%20t%3B%20%7D%2C%0A%20%20%2F%2F%20Printed%20or%20engraved%20detail%3A%20draw(ctx%2C%20size)%20paints%20text%2C%20ticks%20or%20logos.%0A%20%20print%3A%20(draw%2C%20%7B%20size%20%3D%201024%2C%20srgb%20%3D%20true%20%7D%20%3D%20%7B%7D)%20%3D%3E%20canvasTexture(size%2C%20draw%2C%20%7B%20srgb%20%7D)%2C%0A%7D%3B%0A%0A%2F%2F%20Finishes.%20Every%20material%20is%20created%20transparent%20so%20fade()%20works%20later%3A%0A%2F%2F%20switching%20transparency%20on%20after%20the%20first%20render%20keeps%20the%20opaque%20shader.%0Aconst%20std%20%3D%20(o)%20%3D%3E%20new%20THREE.MeshStandardMaterial(%7B%20transparent%3A%20true%2C%20...o%20%7D)%3B%0Aconst%20phys%20%3D%20(o)%20%3D%3E%20new%20THREE.MeshPhysicalMaterial(%7B%20transparent%3A%20true%2C%20...o%20%7D)%3B%0Aexport%20const%20finish%20%3D%20%7B%0A%20%20polished%3A%20(color%20%3D%200xcdd0d5)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.07%20%7D)%2C%0A%20%20brushed%3A%20(color%20%3D%200xc3c7cd)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.4%2C%20roughnessMap%3A%20texture.brushed()%2C%20bumpMap%3A%20texture.brushed()%2C%20bumpScale%3A%200.25%20%7D)%2C%0A%20%20machined%3A%20(color%20%3D%200xd3d6da)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.32%2C%20roughnessMap%3A%20texture.stripes()%2C%20bumpMap%3A%20texture.stripes()%2C%20bumpScale%3A%200.5%20%7D)%2C%0A%20%20perlage%3A%20(color%20%3D%200xc8ccd2)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.42%2C%20roughnessMap%3A%20texture.perlage()%2C%20bumpMap%3A%20texture.perlage()%2C%20bumpScale%3A%200.6%20%7D)%2C%0A%20%20knurled%3A%20(color%20%3D%200xcdd0d5)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.3%2C%20bumpMap%3A%20texture.knurl()%2C%20bumpScale%3A%202%20%7D)%2C%0A%20%20gilt%3A%20(color%20%3D%200xd9b46a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.22%20%7D)%2C%0A%20%20blued%3A%20(color%20%3D%200x1d2f7a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.2%20%7D)%2C%0A%20%20paint%3A%20(color%2C%20roughness%20%3D%200.45)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%20%7D)%2C%0A%20%20plastic%3A%20(color%2C%20roughness%20%3D%200.35)%20%3D%3E%20phys(%7B%20color%2C%20roughness%2C%20clearcoat%3A%200.6%20%7D)%2C%0A%20%20rubber%3A%20(color%20%3D%200x07080a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%3A%200.75%20%7D)%2C%0A%20%20lume%3A%20(color%20%3D%200xe9f2ec)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%3A%200.55%20%7D)%2C%0A%20%20jewel%3A%20(color%20%3D%200xa3122f)%20%3D%3E%20phys(%7B%20color%2C%20roughness%3A%200.04%2C%20clearcoat%3A%201%20%7D)%2C%0A%20%20%2F%2F%20Clear%20glass%20adds%20only%20reflections%3A%20a%20black%20body%20and%20additive%20blending%2C%20so%20it%20never%20lays%20a%20milky%20film%20over%20what%20is%20behind%20it.%0A%20%20glass%3A%20(opacity%20%3D%200.35)%20%3D%3E%20phys(%7B%20color%3A%200x000000%2C%20blending%3A%20THREE.AdditiveBlending%2C%20opacity%2C%20roughness%3A%200%2C%20metalness%3A%200%2C%20clearcoat%3A%201%2C%20clearcoatRoughness%3A%200%2C%20ior%3A%201.5%2C%20envMapIntensity%3A%201.4%2C%20depthWrite%3A%20false%20%7D)%2C%0A%20%20%2F%2F%20Emissive%2C%20unlit%20colour%3A%20LED%20strips%20and%20underglow.%20Pass%20a%20texture%20or%20a%20colour.%0A%20%20%2F%2F%20%7B%20halo%3A%20true%20%7D%20makes%20a%20soft%20additive%20spill%20to%20sit%20just%20outside%20the%20strip.%0A%20%20glow%3A%20(src%2C%20%7B%20halo%20%3D%20false%20%7D%20%3D%20%7B%7D)%20%3D%3E%20%7B%20const%20m%20%3D%20new%20THREE.MeshBasicMaterial(%7B%20transparent%3A%20true%2C%20toneMapped%3A%20false%2C%20...(src%20%26%26%20src.isTexture%20%3F%20%7B%20map%3A%20src%20%7D%20%3A%20%7B%20color%3A%20src%20%3F%3F%200xffffff%20%7D)%2C%20...(halo%20%3F%20%7B%20opacity%3A%200.32%2C%20blending%3A%20THREE.AdditiveBlending%2C%20depthWrite%3A%20false%20%7D%20%3A%20%7B%7D)%20%7D)%3B%20m.userData.glow%20%3D%20true%3B%20return%20m%3B%20%7D%2C%0A%20%20surface%3A%20(maps%2C%20o%20%3D%20%7B%7D)%20%3D%3E%20std(%7B%20metalness%3A%200.45%2C%20roughness%3A%200.34%2C%20map%3A%20maps.map%2C%20bumpMap%3A%20maps.bump%2C%20bumpScale%3A%201.5%2C%20...o%20%7D)%2C%0A%7D%3B%0A%0A%2F%2F%20Fades%20materials%20toward%20invisible%20(amount%200%20to%201)%20from%20their%20own%20opacity.%0Aexport%20function%20fade(materials%2C%20amount)%20%7B%0A%20%20for%20(const%20m%20of%20materials)%20%7B%0A%20%20%20%20if%20(m.userData.base%20%3D%3D%3D%20undefined)%20m.userData.base%20%3D%20m.opacity%3B%0A%20%20%20%20m.opacity%20%3D%20m.userData.base%20*%20(1%20-%20amount)%3B%0A%20%20%20%20m.depthWrite%20%3D%20m.userData.base%20%3E%3D%201%20%26%26%20amount%20%3C%200.5%3B%0A%20%20%7D%0A%7D%0A%0A%2F%2F%20Geometry%20with%20real%20edges%3A%20every%20extrusion%20gets%20a%20flat%20polished%20chamfer.%0Aexport%20const%20shape%20%3D%20%7B%0A%20%20polygon(sides%2C%20r%2C%20rot%20%3D%20Math.PI%20%2F%20sides)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%3B%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20sides%3B%20i%2B%2B)%20%7B%20const%20a%20%3D%20rot%20%2B%20(i%20*%20Math.PI%20*%202)%20%2F%20sides%3B%20s%5Bi%20%3F%20%22lineTo%22%20%3A%20%22moveTo%22%5D(Math.cos(a)%20*%20r%2C%20Math.sin(a)%20*%20r)%3B%20%7D%20return%20s%3B%20%7D%2C%0A%20%20points(list)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%3B%20list.forEach((%5Bx%2C%20y%5D%2C%20i)%20%3D%3E%20s%5Bi%20%3F%20%22lineTo%22%20%3A%20%22moveTo%22%5D(x%2C%20y))%3B%20return%20s%3B%20%7D%2C%0A%20%20rounded(w%2C%20h%2C%20r)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%2C%20x%20%3D%20w%20%2F%202%2C%20y%20%3D%20h%20%2F%202%3B%20s.moveTo(-x%20%2B%20r%2C%20-y)%3B%20s.lineTo(x%20-%20r%2C%20-y)%3B%20s.absarc(x%20-%20r%2C%20-y%20%2B%20r%2C%20r%2C%20-Math.PI%20%2F%202%2C%200)%3B%20s.lineTo(x%2C%20y%20-%20r)%3B%20s.absarc(x%20-%20r%2C%20y%20-%20r%2C%20r%2C%200%2C%20Math.PI%20%2F%202)%3B%20s.lineTo(-x%20%2B%20r%2C%20y)%3B%20s.absarc(-x%20%2B%20r%2C%20y%20-%20r%2C%20r%2C%20Math.PI%20%2F%202%2C%20Math.PI)%3B%20s.lineTo(-x%2C%20-y%20%2B%20r)%3B%20s.absarc(-x%20%2B%20r%2C%20-y%20%2B%20r%2C%20r%2C%20Math.PI%2C%20Math.PI%20*%201.5)%3B%20return%20s%3B%20%7D%2C%0A%20%20%2F%2F%20A%20rounded-rectangle%20opening%2C%20for%20trays%2C%20frames%20and%20bezels.%0A%20%20cut(s%2C%20w%2C%20h%2C%20r%20%3D%200.2)%20%7B%20s.holes.push(this.rounded(w%2C%20h%2C%20r))%3B%20return%20s%3B%20%7D%2C%0A%20%20%2F%2F%20Rounded%20rectangular%20openings%20at%20%5Bx%2C%20y%2C%20w%2C%20h%5D%3A%20switch%20plates%2C%20grilles%2C%20vents.%0A%20%20slots(s%2C%20list%2C%20r%20%3D%200.04)%20%7B%20for%20(const%20%5Bx%2C%20y%2C%20w%2C%20h%5D%20of%20list)%20%7B%20const%20p%20%3D%20new%20THREE.Path()%2C%20a%20%3D%20w%20%2F%202%2C%20b%20%3D%20h%20%2F%202%2C%20q%20%3D%20Math.min(r%2C%20a%2C%20b)%3B%20p.moveTo(x%20-%20a%20%2B%20q%2C%20y%20-%20b)%3B%20p.lineTo(x%20%2B%20a%20-%20q%2C%20y%20-%20b)%3B%20p.absarc(x%20%2B%20a%20-%20q%2C%20y%20-%20b%20%2B%20q%2C%20q%2C%20-Math.PI%20%2F%202%2C%200)%3B%20p.lineTo(x%20%2B%20a%2C%20y%20%2B%20b%20-%20q)%3B%20p.absarc(x%20%2B%20a%20-%20q%2C%20y%20%2B%20b%20-%20q%2C%20q%2C%200%2C%20Math.PI%20%2F%202)%3B%20p.lineTo(x%20-%20a%20%2B%20q%2C%20y%20%2B%20b)%3B%20p.absarc(x%20-%20a%20%2B%20q%2C%20y%20%2B%20b%20-%20q%2C%20q%2C%20Math.PI%20%2F%202%2C%20Math.PI)%3B%20p.lineTo(x%20-%20a%2C%20y%20-%20b%20%2B%20q)%3B%20p.absarc(x%20-%20a%20%2B%20q%2C%20y%20-%20b%20%2B%20q%2C%20q%2C%20Math.PI%2C%20Math.PI%20*%201.5)%3B%20s.holes.push(p)%3B%20%7D%20return%20s%3B%20%7D%2C%0A%20%20hole(s%2C%20r%2C%20x%20%3D%200%2C%20y%20%3D%200)%20%7B%20const%20h%20%3D%20new%20THREE.Path()%3B%20h.absarc(x%2C%20y%2C%20r%2C%200%2C%20Math.PI%20*%202%2C%20true)%3B%20s.holes.push(h)%3B%20return%20s%3B%20%7D%2C%0A%20%20%2F%2F%20Bevels%20of%200.05%20and%20up%20are%20rounded%20fillets%20that%20catch%20a%20highlight%3B%20smaller%20ones%20are%20crisp%20chamfers.%0A%20%20extrude%3A%20(s%2C%20depth%2C%20bevel%20%3D%200.03)%20%3D%3E%20new%20THREE.ExtrudeGeometry(s%2C%20%7B%20depth%2C%20bevelEnabled%3A%20bevel%20%3E%200%2C%20bevelThickness%3A%20bevel%2C%20bevelSize%3A%20bevel%2C%20bevelSegments%3A%20bevel%20%3E%3D%200.05%20%3F%206%20%3A%202%2C%20curveSegments%3A%2096%20%7D).translate(0%2C%200%2C%20-depth%20%2F%202)%2C%0A%20%20%2F%2F%20A%20sculpted%20keycap%20or%20button%3A%20a%20rounded%20block%20whose%20top%20is%20narrower%20than%20its%0A%20%20%2F%2F%20base.%20w%20by%20d%20footprint%2C%20h%20tall%2C%20origin%20at%20the%20centre%2C%20top%20toward%20%2Bz.%0A%20%20%2F%2F%20The%20top%20is%20dished%20like%20a%20real%20keycap%20(dish%20is%20its%20depth).%0A%20%20cap(w%2C%20d%2C%20h%2C%20%7B%20taper%20%3D%200.84%2C%20radius%20%3D%200.1%2C%20dish%20%3D%200.025%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20%20%20const%20g%20%3D%20new%20RoundedBoxGeometry(w%2C%20d%2C%20h%2C%205%2C%20Math.min(radius%2C%20w%20%2F%202%2C%20d%20%2F%202%2C%20h%20%2F%202))%2C%20p%20%3D%20g.attributes.position%2C%20n%20%3D%20g.attributes.normal%2C%20half%20%3D%20(w%20*%20taper)%20%2F%202%3B%0A%20%20%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20p.count%3B%20i%2B%2B)%20%7B%0A%20%20%20%20%20%20const%20t%20%3D%20(p.getZ(i)%20%2B%20h%20%2F%202)%20%2F%20h%2C%20x%20%3D%20p.getX(i)%20*%20(1%20-%20(1%20-%20taper)%20*%20t)%3B%0A%20%20%20%20%20%20p.setX(i%2C%20x)%3B%20p.setY(i%2C%20p.getY(i)%20*%20(1%20-%20(1%20-%20taper)%20*%200.6%20*%20t))%3B%0A%20%20%20%20%20%20if%20(t%20%3E%200.97%20%26%26%20Math.abs(x)%20%3C%20half)%20%7B%0A%20%20%20%20%20%20%20%20p.setZ(i%2C%20p.getZ(i)%20-%20dish%20*%20(1%20-%20(x%20%2F%20half)%20**%202))%3B%0A%20%20%20%20%20%20%20%20if%20(n.getZ(i)%20%3E%200.99)%20%7B%20const%20sx%20%3D%20(2%20*%20dish%20*%20x)%20%2F%20(half%20*%20half)%2C%20l%20%3D%20Math.hypot(sx%2C%201)%3B%20n.setXYZ(i%2C%20sx%20%2F%20l%2C%200%2C%201%20%2F%20l)%3B%20%7D%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%20%20%20%20return%20g%3B%0A%20%20%7D%2C%0A%20%20disc%3A%20(r%2C%20h%2C%20seg%20%3D%2096)%20%3D%3E%20new%20THREE.CylinderGeometry(r%2C%20r%2C%20h%2C%20seg).rotateX(Math.PI%20%2F%202)%2C%0A%20%20box%3A%20(w%2C%20h%2C%20d%2C%20r%20%3D%200.02)%20%3D%3E%20new%20RoundedBoxGeometry(w%2C%20h%2C%20d%2C%202%2C%20Math.min(r%2C%20w%20%2F%202%2C%20h%20%2F%202%2C%20d%20%2F%202))%2C%0A%20%20lathe%3A%20(profile%2C%20seg%20%3D%2096)%20%3D%3E%20new%20THREE.LatheGeometry(profile.map((%5Br%2C%20y%5D)%20%3D%3E%20new%20THREE.Vector2(r%2C%20y))%2C%20seg).rotateX(Math.PI%20%2F%202)%2C%0A%7D%3B%0A%0A%2F%2F%20Extruded%20shapes%20take%20%5BfaceMaterial%2C%20sideMaterial%5D%3A%20a%20brushed%20face%20with%20a%0A%2F%2F%20polished%20chamfer%20is%20finish.brushed()%20and%20finish.polished().%0Aexport%20function%20mesh(geo%2C%20mat%2C%20x%20%3D%200%2C%20y%20%3D%200%2C%20z%20%3D%200)%20%7B%20const%20m%20%3D%20new%20THREE.Mesh(geo%2C%20mat)%3B%20m.position.set(x%2C%20y%2C%20z)%3B%20return%20m%3B%20%7D%0Aexport%20function%20group(...kids)%20%7B%20const%20g%20%3D%20new%20THREE.Group()%3B%20kids.forEach((k)%20%3D%3E%20g.add(k))%3B%20return%20g%3B%20%7D%0A%2F%2F%20One%20draw%20call%20for%20n%20copies%3B%20place(obj%2C%20i)%20sets%20each%20copy's%20transform.%0Aexport%20function%20many(geo%2C%20mat%2C%20n%2C%20place)%20%7B%0A%20%20const%20im%20%3D%20new%20THREE.InstancedMesh(geo%2C%20mat%2C%20n)%2C%20t%20%3D%20new%20THREE.Object3D()%3B%0A%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20n%3B%20i%2B%2B)%20%7B%20t.position.set(0%2C%200%2C%200)%3B%20t.rotation.set(0%2C%200%2C%200)%3B%20t.scale.set(1%2C%201%2C%201)%3B%20place(t%2C%20i)%3B%20t.updateMatrix()%3B%20im.setMatrixAt(i%2C%20t.matrix)%3B%20%7D%0A%20%20return%20im%3B%0A%7D%0A%2F%2F%20Placement%20for%20many()%3A%20n%20copies%20on%20a%20circle%20of%20radius%20r%20at%20depth%20z.%0Aexport%20const%20around%20%3D%20(n%2C%20r%2C%20z%20%3D%200%2C%20offset%20%3D%200)%20%3D%3E%20(t%2C%20i)%20%3D%3E%20%7B%20const%20a%20%3D%20offset%20%2B%20(i%20*%20Math.PI%20*%202)%20%2F%20n%3B%20t.position.set(Math.cos(a)%20*%20r%2C%20Math.sin(a)%20*%20r%2C%20z)%3B%20t.rotation.z%20%3D%20a%3B%20%7D%3B%0A%0A%2F%2F%20Bursts%20parts%20apart%20in%20sequence.%20parts%3A%20%5B%7B%20obj%2C%20to%3A%20%5Bx%2C%20y%2C%20z%5D%2C%20spin%3A%20%5Bx%2C%20y%2C%20z%5D%20%7D%5D%2C%0A%2F%2F%20outermost%20first.%20Returns%20explode(t)%20for%20t%20from%200%20(assembled)%20to%201%20(apart).%0Aexport%20function%20exploder(parts%2C%20%7B%20stagger%20%3D%200.08%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20gap%20%3D%20parts.length%20%3E%201%20%3F%20Math.min(stagger%2C%200.6%20%2F%20(parts.length%20-%201))%20%3A%200%3B%0A%20%20const%20span%20%3D%201%20-%20gap%20*%20(parts.length%20-%201)%3B%0A%20%20for%20(const%20p%20of%20parts)%20%7B%20p.home%20%3D%20p.obj.position.clone()%3B%20p.turn%20%3D%20p.obj.rotation.clone()%3B%20p.spin%20%3D%20p.spin%20%7C%7C%20%5B0%2C%200%2C%200%5D%3B%20%7D%0A%20%20return%20(t)%20%3D%3E%20parts.forEach((p%2C%20i)%20%3D%3E%20%7B%0A%20%20%20%20const%20k%20%3D%20ease.smooth(i%20*%20gap%2C%20i%20*%20gap%20%2B%20span%2C%20t)%3B%0A%20%20%20%20p.obj.position.set(p.home.x%20%2B%20p.to%5B0%5D%20*%20k%2C%20p.home.y%20%2B%20p.to%5B1%5D%20*%20k%2C%20p.home.z%20%2B%20p.to%5B2%5D%20*%20k)%3B%0A%20%20%20%20p.obj.rotation.set(p.turn.x%20%2B%20p.spin%5B0%5D%20*%20k%2C%20p.turn.y%20%2B%20p.spin%5B1%5D%20*%20k%2C%20p.turn.z%20%2B%20p.spin%5B2%5D%20*%20k)%3B%0A%20%20%7D)%3B%0A%7D%0A%0A%2F%2F%20Where%20each%20label%20and%20leader%20line%20goes.%20boxes%3A%20each%20part's%20screen%20box%20in%20px.%0A%2F%2F%20Labels%20sit%20in%20two%20columns%20OUTSIDE%20the%20whole%20object's%20silhouette%2C%20and%20each%0A%2F%2F%20leader%20line%20starts%20on%20its%20part's%20own%20outer%20edge%2C%20so%20a%20label%20or%20a%20line%20never%0A%2F%2F%20covers%20the%20product.%20Parts%20left%20of%20centre%20go%20left%2C%20right%20of%20centre%20go%20right%2C%0A%2F%2F%20and%20stacked%20parts%20alternate.%20Pure%20maths%2C%20no%20DOM.%0Aexport%20function%20placeCallouts(boxes%2C%20width%2C%20height%2C%20%7B%20gap%20%3D%200.04%2C%20margin%20%3D%2024%2C%20spacing%20%3D%2048%2C%20room%20%3D%20190%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20x0%20%3D%20Math.min(...boxes.map((b)%20%3D%3E%20b.minX))%2C%20x1%20%3D%20Math.max(...boxes.map((b)%20%3D%3E%20b.maxX))%2C%20mid%20%3D%20(x0%20%2B%20x1)%20%2F%202%3B%0A%20%20%2F%2F%20A%20side%20with%20less%20than%20190px%20before%20the%20screen%20edge%20cannot%20hold%20a%20label%3A%20use%20the%20other%20side.%0A%20%20const%20roomL%20%3D%20x0%20-%20width%20*%20gap%2C%20roomR%20%3D%20width%20-%20(x1%20%2B%20width%20*%20gap)%2C%20only%20%3D%20roomL%20%3C%20room%20%26%26%20roomR%20%3E%3D%20room%20%3F%20%22right%22%20%3A%20roomR%20%3C%20room%20%26%26%20roomL%20%3E%3D%20room%20%3F%20%22left%22%20%3A%20null%3B%0A%20%20const%20spots%20%3D%20boxes.map((b%2C%20i)%20%3D%3E%20%7B%0A%20%20%20%20const%20cx%20%3D%20(b.minX%20%2B%20b.maxX)%20%2F%202%2C%20stacked%20%3D%20Math.abs(cx%20-%20mid)%20%3C%20(x1%20-%20x0)%20*%200.08%3B%0A%20%20%20%20const%20side%20%3D%20only%20%3F%3F%20(stacked%20%3F%20(i%20%25%202%20%3F%20%22right%22%20%3A%20%22left%22)%20%3A%20cx%20%3C%20mid%20%3F%20%22left%22%20%3A%20%22right%22)%3B%0A%20%20%20%20return%20%7B%20i%2C%20side%2C%20ax%3A%20side%20%3D%3D%3D%20%22left%22%20%3F%20b.minX%20%3A%20b.maxX%2C%20ay%3A%20(b.minY%20%2B%20b.maxY)%20%2F%202%20%7D%3B%0A%20%20%7D)%3B%0A%20%20const%20colL%20%3D%20Math.max(margin%2C%20x0%20-%20width%20*%20gap)%2C%20colR%20%3D%20Math.min(width%20-%20margin%2C%20x1%20%2B%20width%20*%20gap)%3B%0A%20%20for%20(const%20side%20of%20%5B%22left%22%2C%20%22right%22%5D)%20%7B%0A%20%20%20%20const%20col%20%3D%20spots.filter((o)%20%3D%3E%20o.side%20%3D%3D%3D%20side).sort((p%2C%20q)%20%3D%3E%20p.ay%20-%20q.ay)%3B%0A%20%20%20%20let%20prev%20%3D%20margin%20-%20spacing%3B%0A%20%20%20%20for%20(const%20o%20of%20col)%20%7B%20o.lx%20%3D%20side%20%3D%3D%3D%20%22left%22%20%3F%20colL%20%3A%20colR%3B%20o.ly%20%3D%20Math.max(o.ay%2C%20prev%20%2B%20spacing)%3B%20prev%20%3D%20o.ly%3B%20%7D%0A%20%20%20%20const%20over%20%3D%20prev%20-%20(height%20-%20margin)%3B%0A%20%20%20%20if%20(over%20%3E%200)%20for%20(const%20o%20of%20col)%20o.ly%20-%3D%20over%3B%0A%20%20%7D%0A%20%20return%20spots%3B%0A%7D%0A%0A%2F%2F%20Numbered%20labels%20tied%20to%20parts%20by%20leader%20lines%2C%20always%20outside%20the%20product.%0A%2F%2F%20parts%3A%20the%20Object3Ds%20to%20label%3B%20labels%3A%20elements%3B%20lines%3A%20SVG%20%3Cg%3E%20elements%0A%2F%2F%20holding%20a%20%3Cline%3E%20and%20a%20%3Ccircle%3E.%20Returns%20update()%2C%20called%20from%20st.after.%0Aexport%20function%20callouts(st%2C%20parts%2C%20labels%2C%20lines%20%3D%20%5B%5D%2C%20opts%20%3D%20%7B%7D)%20%7B%0A%20%20const%20box%20%3D%20new%20THREE.Box3()%2C%20v%20%3D%20new%20THREE.Vector3()%3B%0A%20%20const%20screen%20%3D%20(obj)%20%3D%3E%20%7B%0A%20%20%20%20box.setFromObject(obj)%3B%0A%20%20%20%20const%20r%20%3D%20%7B%20minX%3A%201e9%2C%20minY%3A%201e9%2C%20maxX%3A%20-1e9%2C%20maxY%3A%20-1e9%20%7D%3B%0A%20%20%20%20for%20(let%20k%20%3D%200%3B%20k%20%3C%208%3B%20k%2B%2B)%20%7B%0A%20%20%20%20%20%20v.set(k%20%26%201%20%3F%20box.max.x%20%3A%20box.min.x%2C%20k%20%26%202%20%3F%20box.max.y%20%3A%20box.min.y%2C%20k%20%26%204%20%3F%20box.max.z%20%3A%20box.min.z).project(st.camera)%3B%0A%20%20%20%20%20%20const%20x%20%3D%20((v.x%20%2B%201)%20%2F%202)%20*%20st.width%2C%20y%20%3D%20((1%20-%20v.y)%20%2F%202)%20*%20st.height%3B%0A%20%20%20%20%20%20r.minX%20%3D%20Math.min(r.minX%2C%20x)%3B%20r.maxX%20%3D%20Math.max(r.maxX%2C%20x)%3B%20r.minY%20%3D%20Math.min(r.minY%2C%20y)%3B%20r.maxY%20%3D%20Math.max(r.maxY%2C%20y)%3B%0A%20%20%20%20%7D%0A%20%20%20%20return%20r%3B%0A%20%20%7D%3B%0A%20%20return%20()%20%3D%3E%20%7B%0A%20%20%20%20for%20(const%20o%20of%20placeCallouts(parts.map(screen)%2C%20st.width%2C%20st.height%2C%20opts))%20%7B%0A%20%20%20%20%20%20const%20el%20%3D%20labels%5Bo.i%5D%3B%0A%20%20%20%20%20%20el.dataset.side%20%3D%20o.side%3B%0A%20%20%20%20%20%20el.style.translate%20%3D%20o.side%20%3D%3D%3D%20%22left%22%20%3F%20%22-100%25%200%22%20%3A%20%220%200%22%3B%0A%20%20%20%20%20%20el.style.transform%20%3D%20%22translate(%22%20%2B%20o.lx.toFixed(1)%20%2B%20%22px%2C%20%22%20%2B%20o.ly.toFixed(1)%20%2B%20%22px)%22%3B%0A%20%20%20%20%20%20const%20g%20%3D%20lines%5Bo.i%5D%3B%0A%20%20%20%20%20%20if%20(!g)%20continue%3B%0A%20%20%20%20%20%20const%20%5Bline%2C%20dot%5D%20%3D%20g.children%3B%0A%20%20%20%20%20%20line.setAttribute(%22x1%22%2C%20o.ax)%3B%20line.setAttribute(%22y1%22%2C%20o.ay)%3B%20line.setAttribute(%22x2%22%2C%20o.lx)%3B%20line.setAttribute(%22y2%22%2C%20o.ly)%3B%0A%20%20%20%20%20%20dot.setAttribute(%22cx%22%2C%20o.ax)%3B%20dot.setAttribute(%22cy%22%2C%20o.ay)%3B%0A%20%20%20%20%7D%0A%20%20%7D%3B%0A%7D%0A%0A%2F%2F%20A%20grid%20of%20labels%20on%20one%20canvas%20(keycap%20legends%2C%20tile%20captions%2C%20badges).%0A%2F%2F%20labels%3A%20strings%2C%20or%20%5Bprimary%2C%20secondary%5D.%20color%3A%20ink.%20Returns%20the%20atlas.%0Aexport%20function%20atlas(labels%2C%20%7B%20cols%20%3D%208%2C%20cell%20%3D%20128%2C%20color%20%3D%20%22%23e9e4d6%22%2C%20font%20%3D%20%22700%2060px%20Manrope%2C%20sans-serif%22%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20rows%20%3D%20Math.ceil(labels.length%20%2F%20cols)%2C%20c%20%3D%20document.createElement(%22canvas%22)%3B%0A%20%20c.width%20%3D%20cols%20*%20cell%3B%20c.height%20%3D%20rows%20*%20cell%3B%0A%20%20const%20g%20%3D%20c.getContext(%222d%22)%3B%0A%20%20g.fillStyle%20%3D%20color%3B%20g.textAlign%20%3D%20%22center%22%3B%20g.textBaseline%20%3D%20%22middle%22%3B%0A%20%20const%20px%20%3D%20(n)%20%3D%3E%20font.replace(%2F%5Cd%2Bpx%2F%2C%20n%20%2B%20%22px%22)%3B%0A%20%20labels.forEach((l%2C%20i)%20%3D%3E%20%7B%0A%20%20%20%20const%20%5Ba%2C%20b%5D%20%3D%20Array.isArray(l)%20%3F%20l%20%3A%20%5Bl%5D%2C%20x%20%3D%20(i%20%25%20cols)%20*%20cell%20%2B%20cell%20%2F%202%2C%20y%20%3D%20Math.floor(i%20%2F%20cols)%20*%20cell%20%2B%20cell%20%2F%202%3B%0A%20%20%20%20g.font%20%3D%20px(b%20%3F%2052%20%3A%20a.length%20%3E%205%20%3F%2028%20%3A%20a.length%20%3E%203%20%3F%2034%20%3A%20a.length%20%3E%201%20%3F%2044%20%3A%2064)%3B%0A%20%20%20%20g.fillText(a%2C%20x%2C%20y%20-%20(b%20%3F%2016%20%3A%200))%3B%0A%20%20%20%20if%20(b)%20%7B%20g.font%20%3D%20px(26)%3B%20g.fillText(b%2C%20x%2C%20y%20%2B%2034)%3B%20%7D%0A%20%20%7D)%3B%0A%20%20const%20t%20%3D%20new%20THREE.CanvasTexture(c)%3B%0A%20%20t.colorSpace%20%3D%20THREE.SRGBColorSpace%3B%20t.anisotropy%20%3D%208%3B%0A%20%20return%20%7B%20texture%3A%20t%2C%20cols%2C%20rows%2C%20uv%3A%20(i)%20%3D%3E%20%5B(i%20%25%20cols)%20%2F%20cols%2C%201%20-%20(Math.floor(i%20%2F%20cols)%20%2B%201)%20%2F%20rows%5D%20%7D%3B%0A%7D%0A%0A%2F%2F%20One%20instanced%20plane%20per%20label%2C%20each%20showing%20its%20own%20atlas%20cell%2C%20for%20printed%0A%2F%2F%20legends%20on%20instanced%20parts.%20items%3A%20atlas%20indices%2C%20one%20per%20instance%3B%0A%2F%2F%20place(obj%2C%20i)%20positions%20each%20decal%20just%20above%20its%20part.%0Aexport%20function%20decals(at%2C%20items%2C%20place%2C%20%7B%20size%20%3D%200.78%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20geo%20%3D%20new%20THREE.PlaneGeometry(size%2C%20size)%2C%20uv%20%3D%20new%20Float32Array(items.length%20*%202)%3B%0A%20%20items.forEach((k%2C%20i)%20%3D%3E%20%7B%20const%20%5Bu%2C%20v%5D%20%3D%20at.uv(k)%3B%20uv%5Bi%20*%202%5D%20%3D%20u%3B%20uv%5Bi%20*%202%20%2B%201%5D%20%3D%20v%3B%20%7D)%3B%0A%20%20geo.setAttribute(%22instUV%22%2C%20new%20THREE.InstancedBufferAttribute(uv%2C%202))%3B%0A%20%20const%20mat%20%3D%20new%20THREE.MeshStandardMaterial(%7B%20map%3A%20at.texture%2C%20transparent%3A%20true%2C%20depthWrite%3A%20false%2C%20roughness%3A%200.55%2C%20metalness%3A%200%2C%20polygonOffset%3A%20true%2C%20polygonOffsetFactor%3A%20-2%20%7D)%3B%0A%20%20mat.onBeforeCompile%20%3D%20(sh)%20%3D%3E%20%7B%0A%20%20%20%20sh.vertexShader%20%3D%20sh.vertexShader.replace(%22%23include%20%3Ccommon%3E%22%2C%20%22%23include%20%3Ccommon%3E%5Cnattribute%20vec2%20instUV%3B%22)%0A%20%20%20%20%20%20.replace(%22%23include%20%3Cuv_vertex%3E%22%2C%20%22%23include%20%3Cuv_vertex%3E%5Cn%23ifdef%20USE_MAP%5CnvMapUv%20%3D%20(%20mapTransform%20*%20vec3(%20uv%20*%20vec2(%20%22%20%2B%20(1%20%2F%20at.cols).toFixed(6)%20%2B%20%22%2C%20%22%20%2B%20(1%20%2F%20at.rows).toFixed(6)%20%2B%20%22%20)%20%2B%20instUV%2C%201.0%20)%20).xy%3B%5Cn%23endif%22)%3B%0A%20%20%7D%3B%0A%20%20mat.customProgramCacheKey%20%3D%20()%20%3D%3E%20%22decal%22%20%2B%20at.cols%20%2B%20%22x%22%20%2B%20at.rows%3B%0A%20%20return%20many(geo%2C%20mat%2C%20items.length%2C%20place)%3B%0A%7D%0A%0A%2F%2F%20Rigid%20spheres%20in%20a%20box%3A%20gravity%2C%20bounce%2C%20collisions%20between%20bodies%20and%20a%0A%2F%2F%20push%20away%20from%20the%20pointer%2C%20with%20tumbling%20spin.%20bodies%3A%20%5B%7B%20obj%2C%20r%20%7D%5D.%20No%0A%2F%2F%20THREE%20needed.%20step(dt%2C%20pointer)%20returns%20the%20average%20kinetic%20energy%2C%20so%20the%0A%2F%2F%20caller%20can%20stop%20rendering%20once%20everything%20has%20settled.%0Aexport%20function%20physics(bodies%2C%20%7B%20bounds%20%3D%20%5B4%2C%203%2C%203%5D%2C%20gravity%20%3D%200%2C%20bounce%20%3D%200.6%2C%20damp%20%3D%200.4%2C%20push%20%3D%2022%2C%20spin%20%3D%201%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20AX%20%3D%20%5B%22x%22%2C%20%22y%22%2C%20%22z%22%5D%3B%0A%20%20for%20(const%20b%20of%20bodies)%20%7B%20b.v%20%3D%20b.v%20%7C%7C%20%7B%20x%3A%200%2C%20y%3A%200%2C%20z%3A%200%20%7D%3B%20b.w%20%3D%20b.w%20%7C%7C%20%7B%20x%3A%20Math.random()%20-%200.5%2C%20y%3A%20Math.random()%20-%200.5%2C%20z%3A%20Math.random()%20-%200.5%20%7D%3B%20%7D%0A%20%20const%20step%20%3D%20(dt%2C%20ptr)%20%3D%3E%20%7B%0A%20%20%20%20const%20n%20%3D%202%2C%20h%20%3D%20dt%20%2F%20n%3B%0A%20%20%20%20for%20(let%20s%20%3D%200%3B%20s%20%3C%20n%3B%20s%2B%2B)%20%7B%0A%20%20%20%20%20%20for%20(const%20b%20of%20bodies)%20%7B%0A%20%20%20%20%20%20%20%20const%20p%20%3D%20b.obj.position%3B%0A%20%20%20%20%20%20%20%20b.v.y%20%2B%3D%20gravity%20*%20h%3B%0A%20%20%20%20%20%20%20%20if%20(ptr%20%26%26%20ptr.active)%20%7B%0A%20%20%20%20%20%20%20%20%20%20const%20dx%20%3D%20p.x%20-%20ptr.x%2C%20dy%20%3D%20p.y%20-%20ptr.y%2C%20dz%20%3D%20p.z%20-%20ptr.z%2C%20dist%20%3D%20Math.hypot(dx%2C%20dy%2C%20dz)%2C%20reach%20%3D%20b.r%20*%203.2%3B%0A%20%20%20%20%20%20%20%20%20%20if%20(dist%20%3C%20reach%20%26%26%20dist%20%3E%201e-4)%20%7B%20const%20k%20%3D%20(push%20*%20(1%20-%20dist%20%2F%20reach)%20*%20h)%20%2F%20dist%3B%20b.v.x%20%2B%3D%20dx%20*%20k%3B%20b.v.y%20%2B%3D%20dy%20*%20k%3B%20b.v.z%20%2B%3D%20dz%20*%20k%3B%20%7D%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20const%20drag%20%3D%20Math.exp(-damp%20*%20h)%3B%0A%20%20%20%20%20%20%20%20AX.forEach((a%2C%20i)%20%3D%3E%20%7B%20b.v%5Ba%5D%20*%3D%20drag%3B%20p%5Ba%5D%20%2B%3D%20b.v%5Ba%5D%20*%20h%3B%20const%20max%20%3D%20bounds%5Bi%5D%20-%20b.r%3B%20if%20(p%5Ba%5D%20%3E%20max)%20%7B%20p%5Ba%5D%20%3D%20max%3B%20if%20(b.v%5Ba%5D%20%3E%200)%20b.v%5Ba%5D%20*%3D%20-bounce%3B%20%7D%20else%20if%20(p%5Ba%5D%20%3C%20-max)%20%7B%20p%5Ba%5D%20%3D%20-max%3B%20if%20(b.v%5Ba%5D%20%3C%200)%20b.v%5Ba%5D%20*%3D%20-bounce%3B%20%7D%20%7D)%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20bodies.length%3B%20i%2B%2B)%20for%20(let%20j%20%3D%20i%20%2B%201%3B%20j%20%3C%20bodies.length%3B%20j%2B%2B)%20%7B%0A%20%20%20%20%20%20%20%20const%20a%20%3D%20bodies%5Bi%5D%2C%20c%20%3D%20bodies%5Bj%5D%2C%20pa%20%3D%20a.obj.position%2C%20pc%20%3D%20c.obj.position%3B%0A%20%20%20%20%20%20%20%20const%20dx%20%3D%20pc.x%20-%20pa.x%2C%20dy%20%3D%20pc.y%20-%20pa.y%2C%20dz%20%3D%20pc.z%20-%20pa.z%2C%20dist%20%3D%20Math.hypot(dx%2C%20dy%2C%20dz)%2C%20min%20%3D%20a.r%20%2B%20c.r%3B%0A%20%20%20%20%20%20%20%20if%20(dist%20%3E%3D%20min%20%7C%7C%20dist%20%3C%201e-5)%20continue%3B%0A%20%20%20%20%20%20%20%20const%20nx%20%3D%20dx%20%2F%20dist%2C%20ny%20%3D%20dy%20%2F%20dist%2C%20nz%20%3D%20dz%20%2F%20dist%2C%20over%20%3D%20(min%20-%20dist)%20%2F%202%3B%0A%20%20%20%20%20%20%20%20pa.x%20-%3D%20nx%20*%20over%3B%20pa.y%20-%3D%20ny%20*%20over%3B%20pa.z%20-%3D%20nz%20*%20over%3B%20pc.x%20%2B%3D%20nx%20*%20over%3B%20pc.y%20%2B%3D%20ny%20*%20over%3B%20pc.z%20%2B%3D%20nz%20*%20over%3B%0A%20%20%20%20%20%20%20%20const%20rel%20%3D%20(c.v.x%20-%20a.v.x)%20*%20nx%20%2B%20(c.v.y%20-%20a.v.y)%20*%20ny%20%2B%20(c.v.z%20-%20a.v.z)%20*%20nz%3B%0A%20%20%20%20%20%20%20%20if%20(rel%20%3E%3D%200)%20continue%3B%0A%20%20%20%20%20%20%20%20const%20imp%20%3D%20(-(1%20%2B%20bounce)%20*%20rel)%20%2F%202%3B%0A%20%20%20%20%20%20%20%20a.v.x%20-%3D%20nx%20*%20imp%3B%20a.v.y%20-%3D%20ny%20*%20imp%3B%20a.v.z%20-%3D%20nz%20*%20imp%3B%20c.v.x%20%2B%3D%20nx%20*%20imp%3B%20c.v.y%20%2B%3D%20ny%20*%20imp%3B%20c.v.z%20%2B%3D%20nz%20*%20imp%3B%0A%20%20%20%20%20%20%20%20a.w.y%20%2B%3D%20imp%20*%200.5%3B%20c.w.y%20-%3D%20imp%20*%200.5%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%20%20%20%20let%20energy%20%3D%200%3B%0A%20%20%20%20for%20(const%20b%20of%20bodies)%20%7B%0A%20%20%20%20%20%20const%20r%20%3D%20b.obj.rotation%2C%20k%20%3D%20Math.exp(-0.6%20*%20dt)%3B%0A%20%20%20%20%20%20AX.forEach((a)%20%3D%3E%20%7B%20r%5Ba%5D%20%2B%3D%20b.w%5Ba%5D%20*%20dt%20*%20spin%3B%20b.w%5Ba%5D%20*%3D%20k%3B%20%7D)%3B%0A%20%20%20%20%20%20energy%20%2B%3D%20b.v.x%20**%202%20%2B%20b.v.y%20**%202%20%2B%20b.v.z%20**%202%20%2B%20(b.w.x%20**%202%20%2B%20b.w.y%20**%202%20%2B%20b.w.z%20**%202)%20*%200.25%3B%0A%20%20%20%20%7D%0A%20%20%20%20return%20energy%20%2F%20Math.max(1%2C%20bodies.length)%3B%0A%20%20%7D%3B%0A%20%20return%20%7B%20step%2C%20bodies%20%7D%3B%0A%7D%0A%0A%2F%2F%20The%20pointer%20as%20a%20point%20in%20the%20scene%2C%20on%20the%20plane%20z%20%3D%20depth.%20Live%20object%3A%0A%2F%2F%20%7B%20x%2C%20y%2C%20z%2C%20active%20%7D%3B%20active%20is%20false%20while%20the%20pointer%20is%20off%20the%20canvas.%0Aexport%20function%20pointer(st%2C%20depth%20%3D%200)%20%7B%0A%20%20const%20p%20%3D%20%7B%20x%3A%200%2C%20y%3A%200%2C%20z%3A%20depth%2C%20active%3A%20false%20%7D%2C%20ray%20%3D%20new%20THREE.Raycaster()%2C%20plane%20%3D%20new%20THREE.Plane(new%20THREE.Vector3(0%2C%200%2C%201)%2C%20-depth)%2C%20hit%20%3D%20new%20THREE.Vector3()%2C%20ndc%20%3D%20new%20THREE.Vector2()%3B%0A%20%20addEventListener(%22pointermove%22%2C%20(e)%20%3D%3E%20%7B%0A%20%20%20%20const%20b%20%3D%20st.canvas.getBoundingClientRect()%3B%0A%20%20%20%20p.active%20%3D%20e.clientX%20%3E%3D%20b.left%20%26%26%20e.clientX%20%3C%3D%20b.right%20%26%26%20e.clientY%20%3E%3D%20b.top%20%26%26%20e.clientY%20%3C%3D%20b.bottom%3B%0A%20%20%20%20if%20(!p.active)%20return%3B%0A%20%20%20%20ndc.set(((e.clientX%20-%20b.left)%20%2F%20b.width)%20*%202%20-%201%2C%20-((e.clientY%20-%20b.top)%20%2F%20b.height)%20*%202%20%2B%201)%3B%0A%20%20%20%20ray.setFromCamera(ndc%2C%20st.camera)%3B%0A%20%20%20%20if%20(ray.ray.intersectPlane(plane%2C%20hit))%20%7B%20p.x%20%3D%20hit.x%3B%20p.y%20%3D%20hit.y%3B%20%7D%0A%20%20%7D%2C%20%7B%20passive%3A%20true%20%7D)%3B%0A%20%20return%20p%3B%0A%7D%0A%0A%2F%2F%20Runs%20frames%20continuously%20while%20tick(dt)%20returns%20more%20than%200.02%20(the%0A%2F%2F%20energy%20from%20physics.step)%2C%20then%20sleeps%20until%20the%20pointer%20moves%20again.%0Aexport%20function%20live(st%2C%20tick)%20%7B%0A%20%20let%20on%20%3D%20false%2C%20last%20%3D%200%3B%0A%20%20const%20run%20%3D%20(now)%20%3D%3E%20%7B%0A%20%20%20%20const%20dt%20%3D%20Math.min(0.033%2C%20(now%20-%20last)%20%2F%201000%20%7C%7C%200.016)%3B%0A%20%20%20%20last%20%3D%20now%3B%0A%20%20%20%20const%20energy%20%3D%20tick(dt)%3B%0A%20%20%20%20st.frame()%3B%0A%20%20%20%20on%20%3D%20energy%20%3E%200.02%20%26%26%20st.visible%3B%0A%20%20%20%20if%20(on)%20requestAnimationFrame(run)%3B%0A%20%20%7D%3B%0A%20%20const%20wake%20%3D%20()%20%3D%3E%20%7B%20if%20(!on%20%26%26%20st.visible)%20%7B%20on%20%3D%20true%3B%20last%20%3D%20performance.now()%3B%20requestAnimationFrame(run)%3B%20%7D%20%7D%3B%0A%20%20addEventListener(%22pointermove%22%2C%20wake%2C%20%7B%20passive%3A%20true%20%7D)%3B%0A%20%20wake()%3B%0A%20%20return%20wake%3B%0A%7D%0A%0A%2F%2F%20A%20scroll%20story%20as%20shots%3A%20%5B%7B%20at%2C%20cut%2C%20pose(t)%20%7D%5D%2C%20sorted%20by%20at%20(progress%0A%2F%2F%20where%20the%20shot%20starts).%20cut%3A%20true%20starts%20the%20shot%20with%20a%20hard%20cut%2C%20hidden%20by%0A%2F%2F%20a%20short%20flash%20through%20the%20page%20background.%20Returns%20play(progress).%0Aexport%20function%20shots(list%2C%20st)%20%7B%0A%20%20let%20last%20%3D%20-1%2C%20flash%20%3D%20null%3B%0A%20%20if%20(st)%20%7B%0A%20%20%20%20flash%20%3D%20document.createElement(%22div%22)%3B%0A%20%20%20%20flash.className%20%3D%20%22scene-cut%22%3B%0A%20%20%20%20flash.setAttribute(%22aria-hidden%22%2C%20%22true%22)%3B%0A%20%20%20%20st.canvas.parentElement.appendChild(flash)%3B%0A%20%20%7D%0A%20%20return%20(p)%20%3D%3E%20%7B%0A%20%20%20%20let%20i%20%3D%200%3B%0A%20%20%20%20while%20(i%20%2B%201%20%3C%20list.length%20%26%26%20p%20%3E%3D%20list%5Bi%20%2B%201%5D.at)%20i%2B%2B%3B%0A%20%20%20%20const%20s%20%3D%20list%5Bi%5D%2C%20end%20%3D%20i%20%2B%201%20%3C%20list.length%20%3F%20list%5Bi%20%2B%201%5D.at%20%3A%201%3B%0A%20%20%20%20if%20(i%20!%3D%3D%20last%20%26%26%20last%20!%3D%3D%20-1%20%26%26%20(list%5BMath.max(i%2C%20last)%5D.cut)%20%26%26%20flash)%20%7B%20flash.classList.remove(%22is-cut%22)%3B%20void%20flash.offsetWidth%3B%20flash.classList.add(%22is-cut%22)%3B%20%7D%0A%20%20%20%20last%20%3D%20i%3B%0A%20%20%20%20s.pose(ease.clamp((p%20-%20s.at)%20%2F%20Math.max(1e-6%2C%20end%20-%20s.at))%2C%20i)%3B%0A%20%20%20%20return%20i%3B%0A%20%20%7D%3B%0A%7D%0A%0A%2F%2F%20Follows%20the%20page's%20motion%20system%3A%20--progress%20and%20%22scrub%22%2C%20--open%20and%0A%2F%2F%20%22portal%22%2C%20and%20the%20intro%20hand-off.%20Each%20change%20asks%20for%20one%20frame.%0Aexport%20function%20follow(root%2C%20st)%20%7B%0A%20%20const%20num%20%3D%20(v)%20%3D%3E%20parseFloat(root.style.getPropertyValue(v))%20%7C%7C%200%3B%0A%20%20const%20state%20%3D%20%7B%20progress%3A%20num(%22--progress%22)%2C%20open%3A%20num(%22--open%22)%2C%20enter%3A%20document.querySelector(%22.s-intro%3Anot(.is-out)%22)%20%3F%200%20%3A%201%20%7D%3B%0A%20%20const%20ask%20%3D%20()%20%3D%3E%20st%20%26%26%20st.request()%3B%0A%20%20root.addEventListener(%22scrub%22%2C%20(e)%20%3D%3E%20%7B%20state.progress%20%3D%20e.detail%3B%20ask()%3B%20%7D)%3B%0A%20%20%2F%2F%20While%20the%20portal%20opens%20the%20scene%20is%20mostly%20covered%2C%20so%20it%20renders%20at%201x%20to%20keep%20scrolling%20smooth.%0A%20%20const%20full%20%3D%20st%20%3F%20st.renderer.getPixelRatio()%20%3A%201%3B%0A%20%20root.addEventListener(%22portal%22%2C%20(e)%20%3D%3E%20%7B%0A%20%20%20%20const%20was%20%3D%20state.open%20%3E%200.02%2C%20now%20%3D%20e.detail%20%3E%200.02%3B%0A%20%20%20%20state.open%20%3D%20e.detail%3B%0A%20%20%20%20if%20(st%20%26%26%20was%20!%3D%3D%20now%20%26%26%20root.getAttribute(%22data-portal%22)%20!%3D%3D%20%22frame%22)%20%7B%20st.renderer.setPixelRatio(now%20%3F%201%20%3A%20full)%3B%20st.renderer.setSize(st.width%2C%20st.height%2C%20false)%3B%20if%20(st.resize)%20st.resize(st.width%2C%20st.height)%3B%20%7D%0A%20%20%20%20ask()%3B%0A%20%20%7D)%3B%0A%20%20if%20(state.enter%20%3C%201)%20document.addEventListener(%22intro%3Adone%22%2C%20()%20%3D%3E%20%7B%0A%20%20%20%20const%20t0%20%3D%20performance.now()%3B%0A%20%20%20%20const%20step%20%3D%20(now)%20%3D%3E%20%7B%20state.enter%20%3D%20Math.min(1%2C%20(now%20-%20t0)%20%2F%201800)%3B%20if%20(st)%20st.frame()%3B%20if%20(state.enter%20%3C%201)%20requestAnimationFrame(step)%3B%20%7D%3B%0A%20%20%20%20requestAnimationFrame(step)%3B%0A%20%20%7D%2C%20%7B%20once%3A%20true%20%7D)%3B%0A%20%20return%20state%3B%0A%7D%0A%0A%2F%2F%20Shows%20chapters%20(%5Bdata-at%3D%22from%2Cto%22%5D%20in%20progress)%20as%20the%20root%20scrolls.%0A%2F%2F%20Works%20without%20WebGL%2C%20so%20the%20copy%20still%20changes%20on%20a%20static%20fallback.%0Aexport%20function%20chapters(root)%20%7B%0A%20%20const%20els%20%3D%20%5B...root.querySelectorAll(%22%5Bdata-at%5D%22)%5D%3B%0A%20%20const%20show%20%3D%20(p)%20%3D%3E%20els.forEach((el)%20%3D%3E%20%7B%20const%20%5Ba%2C%20b%5D%20%3D%20el.dataset.at.split(%22%2C%22).map(Number)%3B%20el.classList.toggle(%22is-active%22%2C%20p%20%3E%3D%20a%20%26%26%20p%20%3C%20b)%3B%20%7D)%3B%0A%20%20root.addEventListener(%22scrub%22%2C%20(e)%20%3D%3E%20show(e.detail))%3B%0A%20%20show(parseFloat(root.style.getPropertyValue(%22--progress%22))%20%7C%7C%200)%3B%0A%7D%0A%0A%2F%2F%20Renders%20the%20first%20frame%2C%20reveals%20the%20canvas%20and%20tells%20the%20intro%20screen%20the%0A%2F%2F%20scene%20is%20ready.%20Call%20it%20once%20everything%20is%20built%2C%20or%20with%20null%20on%20fallback.%0A%2F%2F%20Film%20finish%20over%20the%20whole%20scene%3A%20bloom%20on%20true%20highlights%20only%2C%20a%20colour%0A%2F%2F%20grade%20(lift%2C%20gain%20and%20saturation)%2C%20a%20vignette%20and%20fine%20animated%20grain.%0Aconst%20FINISH_SHADER%20%3D%20%7B%0A%20%20uniforms%3A%20%7B%20tDiffuse%3A%20%7B%20value%3A%20null%20%7D%2C%20lift%3A%20%7B%20value%3A%20null%20%7D%2C%20gain%3A%20%7B%20value%3A%20null%20%7D%2C%20sat%3A%20%7B%20value%3A%201%20%7D%2C%20vignette%3A%20%7B%20value%3A%200.3%20%7D%2C%20grain%3A%20%7B%20value%3A%200.03%20%7D%2C%20time%3A%20%7B%20value%3A%200%20%7D%20%7D%2C%0A%20%20vertexShader%3A%20%22varying%20vec2%20vUv%3B%20void%20main()%20%7B%20vUv%20%3D%20uv%3B%20gl_Position%20%3D%20projectionMatrix%20*%20modelViewMatrix%20*%20vec4(position%2C%201.0)%3B%20%7D%22%2C%0A%20%20fragmentShader%3A%20%22uniform%20sampler2D%20tDiffuse%3B%20uniform%20vec3%20lift%2C%20gain%3B%20uniform%20float%20sat%2C%20vignette%2C%20grain%2C%20time%3B%20varying%20vec2%20vUv%3B%5Cn%22%20%2B%0A%20%20%20%20%22float%20hash(vec2%20p)%20%7B%20return%20fract(sin(dot(p%2C%20vec2(12.9898%2C%2078.233))%20%2B%20time)%20*%2043758.5453)%3B%20%7D%5Cn%22%20%2B%0A%20%20%20%20%22void%20main()%20%7B%20vec4%20c%20%3D%20texture2D(tDiffuse%2C%20vUv)%3B%20vec3%20col%20%3D%20c.rgb%20*%20gain%20%2B%20lift%20*%20(1.0%20-%20c.rgb)%3B%20float%20l%20%3D%20dot(col%2C%20vec3(0.2126%2C%200.7152%2C%200.0722))%3B%20col%20%3D%20mix(vec3(l)%2C%20col%2C%20sat)%3B%5Cn%22%20%2B%0A%20%20%20%20%22%20%20vec2%20d%20%3D%20vUv%20-%200.5%3B%20col%20*%3D%201.0%20-%20vignette%20*%20smoothstep(0.25%2C%200.85%2C%20length(d%20*%20vec2(1.15%2C%201.0))%20*%201.4)%3B%20col%20%2B%3D%20(hash(vUv%20*%20900.0)%20-%200.5)%20*%20grain%3B%20gl_FragColor%20%3D%20vec4(col%2C%20c.a)%3B%20%7D%22%2C%0A%7D%3B%0A%2F%2F%20Selective%20bloom%3A%20only%20light%20sources%20glow%2C%20in%20their%20own%20colour.%20A%20second%0A%2F%2F%20pass%20renders%20the%20scene%20with%20every%20non-glow%20surface%20black%20(so%20polished%20metal%0A%2F%2F%20reflecting%20a%20softbox%20never%20blooms%20and%20nothing%20gets%20a%20white%20haze)%2C%20blurs%20it%2C%0A%2F%2F%20and%20adds%20it%20to%20the%20normal%20render.%20Then%20a%20gentle%20grade%2C%20vignette%20and%20grain.%0A%2F%2F%20lift%20raises%20the%20blacks%3A%20keep%20it%20at%200%20unless%20the%20world%20is%20hazy%20on%20purpose.%0Aconst%20MIX_SHADER%20%3D%20%7B%0A%20%20uniforms%3A%20%7B%20baseTexture%3A%20%7B%20value%3A%20null%20%7D%2C%20bloomTexture%3A%20%7B%20value%3A%20null%20%7D%2C%20amount%3A%20%7B%20value%3A%201%20%7D%20%7D%2C%0A%20%20vertexShader%3A%20%22varying%20vec2%20vUv%3B%20void%20main()%20%7B%20vUv%20%3D%20uv%3B%20gl_Position%20%3D%20projectionMatrix%20*%20modelViewMatrix%20*%20vec4(position%2C%201.0)%3B%20%7D%22%2C%0A%20%20fragmentShader%3A%20%22uniform%20sampler2D%20baseTexture%2C%20bloomTexture%3B%20uniform%20float%20amount%3B%20varying%20vec2%20vUv%3B%20void%20main()%20%7B%20vec4%20b%20%3D%20texture2D(baseTexture%2C%20vUv)%3B%20gl_FragColor%20%3D%20vec4(b.rgb%20%2B%20texture2D(bloomTexture%2C%20vUv).rgb%20*%20amount%2C%20b.a)%3B%20%7D%22%2C%0A%7D%3B%0Aexport%20function%20post(st%2C%20%7B%20bloom%20%3D%200.7%2C%20radius%20%3D%200.5%2C%20lift%20%3D%20%5B0%2C%200%2C%200%5D%2C%20gain%20%3D%20%5B1%2C%201%2C%201%5D%2C%20sat%20%3D%201%2C%20vignette%20%3D%200.24%2C%20grain%20%3D%200.022%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(!st)%20return%20null%3B%0A%20%20const%20r%20%3D%20st.renderer%2C%20black%20%3D%20new%20THREE.MeshBasicMaterial(%7B%20color%3A%200x000000%20%7D)%2C%20saved%20%3D%20new%20Map()%3B%0A%20%20let%20glows%20%3D%20false%3B%0A%20%20st.scene.traverse((o)%20%3D%3E%20%7B%20%5B%5D.concat(o.material%20%7C%7C%20%5B%5D).forEach((m)%20%3D%3E%20%7B%20if%20(m.userData.glow)%20glows%20%3D%20true%3B%20%7D)%3B%20%7D)%3B%0A%20%20const%20composer%20%3D%20new%20EffectComposer(r)%2C%20finish%20%3D%20new%20ShaderPass(FINISH_SHADER)%3B%0A%20%20Object.assign(finish.uniforms%2C%20%7B%20lift%3A%20%7B%20value%3A%20new%20THREE.Vector3(...lift)%20%7D%2C%20gain%3A%20%7B%20value%3A%20new%20THREE.Vector3(...gain)%20%7D%20%7D)%3B%0A%20%20finish.uniforms.sat.value%20%3D%20sat%3B%20finish.uniforms.vignette.value%20%3D%20vignette%3B%20finish.uniforms.grain.value%20%3D%20grain%3B%0A%20%20composer.addPass(new%20RenderPass(st.scene%2C%20st.camera))%3B%0A%20%20let%20glowPass%20%3D%20null%2C%20bloomPass%20%3D%20null%3B%0A%20%20if%20(glows%20%26%26%20bloom%20%3E%200)%20%7B%0A%20%20%20%20glowPass%20%3D%20new%20EffectComposer(r)%3B%20glowPass.renderToScreen%20%3D%20false%3B%0A%20%20%20%20bloomPass%20%3D%20new%20UnrealBloomPass(new%20THREE.Vector2(st.width%2C%20st.height)%2C%201%2C%20radius%2C%200)%3B%0A%20%20%20%20glowPass.addPass(new%20RenderPass(st.scene%2C%20st.camera))%3B%20glowPass.addPass(bloomPass)%3B%0A%20%20%20%20const%20mix%20%3D%20new%20ShaderPass(MIX_SHADER%2C%20%22baseTexture%22)%3B%0A%20%20%20%20mix.uniforms.bloomTexture.value%20%3D%20glowPass.renderTarget2.texture%3B%20mix.uniforms.amount.value%20%3D%20bloom%3B%0A%20%20%20%20composer.addPass(mix)%3B%0A%20%20%7D%0A%20%20composer.addPass(new%20OutputPass())%3B%20composer.addPass(finish)%3B%0A%20%20const%20darken%20%3D%20()%20%3D%3E%20st.scene.traverse((o)%20%3D%3E%20%7B%20if%20(o.isMesh%20%26%26%20o.material%20%26%26%20!%5B%5D.concat(o.material).some((m)%20%3D%3E%20m.userData.glow))%20%7B%20saved.set(o%2C%20o.material)%3B%20o.material%20%3D%20black%3B%20%7D%20%7D)%3B%0A%20%20const%20restore%20%3D%20()%20%3D%3E%20%7B%20saved.forEach((m%2C%20o)%20%3D%3E%20%7B%20o.material%20%3D%20m%3B%20%7D)%3B%20saved.clear()%3B%20%7D%3B%0A%20%20st.render%20%3D%20()%20%3D%3E%20%7B%0A%20%20%20%20finish.uniforms.time.value%20%3D%20(performance.now()%20%2F%201000)%20%25%20100%3B%0A%20%20%20%20if%20(glowPass)%20%7B%20const%20fog%20%3D%20st.scene.fog%3B%20st.scene.fog%20%3D%20null%3B%20darken()%3B%20glowPass.render()%3B%20restore()%3B%20st.scene.fog%20%3D%20fog%3B%20%7D%0A%20%20%20%20composer.render()%3B%0A%20%20%7D%3B%0A%20%20st.resize%20%3D%20(w%2C%20h)%20%3D%3E%20%7B%20%5Bcomposer%2C%20glowPass%5D.forEach((c)%20%3D%3E%20%7B%20if%20(c)%20%7B%20c.setPixelRatio(r.getPixelRatio())%3B%20c.setSize(w%2C%20h)%3B%20%7D%20%7D)%3B%20%7D%3B%0A%20%20st.resize(st.width%2C%20st.height)%3B%0A%20%20return%20%7B%20composer%2C%20bloom%3A%20bloomPass%2C%20finish%20%7D%3B%0A%7D%0A%0A%2F%2F%20A%20floor%20that%20catches%20real%20soft%20shadows%20from%20the%20studio%20key%20light%2C%20plus%20a%0A%2F%2F%20soft%20contact%20shadow%20right%20under%20the%20object%2C%20so%20it%20never%20floats%20in%20a%20void.%0A%2F%2F%20up%20is%20the%20axis%20that%20points%20away%20from%20the%20floor%20(y%20by%20default).%0Aexport%20function%20ground(st%2C%20%7B%20at%20%3D%20-1%2C%20size%20%3D%2040%2C%20opacity%20%3D%200.42%2C%20contact%20%3D%200.55%2C%20up%20%3D%20%22y%22%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(!st)%20return%20null%3B%0A%20%20st.renderer.shadowMap.enabled%20%3D%20true%3B%20st.renderer.shadowMap.type%20%3D%20THREE.PCFSoftShadowMap%3B%0A%20%20st.scene.traverse((o)%20%3D%3E%20%7B%20if%20(o.isMesh%20%26%26%20!o.userData.backdrop)%20%7B%20o.castShadow%20%3D%20true%3B%20o.receiveShadow%20%3D%20true%3B%20%7D%20if%20(o.isDirectionalLight)%20%7B%20o.castShadow%20%3D%20true%3B%20o.shadow.mapSize.set(2048%2C%202048)%3B%20Object.assign(o.shadow.camera%2C%20%7B%20left%3A%20-size%20%2F%203%2C%20right%3A%20size%20%2F%203%2C%20top%3A%20size%20%2F%203%2C%20bottom%3A%20-size%20%2F%203%2C%20near%3A%200.5%2C%20far%3A%2060%20%7D)%3B%20o.shadow.bias%20%3D%20-0.0004%3B%20o.shadow.normalBias%20%3D%200.02%3B%20%7D%20%7D)%3B%0A%20%20const%20floor%20%3D%20new%20THREE.Mesh(new%20THREE.PlaneGeometry(size%2C%20size)%2C%20new%20THREE.ShadowMaterial(%7B%20opacity%2C%20transparent%3A%20true%20%7D))%3B%0A%20%20const%20blob%20%3D%20new%20THREE.Mesh(new%20THREE.PlaneGeometry(size%20%2F%202.2%2C%20size%20%2F%202.2)%2C%20new%20THREE.MeshBasicMaterial(%7B%20map%3A%20contactTexture()%2C%20transparent%3A%20true%2C%20opacity%3A%20contact%2C%20depthWrite%3A%20false%2C%20toneMapped%3A%20false%20%7D))%3B%0A%20%20const%20g%20%3D%20group(floor%2C%20blob)%3B%0A%20%20floor.receiveShadow%20%3D%20true%3B%20blob.position.z%20%3D%200.01%3B%20floor.userData.backdrop%20%3D%20blob.userData.backdrop%20%3D%20true%3B%0A%20%20if%20(up%20%3D%3D%3D%20%22y%22)%20%7B%20g.rotation.x%20%3D%20-Math.PI%20%2F%202%3B%20g.position.y%20%3D%20at%3B%20%7D%20else%20g.position.z%20%3D%20at%3B%0A%20%20st.scene.add(g)%3B%0A%20%20return%20g%3B%0A%7D%0Aconst%20contactTexture%20%3D%20once(()%20%3D%3E%20canvasTexture(256%2C%20(g%2C%20n)%20%3D%3E%20%7B%20const%20r%20%3D%20g.createRadialGradient(n%20%2F%202%2C%20n%20%2F%202%2C%200%2C%20n%20%2F%202%2C%20n%20%2F%202%2C%20n%20%2F%202)%3B%20r.addColorStop(0%2C%20%22rgba(0%2C0%2C0%2C0.9)%22)%3B%20r.addColorStop(0.45%2C%20%22rgba(0%2C0%2C0%2C0.35)%22)%3B%20r.addColorStop(1%2C%20%22rgba(0%2C0%2C0%2C0)%22)%3B%20g.fillStyle%20%3D%20r%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20%7D))%3B%0A%0A%2F%2F%20Depth%20around%20the%20object%3A%20a%20graded%20backdrop%20dome%20(top%20to%20bottom%20colour)%20and%0A%2F%2F%20distance%20fog%20in%20the%20same%20colour%20family%2C%20like%20a%20lit%20studio%20or%20a%20hazy%20world.%0Aexport%20function%20atmosphere(st%2C%20%7B%20top%20%3D%200x1b1f27%2C%20bottom%20%3D%200x060709%2C%20fog%20%3D%20null%2C%20near%20%3D%2060%2C%20far%20%3D%20240%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(!st)%20return%20null%3B%0A%20%20const%20mat%20%3D%20new%20THREE.ShaderMaterial(%7B%20side%3A%20THREE.BackSide%2C%20depthWrite%3A%20false%2C%20uniforms%3A%20%7B%20top%3A%20%7B%20value%3A%20new%20THREE.Color(top)%20%7D%2C%20bottom%3A%20%7B%20value%3A%20new%20THREE.Color(bottom)%20%7D%20%7D%2C%0A%20%20%20%20vertexShader%3A%20%22varying%20vec3%20vDir%3B%20void%20main()%20%7B%20vDir%20%3D%20normalize(position)%3B%20gl_Position%20%3D%20projectionMatrix%20*%20modelViewMatrix%20*%20vec4(position%2C%201.0)%3B%20%7D%22%2C%0A%20%20%20%20fragmentShader%3A%20%22uniform%20vec3%20top%2C%20bottom%3B%20varying%20vec3%20vDir%3B%20void%20main()%20%7B%20gl_FragColor%20%3D%20vec4(mix(bottom%2C%20top%2C%20smoothstep(-0.35%2C%200.7%2C%20vDir.y))%2C%201.0)%3B%5Cn%23include%20%3Ctonemapping_fragment%3E%5Cn%23include%20%3Ccolorspace_fragment%3E%5Cn%7D%22%20%7D)%3B%0A%20%20const%20dome%20%3D%20new%20THREE.Mesh(new%20THREE.SphereGeometry(400%2C%2048%2C%2024)%2C%20mat)%3B%0A%20%20dome.userData.backdrop%20%3D%20true%3B%20dome.renderOrder%20%3D%20-1%3B%0A%20%20st.scene.add(dome)%3B%0A%20%20st.scene.fog%20%3D%20new%20THREE.Fog(fog%20%3F%3F%20bottom%2C%20near%2C%20far)%3B%0A%20%20return%20dome%3B%0A%7D%0A%0A%2F%2F%20Product%20screens%20for%20other%20sections%2C%20rendered%20from%20the%20real%20model%3A%20every%0A%2F%2F%20canvas%5Bdata-screen%5D%20on%20the%20page%20gets%20a%20still%20of%20object%20from%20a%20named%20angle%0A%2F%2F%20(three-quarter%2C%20top%2C%20profile%2C%20detail)%2C%20in%20an%20optional%20data-colourway%0A%2F%2F%20(%22light%22%20or%20%22accent%22)%2C%20on%20a%20transparent%20background.%20colourways%20maps%20a%20name%0A%2F%2F%20to%20%7B%20materialKey%3A%20hex%20%7D%20over%20the%20materials%20passed%20in.%20Runs%20once%2C%20before%20ready().%0Aconst%20SCREEN_ANGLES%20%3D%20%7B%20%22three-quarter%22%3A%20%7B%20rot%3A%20%5B-0.95%2C%200%2C%20-0.42%5D%2C%20zoom%3A%201%2C%20light%3A%200.8%20%7D%2C%20top%3A%20%7B%20rot%3A%20%5B0%2C%200%2C%200%5D%2C%20zoom%3A%201%2C%20light%3A%200.4%20%7D%2C%20profile%3A%20%7B%20rot%3A%20%5B-1.38%2C%200%2C%20-0.16%5D%2C%20zoom%3A%201%2C%20light%3A%201.2%20%7D%2C%20detail%3A%20%7B%20rot%3A%20%5B-0.9%2C%200%2C%20-0.62%5D%2C%20zoom%3A%200.45%2C%20light%3A%201%2C%20aim%3A%20%5B0.5%2C%20-0.2%5D%20%7D%20%7D%3B%0Aexport%20function%20screens(st%2C%20object%2C%20%7B%20materials%20%3D%20%7B%7D%2C%20colourways%20%3D%20%7B%7D%2C%20light%2C%20angles%20%3D%20%7B%7D%2C%20variants%20%3D%20%7B%7D%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20list%20%3D%20%5B...document.querySelectorAll(%22canvas%5Bdata-screen%5D%22)%5D%3B%0A%20%20if%20(!st%20%7C%7C%20!list.length)%20return%3B%0A%20%20const%20pose%20%3D%20(o)%20%3D%3E%20%5Bo%2C%20o.position.clone()%2C%20o.rotation.clone()%2C%20o.scale.clone()%5D%3B%0A%20%20const%20rest%20%3D%20%5B%5D%3B%20object.traverse((o)%20%3D%3E%20rest.push(pose(o)))%3B%0A%20%20const%20shoot%20%3D%20(cs)%20%3D%3E%20%7B%0A%20%20%20%20const%20now%20%3D%20rest.map((%5Bo%5D)%20%3D%3E%20pose(o))%2C%20apply%20%3D%20(set)%20%3D%3E%20set.forEach((%5Bo%2C%20p%2C%20r%2C%20k%5D)%20%3D%3E%20%7B%20o.position.copy(p)%3B%20o.rotation.copy(r)%3B%20o.scale.copy(k)%3B%20%7D)%3B%0A%20%20%20%20const%20r%20%3D%20st.renderer%2C%20cam%20%3D%20st.camera%2C%20keep%20%3D%20%7B%20cam%3A%20cam.position.clone()%2C%20q%3A%20cam.quaternion.clone()%2C%20ratio%3A%20r.getPixelRatio()%2C%20exposure%3A%20r.toneMappingExposure%20%7D%3B%0A%20%20%20%20apply(rest)%3B%0A%20%20%20%20const%20fog%20%3D%20st.scene.fog%2C%20hidden%20%3D%20%5B%5D%3B%20st.scene.fog%20%3D%20null%3B%0A%20%20%20%20st.scene.traverse((o)%20%3D%3E%20%7B%20if%20(o.userData.backdrop%20%26%26%20o.visible)%20%7B%20o.visible%20%3D%20false%3B%20hidden.push(o)%3B%20%7D%20%7D)%3B%0A%20%20%20%20const%20named%20%3D%20Object.assign(%7B%7D%2C%20SCREEN_ANGLES%2C%20angles)%3B%0A%20%20%20%20cs.forEach((c)%20%3D%3E%20screenshot(%7B%20st%2C%20object%2C%20c%2C%20named%2C%20variant%3A%20variants%5Bc.dataset.variant%5D%2C%20scheme%3A%20colourways%5Bc.dataset.colourway%5D%2C%20materials%2C%20light%20%7D))%3B%0A%20%20%20%20apply(now)%3B%20st.scene.fog%20%3D%20fog%3B%20hidden.forEach((o)%20%3D%3E%20%7B%20o.visible%20%3D%20true%3B%20%7D)%3B%0A%20%20%20%20cam.position.copy(keep.cam)%3B%20cam.quaternion.copy(keep.q)%3B%0A%20%20%20%20r.setPixelRatio(keep.ratio)%3B%20r.toneMappingExposure%20%3D%20keep.exposure%3B%20r.setSize(st.width%2C%20st.height%2C%20false)%3B%0A%20%20%20%20cam.aspect%20%3D%20st.width%20%2F%20st.height%3B%20cam.updateProjectionMatrix()%3B%20st.request%20%26%26%20st.request()%3B%0A%20%20%7D%3B%0A%20%20if%20(typeof%20ResizeObserver%20%3D%3D%3D%20%22undefined%22)%20return%20shoot(list)%3B%0A%20%20%2F%2F%20Each%20canvas%20is%20shot%20once%20it%20has%20its%20laid-out%20size%2C%20again%20if%20that%20size%0A%20%20%2F%2F%20changes%2C%20and%20again%20(with%20a%20soft%20fade)%20when%20a%20tab%20changes%20its%20angle%20or%20colourway.%0A%20%20const%20ro%20%3D%20new%20ResizeObserver((es)%20%3D%3E%20shoot(es.map((e)%20%3D%3E%20e.target).filter((c)%20%3D%3E%20c.clientWidth%20%3E%201%20%26%26%20Math.abs(c.clientWidth%20*%20Math.min(devicePixelRatio%2C%202)%20-%20c.width)%20%3E%202)))%3B%0A%20%20const%20mo%20%3D%20new%20MutationObserver((ms)%20%3D%3E%20%7B%20const%20cs%20%3D%20%5B...new%20Set(ms.map((m)%20%3D%3E%20m.target))%5D%3B%20cs.forEach((c)%20%3D%3E%20%7B%20c.classList.remove(%22is-fresh%22)%3B%20void%20c.offsetWidth%3B%20c.classList.add(%22is-fresh%22)%3B%20%7D)%3B%20shoot(cs)%3B%20%7D)%3B%0A%20%20list.forEach((c)%20%3D%3E%20%7B%20ro.observe(c)%3B%20mo.observe(c%2C%20%7B%20attributes%3A%20true%2C%20attributeFilter%3A%20%5B%22data-screen%22%2C%20%22data-colourway%22%2C%20%22data-variant%22%5D%20%7D)%3B%20if%20(c.hasAttribute(%22data-orbit%22))%20orbit(c%2C%20shoot)%3B%20%7D)%3B%0A%7D%0A%2F%2F%20data-orbit%3A%20drag%20a%20product%20screen%20to%20turn%20the%20real%20model%2C%20with%20a%20little%20glide%20after%20release.%0Afunction%20orbit(c%2C%20shoot)%20%7B%0A%20%20const%20turn%20%3D%20(c.turn%20%3D%20%7B%20x%3A%200%2C%20z%3A%200%20%7D)%3B%20let%20last%20%3D%20null%2C%20vx%20%3D%200%2C%20vz%20%3D%200%2C%20queued%20%3D%200%3B%0A%20%20const%20frame%20%3D%20()%20%3D%3E%20%7B%20queued%20%3D%200%3B%20shoot(%5Bc%5D)%3B%20%7D%3B%0A%20%20const%20ask%20%3D%20()%20%3D%3E%20%7B%20if%20(!queued)%20queued%20%3D%20requestAnimationFrame(frame)%3B%20%7D%3B%0A%20%20const%20glide%20%3D%20()%20%3D%3E%20%7B%20vz%20*%3D%200.92%3B%20vx%20*%3D%200.92%3B%20turn.z%20%2B%3D%20vz%3B%20turn.x%20%3D%20Math.max(-0.5%2C%20Math.min(0.35%2C%20turn.x%20%2B%20vx))%3B%20ask()%3B%20if%20(Math.abs(vz)%20%2B%20Math.abs(vx)%20%3E%200.0008%20%26%26%20!last)%20requestAnimationFrame(glide)%3B%20%7D%3B%0A%20%20c.style.touchAction%20%3D%20%22pan-y%22%3B%20c.style.cursor%20%3D%20%22grab%22%3B%0A%20%20c.addEventListener(%22pointerdown%22%2C%20(e)%20%3D%3E%20%7B%20last%20%3D%20%5Be.clientX%2C%20e.clientY%5D%3B%20c.setPointerCapture(e.pointerId)%3B%20c.style.cursor%20%3D%20%22grabbing%22%3B%20%7D)%3B%0A%20%20c.addEventListener(%22pointermove%22%2C%20(e)%20%3D%3E%20%7B%20if%20(!last)%20return%3B%20vz%20%3D%20(e.clientX%20-%20last%5B0%5D)%20*%200.009%3B%20vx%20%3D%20(e.clientY%20-%20last%5B1%5D)%20*%200.005%3B%20last%20%3D%20%5Be.clientX%2C%20e.clientY%5D%3B%20turn.z%20%2B%3D%20vz%3B%20turn.x%20%3D%20Math.max(-0.5%2C%20Math.min(0.35%2C%20turn.x%20%2B%20vx))%3B%20ask()%3B%20%7D)%3B%0A%20%20const%20end%20%3D%20()%20%3D%3E%20%7B%20if%20(!last)%20return%3B%20last%20%3D%20null%3B%20c.style.cursor%20%3D%20%22grab%22%3B%20requestAnimationFrame(glide)%3B%20%7D%3B%0A%20%20c.addEventListener(%22pointerup%22%2C%20end)%3B%20c.addEventListener(%22pointercancel%22%2C%20end)%3B%0A%7D%0Afunction%20screenshot(%7B%20st%2C%20object%2C%20c%2C%20named%2C%20variant%2C%20scheme%2C%20materials%2C%20light%20%7D)%20%7B%0A%20%20const%20r%20%3D%20st.renderer%2C%20cam%20%3D%20st.camera%2C%20a%20%3D%20named%5Bc.dataset.screen%5D%20%7C%7C%20named%5B%22three-quarter%22%5D%2C%20ratio%20%3D%20Math.min(devicePixelRatio%2C%20c.turn%20%3F%201.5%20%3A%202)%3B%0A%20%20c.width%20%3D%20Math.round((c.clientWidth%20%7C%7C%20640)%20*%20ratio)%3B%20c.height%20%3D%20Math.round((c.clientHeight%20%7C%7C%20400)%20*%20ratio)%3B%0A%20%20r.setPixelRatio(1)%3B%20r.setSize(c.width%2C%20c.height%2C%20false)%3B%20r.toneMappingExposure%20%3D%201%3B%0A%20%20cam.aspect%20%3D%20c.width%20%2F%20c.height%3B%20cam.updateProjectionMatrix()%3B%0A%20%20if%20(variant)%20variant(true)%3B%0A%20%20const%20t%20%3D%20c.turn%20%7C%7C%20%7B%20x%3A%200%2C%20z%3A%200%20%7D%3B%0A%20%20object.position.set(0%2C%200%2C%200)%3B%20object.rotation.set(a.rot%5B0%5D%20%2B%20t.x%2C%20a.rot%5B1%5D%2C%20a.rot%5B2%5D%20%2B%20t.z)%3B%20object.scale.setScalar(1)%3B%20object.updateMatrixWorld(true)%3B%0A%20%20%2F%2F%20Frame%20the%20posed%20object's%20real%20bounds%20with%20a%20little%20air%2C%20whatever%20the%20canvas%20shape.%0A%20%20const%20box%20%3D%20visibleBox(object)%2C%20mid%20%3D%20box.getCenter(new%20THREE.Vector3())%2C%20size%20%3D%20box.getSize(new%20THREE.Vector3())%3B%0A%20%20const%20tan%20%3D%20Math.tan(THREE.MathUtils.degToRad(cam.fov)%20%2F%202)%2C%20aim%20%3D%20a.aim%20%7C%7C%20%5B0%2C%200%5D%3B%0A%20%20const%20fit%20%3D%20(Math.max(size.x%20%2F%202%20%2F%20(tan%20*%20cam.aspect)%2C%20size.y%20%2F%202%20%2F%20tan)%20*%201.14%20%2B%20size.z%20%2F%202)%20*%20a.zoom%2C%20x%20%3D%20mid.x%20%2B%20(aim%5B0%5D%20*%20size.x)%20%2F%202%2C%20y%20%3D%20mid.y%20%2B%20(aim%5B1%5D%20*%20size.y)%20%2F%202%3B%0A%20%20cam.position.set(x%2C%20y%2C%20mid.z%20%2B%20fit)%3B%20cam.lookAt(x%2C%20y%2C%20mid.z)%3B%20cam.updateMatrixWorld()%3B%0A%20%20if%20(light)%20light.relight(a.light)%3B%0A%20%20const%20undo%20%3D%20recolour(materials%2C%20scheme)%3B%0A%20%20r.render(st.scene%2C%20cam)%3B%0A%20%20if%20(variant)%20variant(false)%3B%0A%20%20c.getContext(%222d%22).drawImage(r.domElement%2C%200%2C%200%2C%20c.width%2C%20c.height)%3B%0A%20%20undo()%3B%20c.classList.add(%22is-live%22)%3B%0A%7D%0A%2F%2F%20Bounds%20of%20what%20is%20actually%20shown%2C%20so%20a%20variant%20that%20hides%20parts%20is%20framed%20tightly.%0Afunction%20visibleBox(object)%20%7B%0A%20%20const%20box%20%3D%20new%20THREE.Box3()%2C%20part%20%3D%20new%20THREE.Box3()%3B%0A%20%20if%20(!object.traverseVisible)%20return%20box.setFromObject(object)%3B%0A%20%20object.traverseVisible((o)%20%3D%3E%20%7B%0A%20%20%20%20if%20(!o.geometry)%20return%3B%0A%20%20%20%20if%20(o.isInstancedMesh)%20%7B%20o.computeBoundingBox()%3B%20part.copy(o.boundingBox)%3B%20%7D%20else%20%7B%20if%20(!o.geometry.boundingBox)%20o.geometry.computeBoundingBox()%3B%20part.copy(o.geometry.boundingBox)%3B%20%7D%0A%20%20%20%20box.union(part.applyMatrix4(o.matrixWorld))%3B%0A%20%20%7D)%3B%0A%20%20return%20box%3B%0A%7D%0Afunction%20recolour(materials%2C%20scheme)%20%7B%0A%20%20const%20was%20%3D%20%5B%5D%3B%0A%20%20for%20(const%20%5Bk%2C%20hex%5D%20of%20Object.entries(scheme%20%7C%7C%20%7B%7D))%20if%20(materials%5Bk%5D)%20%7B%20was.push(%5Bmaterials%5Bk%5D%2C%20materials%5Bk%5D.color.getHex()%5D)%3B%20materials%5Bk%5D.color.setHex(hex)%3B%20%7D%0A%20%20return%20()%20%3D%3E%20was.forEach((%5Bm%2C%20hex%5D)%20%3D%3E%20m.color.setHex(hex))%3B%0A%7D%0A%0Aexport%20function%20ready(st)%20%7B%0A%20%20if%20(st)%20%7B%20st.frame()%3B%20st.canvas.classList.add(%22is-live%22)%3B%20%7D%0A%20%20document.dispatchEvent(new%20Event(%22scene%3Aready%22))%3B%0A%7D%0A" } }</script>
<script type="module">
import { stage, studio, finish, texture, shape, mesh, group, many, exploder, callouts, atlas, decals, shots, follow, chapters, screens, atmosphere, ground, post, ease, ready } from "druve/scene-kit";

const root = document.querySelector(".s-hero");
chapters(root);
const st = stage(root.querySelector("[data-scene]"));
if (st) build(st); else ready(null);

function build(st) {
  const keys = layout(), rainbow = texture.rainbow(16), light = studio(st);
  const mats = { dark: finish.paint(0x15161a, 0.4), pale: finish.paint(0xe9e7e1, 0.44), body: finish.paint(0x0d0e11, 0.3), trim: finish.paint(0x1b1c21, 0.2) };
  const parts = { caps: makeCaps(keys, mats), switches: makeSwitches(keys), plate: makePlate(keys), pcb: makePcb(keys), caseG: makeCase(rainbow, mats) };
  const board = group(parts.caseG, parts.pcb, parts.plate, parts.switches, parts.caps);
  st.scene.add(board);
  atmosphere(st, { top: 0x1b1f27, bottom: 0x050608, near: 80, far: 300 });
  ground(st, { at: -5.4, size: 70, opacity: 0.55 });
  post(st, { bloom: 0.85, radius: 0.55, gain: [1.02, 1, 0.98], vignette: 0.28, grain: 0.025 });
  screens(st, board, { materials: mats, light, colourways: {
    light: { dark: 0x2c4660, pale: 0xdfe6ec, body: 0xc4ccd4, trim: 0xe3e8ec },
    accent: { dark: 0x2a1d19, pale: 0xd8643a, body: 0x17110f, trim: 0x3a2a24 },
  } });
  direct({ st, board, parts, rainbow, light });
  ready(st);
}

function layout() {
  const k = (l, w = 1, pale = false) => ({ l, w, pale });
  const alpha = (s) => [...s].map((c) => k(c));
  const rows = [
    [k("Esc", 1, true), ...[..."1234567890-="].map((c, i) => k([c, "F" + (i + 1)])), k("Bksp", 2, true)],
    [k("Tab", 1.5, true), ...alpha("QWERTYUIOP[]"), k("\\", 1.5, true)],
    [k("Caps", 1.75, true), ...alpha("ASDFGHJKL;'"), k("Enter", 2.25, true)],
    [k("Shift", 2.25, true), ...alpha("ZXCVBNM,./"), k("Shift", 2.75, true)],
    [k("Ctrl", 1.25, true), k("Win", 1.25, true), k("Alt", 1.25, true), k("", 6.25), k("Alt", 1.25, true), k("Fn", 1.25, true), k("Menu", 1.25, true), k("Ctrl", 1.25, true)],
  ];
  return rows.flatMap((row, r) => { let x = -7.5; return row.map((c) => { const key = { ...c, x: x + c.w / 2, y: 2 - r }; x += c.w; return key; }); });
}

function makeCaps(keys, mats) {
  const capsOf = (list, mat) => group(...[...new Set(list.map((c) => c.w))].map((w) => {
    const set = list.filter((c) => c.w === w);
    return many(shape.cap(w - 0.06, 0.94, 0.52, { taper: 0.8, radius: 0.17, dish: 0.03 }), mat, set.length, (t, i) => t.position.set(set[i].x, set[i].y, 0));
  }));
  const legend = (list, ink) => {
    const set = list.filter((c) => c.l !== ""), at = atlas(set.map((c) => c.l), { color: ink });
    const d = decals(at, set.map((_, i) => i), (t, i) => t.position.set(set[i].x, set[i].y - 0.02, 0), { size: 0.64 });
    d.position.z = 0.26;
    return d;
  };
  const dark = keys.filter((c) => !c.pale), pale = keys.filter((c) => c.pale);
  const caps = group(capsOf(dark, mats.dark), capsOf(pale, mats.pale), legend(dark, "#e4e0d6"), legend(pale, "#1b1c20"));
  caps.position.z = 1.15;
  return caps;
}

function makeSwitches(keys) {
  const n = keys.length, stem = finish.plastic(0xc8362a, 0.28), pin = finish.gilt();
  const at = (z, dx = 0) => (t, i) => t.position.set(keys[i].x + dx, keys[i].y, z);
  const g = group(
    many(shape.cap(0.62, 0.62, 0.2, { taper: 0.97, radius: 0.025, dish: 0 }), finish.plastic(0x1b1c21, 0.62), n, at(-0.1)),
    many(shape.cap(0.6, 0.6, 0.2, { taper: 0.8, radius: 0.05, dish: 0 }), finish.glass(0.4), n, at(0.1)),
    many(shape.box(0.19, 0.05, 0.22, 0.012), stem, n, at(0.3)),
    many(shape.box(0.05, 0.19, 0.22, 0.012), stem, n, at(0.3)),
    many(shape.disc(0.022, 0.16, 12), pin, n, at(-0.27, -0.14)),
    many(shape.disc(0.022, 0.16, 12), pin, n, at(-0.27, 0.16)),
  );
  g.position.z = 0.42;
  return g;
}

function stabsOf(keys) {
  return keys.filter((k) => k.w >= 2).flatMap((k) => { const d = k.w >= 6 ? 2.5 : 0.62; return [[k.x - d, k.y - 0.04, 0.14, 0.34], [k.x + d, k.y - 0.04, 0.14, 0.34]]; });
}

function makePlate(keys) {
  const stabs = stabsOf(keys), cut = [...keys.map((k) => [k.x, k.y, 0.58, 0.58]), ...stabs];
  const screws = (t, i) => t.position.set([-6.9, 0, 6.9][i % 3], i < 3 ? 2.35 : -2.35, 0.04);
  const g = group(
    mesh(shape.extrude(shape.slots(shape.rounded(14.96, 5.36, 0.35), cut, 0.05), 0.06, 0.015), [finish.brushed(0xb4b9c1), finish.polished(0xd5d8dd)]),
    many(shape.box(0.16, 0.36, 0.14, 0.02), finish.plastic(0x101114, 0.4), stabs.length, (t, i) => t.position.set(stabs[i][0], stabs[i][1], -0.05)),
    many(shape.disc(0.09, 0.03, 24), finish.polished(), 6, screws),
  );
  g.position.z = 0.18;
  return g;
}

function pcbArt(keys) {
  const u = (x) => ((x + 7.4) / 14.8) * 2048, v = (y) => (1 - (y + 2.6) / 5.2) * 2048;
  return texture.print((g) => {
    g.fillStyle = "#103424"; g.fillRect(0, 0, 2048, 2048);
    g.strokeStyle = "#1d6644"; g.lineWidth = 3; g.lineJoin = "round";
    for (const k of keys) { g.beginPath(); g.moveTo(u(k.x - 0.14), v(k.y)); g.lineTo(u(k.x + 0.06), v(k.y - 0.2)); g.lineTo(u(k.x + 0.06), v(k.y - 0.4)); g.lineTo(u(k.x + 0.94), v(k.y - 0.4)); g.moveTo(u(k.x + 0.16), v(k.y + 0.1)); g.lineTo(u(k.x + 0.36), v(k.y + 0.3)); g.lineTo(u(k.x + 0.36), v(k.y + 0.6)); g.stroke(); }
    g.strokeStyle = "#e6e2d0"; g.lineWidth = 2;
    for (const k of keys) g.strokeRect(u(k.x - 0.36), v(k.y + 0.36), u(0.72) - u(0), v(-0.36) - v(0.36));
    g.fillStyle = "#e6e2d0"; g.font = "600 26px Manrope, sans-serif"; g.fillText("KEYFORM 60  REV C", 36, 2010);
  }, { size: 2048 });
}

function makePcb(keys) {
  const art = pcbArt(keys), n = keys.length, at = (z, dx = 0, dy = 0) => (t, i) => t.position.set(keys[i].x + dx, keys[i].y + dy, z);
  art.repeat.set(1 / 14.8, 1 / 5.2); art.offset.set(0.5, 0.5);
  const pins = (t, i) => { const side = Math.floor(i / 8), k = (i % 8) * 0.1 - 0.35, p = [[k, -0.52], [k, 0.52], [-0.52, k], [0.52, k]][side]; t.position.set(-5 + p[0], 1.3 + p[1], 0.06); t.rotation.z = side >= 2 ? Math.PI / 2 : 0; };
  const g = group(
    mesh(shape.extrude(shape.rounded(14.8, 5.2, 0.3), 0.07, 0.01), [finish.surface({ map: art, bump: art }, { metalness: 0.15, roughness: 0.55 }), finish.gilt()]),
    many(shape.disc(0.06, 0.016, 20), finish.gilt(), n, at(0.045, -0.14)),
    many(shape.disc(0.06, 0.016, 20), finish.gilt(), n, at(0.045, 0.16)),
    many(shape.box(0.2, 0.09, 0.06, 0.02), finish.plastic(0x0c0d0f, 0.4), n, at(0.06, 0.3, -0.32)),
    mesh(shape.box(0.9, 0.9, 0.1, 0.03), finish.plastic(0x0b0c0e, 0.45), -5, 1.3, 0.08),
    many(shape.box(0.04, 0.14, 0.02, 0.008), finish.polished(), 32, pins),
    mesh(shape.box(0.92, 0.7, 0.32, 0.14), finish.polished(), 0, 2.3, 0.2),
  );
  g.position.z = -0.2;
  return g;
}

function makeCase(rainbow, mats) {
  const W = 15.8, D = 6.2;
  return group(
    mesh(shape.extrude(shape.cut(shape.rounded(W, D, 0.72), 15.0, 5.4, 0.42), 0.9, 0.12), [mats.body, mats.trim], 0, 0, 0.1),
    mesh(shape.extrude(shape.cut(shape.rounded(W + 0.16, D + 0.16, 0.8), W - 0.5, D - 0.5, 0.52), 0.26, 0.02), finish.glow(rainbow), 0, 0, -0.62),
    mesh(shape.extrude(shape.rounded(W, D, 0.72), 0.2, 0.08), mats.body, 0, 0, -0.9),
    many(shape.box(1.5, 0.5, 0.16, 0.06), finish.rubber(), 2, (t, i) => t.position.set(i ? 6 : -6, 2.2, -1.06)),
  );
}

function direct({ st, board, parts, rainbow, light }) {
  const view = follow(root, st), { mix, out3, smooth } = ease;
  const explode = exploder([
    { obj: parts.caps, to: [0.4, 0.7, 5.4], spin: [0.1, 0.06, 0.05] },
    { obj: parts.switches, to: [0.2, 0.3, 3.5], spin: [0, 0, -0.04] },
    { obj: parts.plate, to: [0, 0, 1.9], spin: [0.03, 0, 0] },
    { obj: parts.pcb, to: [0, 0, -1.0] },
    { obj: parts.caseG, to: [0, 0, -3.2] },
  ]);
  const place = callouts(st, Object.values(parts), [...root.querySelectorAll(".s-hero__spots span")], [...root.querySelectorAll(".s-hero__lines g")]);
  let apart = 0;
  const pose = ({ rot, pos, dist, look, glow, exposure = 1 }) => {
    board.rotation.set(...rot); board.scale.setScalar(1); board.position.set(...pos);
    st.camera.position.set(look[0], look[1], dist); st.camera.lookAt(look[2], look[3], 0); light.relight(glow, exposure);
  };
  const w = st.wide, shift = w ? 6.4 : 0;
  const play = shots([
    { at: 0, pose: (t) => { apart = 0; pose({ rot: [-0.95, 0, mix(-0.5, -0.4, t)], pos: [w ? 4.6 : 0, w ? -1.4 : 1.6, 0], dist: w ? 41 : 56, look: [0, 0, 0, 0], glow: mix(0, 0.5, t) }); } },
    { at: 0.22, cut: true, pose: (t) => { apart = 0; pose({ rot: [-1.1, 0, -0.18], pos: [0, 0, 0], dist: w ? 11 : 15, look: [mix(-3, 2, t) - shift + (w ? 0 : 1), mix(-2.2, -0.6, t), mix(-3, 2, t) - shift, mix(0.3, 0.8, t)], glow: mix(1.7, 2.1, t), exposure: 1.1 }); } },
    { at: 0.42, cut: true, pose: (t) => { apart = smooth(0, 0.22, t); pose({ rot: [mix(-0.85, -0.7, t), 0, mix(-0.55, -0.4, t)], pos: [w ? 3.4 : 0, w ? -0.2 : 3.4, 0], dist: w ? 52 : 74, look: [0, 0, 0, 0], glow: mix(0.8, 1.1, t), exposure: 1.05 }); } },
  ], st);
  st.draw = () => {
    play(view.progress);
    explode(Math.max(apart, 1 - out3(view.enter)));
    const settle = out3(view.open);
    if (settle > 0) { st.camera.position.z += 9 * settle; board.rotation.z += 0.2 * settle; }
    rainbow.offset.x = view.progress * 0.6;
    st.renderer.toneMappingExposure *= 0.35 + 0.65 * out3(view.enter);
    root.classList.toggle("is-exploded", apart > 0.9 && view.open < 0.05);
  };
  st.after = () => { if (root.classList.contains("is-exploded")) place(); };
}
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

- No issues found by the automatic checks.

## Keep building

Paste this line into your next request to keep the same palette, type and stack:

```text
druve-project {"v":1,"title":"Keyform","palette":"obsidian-steel","fonts":"precision","stack":"html","accent":null}
```

Nothing was run or previewed. Open the page and look at it in both themes before shipping.
