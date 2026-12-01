# Oktav

Built 7 of 7 section(s) in 7 model call(s).

## Design decisions

- **What:** landing page, bold register, single HTML file
- **Palette:** obsidian, brushed steel and pale silver (light and dark)
- **Type:** Syncopate for headings, Manrope for text, Monsieur La Doulaise mixed into headings
- **Scroll:** smooth scrolling with Lenis and GSAP ScrollTrigger (reveals, parallax, pinning, scroll-scrubbed sequences, scroll-feel zones, slide-up pages)
- **Depth:** WebGL scene in the hero section, studio-lit, with a static SVG fallback
- **Intro:** a blueprint drawing of the subject draws itself while the page loads, then slides away
- **Opening:** the 3D stage settles into a framed card inside the page margins and scrolls on, while the scene eases back
- **Exploded view:** requested, so the scene must burst into labelled, individually detailed parts
- **Ribbon:** one thick, smooth line in the accent colour draws itself across the gap after features, joining it to the next section
- **Product configurator:** the showcase renders the real 3D model, which the visitor drags to turn, with finish and view pickers and per-finish specs
- **Interaction:** hover moments (reveal, tilt, magnet, lift), finished buttons, accordions and sliders; touch and keyboard see everything
- **Sections:** intro → hero → features → showcase → how → faq → cta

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
<title>Oktav</title>
<script>(function(){var r=document.documentElement;document.addEventListener("scene:ready",function(){r.setAttribute("data-scene-ready","")});try{var k="site-theme",s=localStorage.getItem(k),d=true;r.setAttribute("data-theme",s||(d?"dark":"light"))}catch(e){r.setAttribute("data-theme","dark")}})();</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syncopate:wght@400;700&family=Manrope:wght@400;700&family=Monsieur+La+Doulaise:wght@400&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lenis@1.3.28/dist/lenis.css">
<style>
:root, [data-theme="light"] { --bg: #EEF0F2; --surface: #FFFFFF; --ink: #0D1116; --muted: #4B5560; --line: #D5DAE0; --accent: #34446E; --accent-ink: #FFFFFF; }
[data-theme="dark"] { --bg: #0A0E12; --surface: #12181E; --ink: #E8EBEE; --muted: #9AA4AE; --line: #232B33; --accent: #C3C8DC; --accent-ink: #0A0E12; }
:root {
  --font-display: 'Syncopate', ui-sans-serif, sans-serif;
  --font-body: 'Manrope', ui-sans-serif, sans-serif;
  --font-accent: 'Monsieur La Doulaise', cursive;
  --accent-scale: 1.65;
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

.s-intro svg { width: min(80vw, 30rem); height: auto; max-height: 62vh; color: var(--muted); }
.s-intro [pathLength] { stroke-dasharray: 1; stroke-dashoffset: 1; animation: intro-draw 1.4s var(--ease) forwards; animation-delay: calc(var(--i, 0) * 55ms); }
.s-intro text { opacity: 0; animation: intro-fade 0.6s 1.3s forwards; }
.s-intro.is-out { transform: translateY(-100%); visibility: hidden; }
@media (prefers-reduced-motion: reduce) {
  .s-intro { display: none; }
}

.s-hero__nav { position: fixed; inset: 0 0 auto; z-index: 40; display: flex; justify-content: space-between; align-items: center; padding: var(--space-4) var(--space-5); background: linear-gradient(var(--bg), transparent); }
.s-hero__links { display: none; }
.s-hero__mark { font-family: var(--font-display); font-weight: 700; font-size: var(--step-1); letter-spacing: 0.3em; text-transform: uppercase; text-decoration: none; }
.s-hero__tab { padding-block: var(--space-2); font-size: var(--step--1); letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none; color: var(--muted); transition: color var(--dur-1) var(--ease), text-underline-offset var(--dur-2) var(--ease); }
.s-hero__tab:hover, .s-hero__tab[aria-current="true"] { color: var(--ink); }
.s-hero__tab:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.55em; }
.s-hero__menu { display: inline-flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-4); border: 1px solid var(--line); border-radius: var(--radius-pill); background: color-mix(in oklab, var(--bg) 60%, transparent); backdrop-filter: blur(10px); font-size: var(--step--1); letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer; transition: border-color var(--dur-1) var(--ease), scale var(--dur-1) var(--ease); }
.s-hero__menu:hover { border-color: color-mix(in oklab, var(--ink) 45%, transparent); }
.s-hero__menu:active { scale: 0.96; }
.s-hero__menu::after { content: ""; width: 0.7em; height: 0.7em; background: linear-gradient(currentColor, currentColor) center / 100% 1.5px no-repeat, linear-gradient(currentColor, currentColor) center / 1.5px 100% no-repeat; transition: rotate var(--dur-2) var(--ease); }
.s-hero__menu[aria-expanded="true"]::after { rotate: 45deg; }
.s-hero__panel { position: absolute; top: calc(100% - var(--space-2)); right: var(--space-5); display: grid; min-width: 15rem; padding: var(--space-2); background: color-mix(in oklab, var(--surface) 92%, transparent); backdrop-filter: blur(14px); border: 1px solid var(--line); border-radius: var(--radius-m); box-shadow: 0 18px 40px -18px color-mix(in srgb, var(--ink) 50%, transparent); }
.s-hero__panel[hidden] { display: none; }
.s-hero__panel a { padding: var(--space-3) var(--space-4); border-radius: var(--radius-s); font-size: var(--step-0); letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none; transition: background var(--dur-1) var(--ease); }
.s-hero__panel a:hover { background: color-mix(in oklab, var(--ink) 8%, transparent); }
.s-hero__scrub { position: relative; height: 760vh; }
.s-hero__stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; background: radial-gradient(70% 60% at 62% 48%, color-mix(in oklab, var(--surface) 75%, var(--accent) 8%), var(--bg) 75%); }
.s-hero__stage::after { content: ""; position: absolute; inset: 50% 0 0; background: linear-gradient(transparent, var(--bg) 72%); pointer-events: none; }
.s-hero__canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 1.2s var(--ease); }
.s-hero__canvas.is-live { opacity: 1; }
.s-hero__fallback { position: absolute; inset: 8% 0 auto; margin-inline: auto; height: 52%; width: auto; color: var(--muted); transition: opacity var(--dur-3) var(--ease); }
.s-hero__canvas.is-live ~ .s-hero__fallback { opacity: 0; }
.s-hero__cut { position: absolute; inset: 0; z-index: 2; background: var(--bg); opacity: 0; pointer-events: none; }
.s-hero__cut.is-cut { animation: s-hero-cut 380ms cubic-bezier(0.3, 0, 0.2, 1); }
.s-hero__lines { position: absolute; inset: 0; z-index: 3; width: 100%; height: 100%; display: none; color: var(--muted); }
.s-hero__lines line { stroke: currentColor; stroke-width: 1; }
.s-hero__lines circle { fill: var(--bg); stroke: var(--ink); stroke-width: 1.2; }
.s-hero__spot { position: absolute; left: 0; top: 0; z-index: 4; display: flex; gap: var(--space-2); margin: -0.75em 0 0 -0.4rem; font-size: var(--step--1); letter-spacing: 0.14em; text-transform: uppercase; white-space: nowrap; }
.s-hero__spot b { font-weight: 400; color: var(--muted); }
.s-hero__spot > span { display: none; }
.s-hero__spots, .s-hero__lines { opacity: 0; transition: opacity var(--dur-3) var(--ease); }
.s-hero.is-exploded .s-hero__spots, .s-hero.is-exploded .s-hero__lines { opacity: 1; }
.s-hero__chapter { position: absolute; inset: auto var(--space-5) 5.5rem; z-index: 5; opacity: 0; transform: translateY(1.5rem); clip-path: inset(0 0 100% 0); transition: opacity var(--dur-3) var(--ease), transform var(--dur-3) var(--ease), clip-path var(--dur-3) var(--ease); pointer-events: none; }
.s-hero__chapter.is-active { opacity: 1; transform: none; clip-path: inset(0 0 -10% 0); pointer-events: auto; }
.s-hero__chapter h1, .s-hero__chapter h2 { font-size: var(--step-3); max-width: 13ch; text-transform: uppercase; letter-spacing: 0; }
.s-hero__chapter [data-accent] { color: var(--accent); }
.s-hero__chapter p { color: var(--muted); max-width: 34ch; }
.s-hero__link { display: inline-block; padding-bottom: var(--space-1); border-bottom: 1px solid var(--accent); text-decoration: none; font-size: var(--step--1); letter-spacing: 0.2em; text-transform: uppercase; }
.s-hero__legend { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, auto); gap: var(--space-1) var(--space-5); justify-content: start; font-size: var(--step--1); letter-spacing: 0.08em; color: var(--muted); }
.s-hero__legend b { font-weight: 400; color: var(--ink); margin-right: var(--space-2); }
@media (min-width: 64rem) {
  .s-hero__nav { display: grid; grid-template-columns: 1fr auto 1fr; gap: var(--space-6); }
  .s-hero__links { display: flex; gap: var(--space-6); }
  .s-hero__links--end { justify-content: flex-end; }
  .s-hero__menu, .s-hero__panel { display: none; }
}
@media (min-width: 48rem) {
  .s-hero__stage::after { display: none; }
  .s-hero__lines { display: block; }
  .s-hero__spot { margin-left: 0.6rem; }
  .s-hero__spot > span { display: inline; }
  .s-hero__legend { display: none; }
  .s-hero__fallback { inset: 0 6% 0 auto; margin: auto 0; height: 76%; }
  .s-hero__chapter { inset: 50% auto auto max(var(--space-6), calc((100vw - var(--container)) / 2)); width: 31rem; translate: 0 -50%; }
  .s-hero__chapter--low { inset: auto auto 6rem max(var(--space-6), calc((100vw - var(--container)) / 2)); translate: none; }
}
@media (prefers-reduced-motion: reduce) {
  .s-hero__spots, .s-hero__lines, .s-hero__canvas, .s-hero__cut { display: none; }
  .s-hero__scrub { height: auto; }
  .s-hero__stage { position: relative; height: auto; display: grid; gap: var(--space-7); padding: var(--space-8) var(--space-5); }
  .s-hero__stage::after { display: none; }
  .s-hero__fallback { position: relative; inset: auto; height: 22rem; margin: 0 auto; }
  .s-hero__chapter, .s-hero__chapter--low { position: relative; inset: auto; width: auto; translate: none; opacity: 1; transform: none; clip-path: none; pointer-events: auto; }
  .s-hero__legend { display: grid; }
}

.s-features { padding-block: var(--space-8); background: var(--bg); }
.s-features__head { display: grid; gap: var(--space-4); max-width: 60rem; }
.s-features__head h2 { font-size: var(--step-3); max-width: 20ch; margin: 0; }
.s-features__list { list-style: none; width: min(100% - 2 * var(--space-5), 80rem); margin: var(--space-8) auto 0; padding: 0; display: grid; gap: var(--space-8); }
.s-features__row { display: grid; gap: var(--space-5); align-items: center; }
.s-features__media { position: relative; margin: 0; aspect-ratio: 4 / 3; border-radius: var(--radius-l); overflow: hidden; background: radial-gradient(70% 70% at 50% 45%, color-mix(in oklab, var(--ink) 9%, var(--surface)), var(--bg) 88%); box-shadow: inset 0 0 0 1px var(--line); }
.s-features__media canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.s-features__copy { display: grid; gap: var(--space-4); align-content: center; max-width: 32rem; }
.s-features__copy h3 { margin: 0; font-size: var(--step-2); }
.s-features__copy p { margin: 0; color: var(--muted); }
.s-features__marks { margin: var(--space-3) 0 0; display: grid; border-top: 1px solid var(--line); }
.s-features__marks div { display: flex; justify-content: space-between; gap: var(--space-4); padding-block: var(--space-3); border-bottom: 1px solid var(--line); }
.s-features__marks dt { color: var(--muted); }
.s-features__marks dd { margin: 0; text-align: right; }
@media (min-width: 56rem) {
  .s-features__row { grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: clamp(var(--space-6), 8vw, var(--space-8)); }
  .s-features__row:nth-child(even) { grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); }
  .s-features__row:nth-child(even) .s-features__media { order: 2; }
}

.s-showcase { background: var(--bg); }
.s-showcase__stage { position: relative; background: radial-gradient(80% 70% at 50% 45%, color-mix(in oklab, var(--ink) 9%, var(--surface)), var(--surface) 88%); transition: background var(--dur-3) var(--ease); }
.s-showcase__title { position: absolute; z-index: 2; inset: var(--space-8) auto auto max(var(--space-5), calc((100vw - var(--container)) / 2)); margin: 0; max-width: 13ch; font-size: var(--step-3); opacity: calc(1 - clamp(0, (var(--reel, 0) - 0.11) * 14, 1)); }
.s-showcase__row { padding: 12vh max(var(--space-5), calc((100vw - var(--container)) / 2)) 0; gap: var(--space-7); }
.s-showcase__item { position: relative; margin: 0; width: min(76vw, 50rem); display: grid; justify-items: center; }
.s-showcase__item canvas { width: 100%; height: min(58vh, 40rem); object-fit: contain; }
@media (prefers-reduced-motion: reduce) {
  .s-showcase__title { position: static; padding: var(--space-8) var(--space-5) 0; opacity: 1; }
}

.s-how h2 { font-size: var(--step-3); max-width: 18ch; text-transform: uppercase; letter-spacing: 0; }
.s-how [data-accent] { color: var(--accent); }
.s-how__steps { list-style: none; margin: var(--space-7) 0 0; padding: 0; display: grid; gap: var(--space-5); }
.s-how__steps li { position: relative; padding-left: var(--space-7); }
.s-how__steps span { position: absolute; left: 0; top: 0.2rem; font-size: var(--step--1); letter-spacing: 0.2em; color: var(--accent); }
.s-how__steps h3 { font-size: var(--step-0); margin-bottom: var(--space-2); text-transform: uppercase; }
.s-how__steps p { color: var(--muted); margin: 0; }
@media (min-width: 48rem) {
  .s-how__steps { grid-template-columns: repeat(4, 1fr); gap: var(--space-5); }
  .s-how__steps li { padding: var(--space-7) 0 0; border-top: 1px solid var(--line); }
  .s-how__steps span { top: var(--space-4); }
}

.s-faq { padding-block: var(--space-8); background: var(--bg); }
.s-faq__grid { display: grid; gap: var(--space-7); }
.s-faq__head { display: grid; gap: var(--space-4); align-content: start; justify-items: start; }
.s-faq h2 { font-size: var(--step-3); max-width: 13ch; margin: 0; }
.s-faq__list { border-top: 1px solid var(--line); }
.s-faq details { border-bottom: 1px solid var(--line); }
.s-faq summary { padding-block: var(--space-5); font-size: var(--step-1); line-height: 1.3; transition: color var(--dur-1) var(--ease), padding var(--dur-2) var(--ease); }
.s-faq summary:hover { color: var(--accent); padding-left: var(--space-2); }
.s-faq summary::after { color: var(--accent); }
.s-faq details > div p { margin: 0; max-width: 52ch; padding-bottom: var(--space-5); color: var(--muted); }
@media (min-width: 48rem) {
  .s-faq__grid { grid-template-columns: 2fr 3fr; gap: var(--space-8); }
  .s-faq__head { position: sticky; top: var(--space-7); }
}

.s-cta__inner { display: grid; gap: var(--space-6); justify-items: center; text-align: center; padding-bottom: var(--space-8); }
.s-cta h2 { font-size: var(--step-4); max-width: 14ch; margin: 0; line-height: 1.04; }
.s-cta__form { display: grid; gap: var(--space-2); width: min(100%, 32rem); text-align: left; }
.s-cta__form label { font-size: var(--step--1); letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
.s-cta__form div { display: flex; flex-wrap: wrap; gap: var(--space-2); }
.s-cta__form input { flex: 1 1 14rem; padding: var(--space-3) var(--space-4); border: 1px solid var(--line); border-radius: var(--radius-pill); background: var(--surface); transition: border-color var(--dur-1) var(--ease); }
.s-cta__form input:hover { border-color: color-mix(in oklab, var(--ink) 40%, transparent); }
.s-cta__form input:focus-visible { outline: none; border-color: var(--accent); }
.s-cta__form .btn { flex: 1 1 auto; justify-content: center; letter-spacing: 0.14em; text-transform: uppercase; font-size: var(--step--1); }
.s-cta__done { margin: var(--space-2) 0 0; color: var(--accent); }
.s-cta__footer { padding-bottom: 6rem; }
.s-cta__links { display: flex; gap: var(--space-5); padding-block: var(--space-5); border-top: 1px solid var(--line); font-size: var(--step--1); letter-spacing: 0.2em; text-transform: uppercase; }
.s-cta__links a { text-decoration: none; }
.s-cta__links a:hover { color: var(--accent); }
.s-cta__word { margin: 0 auto; max-width: none; text-align: center; font-family: var(--font-display); font-weight: 700; font-size: 17vw; line-height: 0.9; letter-spacing: 0; text-transform: uppercase; color: color-mix(in oklab, var(--ink) 88%, var(--accent)); }
.s-cta__legal { margin-top: var(--space-5); font-size: var(--step--1); color: var(--muted); }
</style>
</head>
<body>
<main>
<div class="s-intro">
  <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="A rough blueprint of the Oktav watch: octagonal bezel, dial, hands and crown with dimension lines">
    <path pathLength="1" stroke-width="0.6" d="M150 18v264M18 150h264"/>
    <path pathLength="1" stroke-width="1.5" d="M121 72l59 1 41 41-1 71-41 40-58-1-42-41 1-70z"/>
    <path pathLength="1" stroke-width="0.9" d="M124 80l53 1 36 36-1 66-36 35-52-1-37-36 1-65z"/>
    <path pathLength="1" stroke-width="1.1" d="M150 92c32 0 57 26 57 58s-26 58-58 57-57-26-57-58 26-57 58-57z"/>
    <path pathLength="1" stroke-width="0.6" d="M150 100c28 0 50 22 50 50s-23 50-51 50-49-23-49-51 22-49 50-49z"/>
    <path pathLength="1" stroke-width="1.3" d="M146 101h8M146 199h8M101 146v8M199 146v8"/>
    <path pathLength="1" stroke-width="1" d="M175 107l-3 5M193 125l-5 3M193 175l-5-3M175 193l-3-5M125 193l3-5M107 175l5-3M107 125l5 3M125 107l3 5"/>
    <path pathLength="1" stroke-width="1.6" d="M150 150l-25-30M150 150l36-17"/>
    <path pathLength="1" stroke-width="0.7" d="M150 150l14 43"/>
    <path pathLength="1" stroke-width="0.9" d="M121 72l3-34h52l4 35M118 38h64M121 228l3 34h52l4-35M118 262h64"/>
    <path pathLength="1" stroke-width="1.2" d="M220 141h9v18h-9M229 143h7v14h-7"/>
    <path pathLength="1" stroke-width="0.8" d="M135 118l-3 16M149 112l-1 16M163 117l2 16"/>
    <path pathLength="1" stroke-width="0.5" d="M79 60v-14M221 60v-14M79 52h142"/>
    <path pathLength="1" stroke-width="0.5" d="M246 73h14M246 227h14M253 73v154"/>
    <path pathLength="1" stroke-width="0.5" d="M93 246l-20 18M207 246l20 18"/>
    <path pathLength="1" stroke-width="0.5" d="M225 115l22-22h26"/>
    <text x="150" y="47" font-size="7" fill="currentColor" stroke="none" text-anchor="middle">CASE 8 SIDES</text>
    <text x="262" y="153" font-size="7" fill="currentColor" stroke="none">H</text>
    <text x="249" y="90" font-size="7" fill="currentColor" stroke="none">CROWN</text>
    <text x="150" y="280" font-size="7" fill="currentColor" stroke="none" text-anchor="middle">SERIES 01 / SHEET 1</text>
  </svg>
</div>

<header class="s-hero">
  <nav class="s-hero__nav" aria-label="Primary">
    <div class="s-hero__links">
      <a class="s-hero__tab" href="#craft">Craft</a>
      <a class="s-hero__tab" href="#colourways">Colourways</a>
    </div>
    <a class="s-hero__mark" href="#top" aria-label="Oktav, back to the top">Oktav</a>
    <div class="s-hero__links s-hero__links--end">
      <a class="s-hero__tab" href="#register">Reserve</a>
      <a class="s-hero__tab" href="#faq">Questions</a>
    </div>
    <button class="s-hero__menu" type="button" aria-expanded="false" aria-controls="s-hero-panel">Menu</button>
    <div class="s-hero__panel" id="s-hero-panel" hidden>
      <a href="#craft">Craft</a>
      <a href="#colourways">Colourways</a>
      <a href="#register">Reserve</a>
      <a href="#faq">Questions</a>
    </div>
  </nav>

  <div class="s-hero__scrub" id="top" data-scrub data-portal="frame" data-feel="heavy">
    <div class="s-hero__stage" data-stage>
      <canvas class="s-hero__canvas" data-scene aria-hidden="true"></canvas>
      <svg class="s-hero__fallback" viewBox="0 0 240 420" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="The Oktav watch: an octagonal steel case with a screwed bezel on an integrated bracelet">
        <path stroke-width="1.6" d="M87 128l67 1 46 46-1 70-46 46-66-1-46-45 1-71z"/>
        <path stroke-width="1" d="M120 146c35 0 64 28 64 64s-29 65-65 64-63-29-63-65 29-63 64-63z"/>
        <path stroke-width="1" d="M92 128l4-28h48l5 28M96 100l3-30h42l4 30M99 70l3-30h36l3 30M92 292l4 28h48l5-28M96 320l3 30h42l4-30M99 350l3 30h36l3-30"/>
        <path stroke-width="2" d="M120 210l-22-30M120 210l40-16"/>
        <path stroke-width="0.9" d="M120 152v10M178 210h-10M120 268v-10M62 210h10M200 203h8v14h-8"/>
      </svg>
      <div class="s-hero__cut" aria-hidden="true"></div>

      <svg class="s-hero__lines" aria-hidden="true">
        <g><line/><circle r="3"/></g><g><line/><circle r="3"/></g><g><line/><circle r="3"/></g>
        <g><line/><circle r="3"/></g><g><line/><circle r="3"/></g><g><line/><circle r="3"/></g>
      </svg>
      <div class="s-hero__spots" aria-hidden="true">
        <span class="s-hero__spot"><b>[01]</b> <span>Sapphire crystal</span></span>
        <span class="s-hero__spot"><b>[02]</b> <span>Screwed bezel</span></span>
        <span class="s-hero__spot"><b>[03]</b> <span>Skeleton hands</span></span>
        <span class="s-hero__spot"><b>[04]</b> <span>Grid dial</span></span>
        <span class="s-hero__spot"><b>[05]</b> <span>Octagonal case</span></span>
        <span class="s-hero__spot"><b>[06]</b> <span>Automatic movement</span></span>
      </div>

      <div class="s-hero__chapter is-active" data-at="-1,0.17">
        <h1>Eight sides, one bar of <span data-accent>steel</span></h1>
        <p>Oktav is a small watch studio. Keep scrolling and we will take the first watch apart, one part at a time.</p>
      </div>
      <div class="s-hero__chapter" data-at="0.21,0.37">
        <h2>A grid you can <span data-accent>feel</span></h2>
        <p>Hundreds of raised squares, stamped then polished at the edges, so the blue moves from ink to cobalt as your wrist turns.</p>
      </div>
      <div class="s-hero__chapter s-hero__chapter--low" data-at="0.41,0.6">
        <h2>Six parts, <span data-accent>nothing</span> hidden</h2>
        <ol class="s-hero__legend">
          <li><b>01</b> Sapphire crystal</li>
          <li><b>02</b> Screwed bezel</li>
          <li><b>03</b> Skeleton hands</li>
          <li><b>04</b> Grid dial</li>
          <li><b>05</b> Octagonal case</li>
          <li><b>06</b> Automatic movement</li>
        </ol>
      </div>
      <div class="s-hero__chapter" data-at="0.63,0.79">
        <h2>The engine behind the <span data-accent>dial</span></h2>
        <p>A self-winding movement with polished bevels, ruby jewels and blued screws, decorated even where only the caseback sees it.</p>
      </div>
      <div class="s-hero__chapter" data-at="0.82,2">
        <h2>Closed again by one pair of <span data-accent>hands</span></h2>
        <a class="btn s-hero__link" href="#colourways"><span>See the colourways</span></a>
      </div>
    </div>
  </div>
</header>

<section class="s-features" id="craft" aria-labelledby="craft-title" data-slide>
  <div class="wrap s-features__head">
    <h2 id="craft-title" data-split>Finished twice: once by machine, once by <span data-accent>hand</span></h2>
    <p class="lede" data-reveal>A machine brushes every flat surface in straight, even lines. A watchmaker then polishes each edge by hand until it catches the light. Look closely and you can see both.</p>
  </div>
  <ol class="s-features__list">
    <li class="s-features__row" data-reveal>
      <figure class="s-features__media">
        <canvas data-screen="macro-case" data-colourway="" role="img" aria-label="Close-up of the case: brushed flat faces beside a mirror-polished bevel"></canvas>
      </figure>
      <div class="s-features__copy">
        <h3>The case</h3>
        <p>The flat faces are brushed in one direction; the bevel between them is polished until it reads as a line of light.</p>
        <dl class="s-features__marks">
          <div><dt>By machine</dt><dd>Brushed flat faces</dd></div>
          <div><dt>By hand</dt><dd>Polished bevels</dd></div>
        </dl>
      </div>
    </li>
    <li class="s-features__row" data-reveal>
      <figure class="s-features__media">
        <canvas data-screen="macro-dial" data-colourway="" role="img" aria-label="Close-up of the dial: a stamped grid of tiny squares and applied steel indices"></canvas>
      </figure>
      <div class="s-features__copy">
        <h3>The dial</h3>
        <p>A stamped grid of tiny squares turns from matte to bright as the wrist moves; each index is set one at a time.</p>
        <dl class="s-features__marks">
          <div><dt>By machine</dt><dd>Stamped grid</dd></div>
          <div><dt>By hand</dt><dd>Applied indices</dd></div>
        </dl>
      </div>
    </li>
    <li class="s-features__row" data-reveal>
      <figure class="s-features__media">
        <canvas data-screen="macro-bracelet" data-colourway="" role="img" aria-label="Close-up of the bracelet: brushed links with polished centre links"></canvas>
      </figure>
      <div class="s-features__copy">
        <h3>The bracelet</h3>
        <p>The octagon runs straight into the links, which taper towards a clasp that sits flat on the wrist.</p>
        <dl class="s-features__marks">
          <div><dt>By machine</dt><dd>Brushed outer links</dd></div>
          <div><dt>By hand</dt><dd>Polished centre links</dd></div>
        </dl>
      </div>
    </li>
  </ol>
</section>

<section class="s-showcase" id="colourways" aria-labelledby="colourways-title" data-reel>
  <div class="s-showcase__stage" data-reel-stage>
    <h2 id="colourways-title" class="s-showcase__title">Three ways to wear one <span data-accent>octagon</span></h2>
    <div class="s-showcase__rows">
      <div class="s-showcase__row" data-reel-row>
        <figure class="s-showcase__item">
          <canvas data-screen="three-quarter" data-colourway="" role="img" aria-label="Oktav Steel: cobalt grid dial, brushed case"></canvas>
        </figure>
        <figure class="s-showcase__item">
          <canvas data-screen="three-quarter" data-colourway="midnight" role="img" aria-label="Oktav Midnight: near-black navy dial, polished bezel"></canvas>
        </figure>
        <figure class="s-showcase__item">
          <canvas data-screen="three-quarter" data-colourway="glacier" role="img" aria-label="Oktav Glacier: pale lavender-grey dial, light steel case"></canvas>
        </figure>
      </div>
      <div class="s-showcase__row" data-reel-row>
        <figure class="s-showcase__item">
          <canvas data-screen="head" data-colourway="" data-variant="head" role="img" aria-label="Oktav Steel: cobalt grid dial, brushed case, watch head close-up"></canvas>
        </figure>
        <figure class="s-showcase__item">
          <canvas data-screen="head" data-colourway="midnight" data-variant="head" role="img" aria-label="Oktav Midnight: near-black navy dial, polished bezel, watch head close-up"></canvas>
        </figure>
        <figure class="s-showcase__item">
          <canvas data-screen="head" data-colourway="glacier" data-variant="head" role="img" aria-label="Oktav Glacier: pale lavender-grey dial, light steel case, watch head close-up"></canvas>
        </figure>
      </div>
    </div>
  </div>
</section>

<section class="s-how" id="process" aria-labelledby="process-title" data-slide>
  <div class="wrap">
    <h2 id="process-title" data-split>Small series, reserved in <span data-accent>order</span></h2>
    <ol class="s-how__steps">
      <li data-reveal><span>01</span><h3>Register interest</h3><p>Leave your email. There is no payment and no obligation at this stage.</p></li>
      <li data-reveal><span>02</span><h3>Hear when it is your turn</h3><p>We write in the order names arrive, as each series enters production.</p></li>
      <li data-reveal><span>03</span><h3>Choose and engrave</h3><p>Pick a colourway, size the bracelet and decide what goes on the caseback.</p></li>
      <li data-reveal><span>04</span><h3>Receive its record</h3><p>Your watch arrives with a build record naming the hands that finished each part.</p></li>
    </ol>
  </div>
</section>

<section class="s-faq" id="faq" aria-labelledby="faq-title" data-feel="quick">
  <div class="wrap s-faq__grid">
    <div class="s-faq__head">
      <h2 id="faq-title" data-split>Before you sign your <span data-accent>name</span></h2>
      <p class="lede" data-reveal>Still deciding? Write to the workshop and a watchmaker answers, not a script.</p>
      <a class="btn" href="#register"><span>Ask the workshop</span></a>
    </div>
    <div class="s-faq__list">
      <details data-accordion name="faq" data-reveal>
        <summary>Is Oktav taking orders yet?</summary>
        <div><p>Not yet. Registering interest holds your place in line; we write when your turn comes.</p></div>
      </details>
      <details data-accordion name="faq" data-reveal>
        <summary>What movement is inside?</summary>
        <div><p>A self-winding mechanical movement, decorated and regulated in our workshop. Its full specification is in the build record.</p></div>
      </details>
      <details data-accordion name="faq" data-reveal>
        <summary>Can I engrave the caseback?</summary>
        <div><p>Yes. Initials, a date or a short line, chosen when you confirm your reservation.</p></div>
      </details>
      <details data-accordion name="faq" data-reveal>
        <summary>Will the bracelet fit my wrist?</summary>
        <div><p>We size it before it ships from a measurement you send us, and include spare links.</p></div>
      </details>
      <details data-accordion name="faq" data-reveal>
        <summary>How is the watch serviced?</summary>
        <div><p>Send it back to us. The build record means whoever opens it knows exactly how it was put together.</p></div>
      </details>
    </div>
  </div>
</section>

<section class="s-cta" id="register" aria-labelledby="register-title" data-slide>
  <div class="wrap s-cta__inner">
    <h2 id="register-title" data-split>Put your name on the next one</h2>
    <form class="s-cta__form" data-reveal>
      <label for="register-email">Email address</label>
      <div>
        <input id="register-email" type="email" required placeholder="you@example.com" autocomplete="email">
        <button type="submit" class="btn btn--solid"><span>Register interest</span></button>
      </div>
      <p class="s-cta__done" role="status" hidden>Thank you. We will write when your turn comes.</p>
    </form>
  </div>
  <footer class="s-cta__footer">
    <div class="wrap s-cta__links">
      <a href="#craft">Craft</a>
      <a href="#faq">Questions</a>
      <a href="#top">Back to top</a>
    </div>
    <p class="s-cta__word" aria-hidden="true">Oktav</p>
    <p class="wrap s-cta__legal">Oktav, independent watchmaking. A demonstration page.</p>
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
  add("intro-title", "Oktav"); add("intro-note", "Loading"); var count = add("intro-count", "000");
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
<script>
(function () {
const form = document.querySelector(".s-cta__form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.querySelector("div").hidden = true;
  form.querySelector(".s-cta__done").hidden = false;
});
})();
</script>
<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/", "druve/scene-kit": "data:text/javascript,%2F%2F%20Druve%20scene%20kit%3A%20the%20parts%20of%20a%20photographed-looking%2C%20scroll-driven%203D%0A%2F%2F%20scene%20that%20never%20change%20between%20products%2C%20so%20section%20code%20only%20describes%0A%2F%2F%20the%20object.%20Plain%20three.js%3B%20works%20in%20any%20stack.%0Aimport%20*%20as%20THREE%20from%20%22three%22%3B%0Aimport%20%7B%20RoundedBoxGeometry%20%7D%20from%20%22three%2Faddons%2Fgeometries%2FRoundedBoxGeometry.js%22%3B%0Aimport%20%7B%20EffectComposer%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FEffectComposer.js%22%3B%0Aimport%20%7B%20RenderPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FRenderPass.js%22%3B%0Aimport%20%7B%20UnrealBloomPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FUnrealBloomPass.js%22%3B%0Aimport%20%7B%20ShaderPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FShaderPass.js%22%3B%0Aimport%20%7B%20OutputPass%20%7D%20from%20%22three%2Faddons%2Fpostprocessing%2FOutputPass.js%22%3B%0A%0Aexport%20%7B%20THREE%20%7D%3B%0A%0Aexport%20const%20ease%20%3D%20%7B%0A%20%20clamp%3A%20(x%2C%20a%20%3D%200%2C%20b%20%3D%201)%20%3D%3E%20Math.min(b%2C%20Math.max(a%2C%20x))%2C%0A%20%20mix%3A%20(a%2C%20b%2C%20t)%20%3D%3E%20a%20%2B%20(b%20-%20a)%20*%20t%2C%0A%20%20smooth%3A%20(a%2C%20b%2C%20x)%20%3D%3E%20%7B%20const%20t%20%3D%20Math.min(1%2C%20Math.max(0%2C%20(x%20-%20a)%20%2F%20(b%20-%20a)))%3B%20return%20t%20*%20t%20*%20(3%20-%202%20*%20t)%3B%20%7D%2C%0A%20%20out3%3A%20(t)%20%3D%3E%201%20-%20(1%20-%20t)%20**%203%2C%0A%7D%3B%0A%0A%2F%2F%20Renderer%2C%20camera%20and%20render-on-demand.%20null%20when%20motion%20is%20reduced%20or%0A%2F%2F%20WebGL%20is%20missing%2C%20so%20the%20caller%20keeps%20its%20static%20fallback.%0Aexport%20function%20stage(canvas%2C%20%7B%20fov%20%3D%2024%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(matchMedia(%22(prefers-reduced-motion%3A%20reduce)%22).matches)%20return%20null%3B%0A%20%20let%20renderer%3B%0A%20%20try%20%7B%20renderer%20%3D%20new%20THREE.WebGLRenderer(%7B%20canvas%2C%20antialias%3A%20true%2C%20alpha%3A%20true%20%7D)%3B%20%7D%20catch%20(err)%20%7B%20return%20null%3B%20%7D%0A%20%20renderer.setPixelRatio(Math.min(devicePixelRatio%2C%202))%3B%0A%20%20renderer.toneMapping%20%3D%20THREE.ACESFilmicToneMapping%3B%0A%20%20const%20st%20%3D%20%7B%20canvas%2C%20renderer%2C%20scene%3A%20new%20THREE.Scene()%2C%20camera%3A%20new%20THREE.PerspectiveCamera(fov%2C%201%2C%200.1%2C%20200)%2C%20width%3A%201%2C%20height%3A%201%2C%20wide%3A%20false%2C%20visible%3A%20true%2C%20draw()%20%7B%7D%2C%20after()%20%7B%7D%20%7D%3B%0A%20%20let%20queued%20%3D%20false%3B%0A%20%20st.frame%20%3D%20()%20%3D%3E%20%7B%20st.draw()%3B%20st.camera.updateMatrixWorld()%3B%20if%20(st.render)%20st.render()%3B%20else%20renderer.render(st.scene%2C%20st.camera)%3B%20st.after()%3B%20%7D%3B%0A%20%20st.request%20%3D%20()%20%3D%3E%20%7B%20if%20(queued%20%7C%7C%20!st.visible)%20return%3B%20queued%20%3D%20true%3B%20requestAnimationFrame(()%20%3D%3E%20%7B%20queued%20%3D%20false%3B%20st.frame()%3B%20%7D)%3B%20%7D%3B%0A%20%20const%20size%20%3D%20()%20%3D%3E%20%7B%0A%20%20%20%20st.width%20%3D%20canvas.clientWidth%20%7C%7C%201%3B%20st.height%20%3D%20canvas.clientHeight%20%7C%7C%201%3B%0A%20%20%20%20renderer.setSize(st.width%2C%20st.height%2C%20false)%3B%0A%20%20%20%20if%20(st.resize)%20st.resize(st.width%2C%20st.height)%3B%0A%20%20%20%20st.camera.aspect%20%3D%20st.width%20%2F%20st.height%3B%20st.camera.updateProjectionMatrix()%3B%0A%20%20%20%20st.wide%20%3D%20st.width%20%3E%3D%20768%3B%20st.request()%3B%0A%20%20%7D%3B%0A%20%20new%20ResizeObserver(size).observe(canvas)%3B%0A%20%20new%20IntersectionObserver((%5Be%5D)%20%3D%3E%20%7B%20st.visible%20%3D%20e.isIntersecting%3B%20st.request()%3B%20%7D).observe(canvas)%3B%0A%20%20size()%3B%0A%20%20return%20st%3B%0A%7D%0A%0A%2F%2F%20A%20dark%20room%20of%20emissive%20softboxes%20baked%20into%20the%20environment%2C%20plus%20a%20key%0A%2F%2F%20light.%20Includes%20a%20front%20card%20and%20a%20back%20wall%2C%20so%20faces%20turned%20toward%20or%0A%2F%2F%20away%20from%20the%20camera%20still%20catch%20light.%20relight()%20turns%20it%20between%20shots.%0Aconst%20SOFTBOXES%20%3D%20%5B%5B12%2C%202.4%2C%200%2C%209%2C%201%2C%203.4%5D%2C%20%5B2.4%2C%2010%2C%20-8%2C%201%2C%204%2C%205.5%5D%2C%20%5B0.7%2C%2010%2C%208%2C%200%2C%20-3%2C%208%5D%2C%20%5B7%2C%201%2C%202%2C%20-7%2C%205%2C%200.7%5D%2C%20%5B2.5%2C%202.5%2C%206%2C%205%2C%206%2C%201.8%5D%2C%20%5B9%2C%204%2C%200%2C%202%2C%2011%2C%201.1%5D%2C%20%5B14%2C%208%2C%200%2C%200%2C%20-10%2C%200.8%5D%2C%20%5B4%2C%2010%2C%20-9%2C%200%2C%20-5%2C%202.2%5D%5D%3B%0Aexport%20function%20studio(st%2C%20%7B%20boxes%20%3D%20SOFTBOXES%2C%20key%20%3D%201.3%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20room%20%3D%20new%20THREE.Scene()%3B%0A%20%20room.background%20%3D%20new%20THREE.Color(0x030405)%3B%0A%20%20for%20(const%20%5Bw%2C%20h%2C%20x%2C%20y%2C%20z%2C%20k%5D%20of%20boxes)%20%7B%0A%20%20%20%20const%20m%20%3D%20new%20THREE.Mesh(new%20THREE.PlaneGeometry(w%2C%20h)%2C%20new%20THREE.MeshBasicMaterial(%7B%20color%3A%20new%20THREE.Color(k%2C%20k%2C%20k%20*%201.05)%2C%20side%3A%20THREE.DoubleSide%2C%20toneMapped%3A%20false%20%7D))%3B%0A%20%20%20%20m.position.set(x%2C%20y%2C%20z)%3B%20m.lookAt(0%2C%200%2C%200)%3B%20room.add(m)%3B%0A%20%20%7D%0A%20%20const%20pm%20%3D%20new%20THREE.PMREMGenerator(st.renderer)%3B%0A%20%20st.scene.environment%20%3D%20pm.fromScene(room%2C%200.015).texture%3B%0A%20%20pm.dispose()%3B%0A%20%20const%20light%20%3D%20new%20THREE.DirectionalLight(0xffffff%2C%20key)%3B%0A%20%20st.scene.add(light)%3B%0A%20%20const%20relight%20%3D%20(angle%20%3D%200%2C%20exposure%20%3D%201)%20%3D%3E%20%7B%0A%20%20%20%20st.scene.environmentRotation.y%20%3D%20angle%3B%0A%20%20%20%20light.position.set(Math.sin(angle)%20*%206%2C%204%20%2B%20Math.cos(angle%20*%201.3)%20*%202%2C%20Math.cos(angle)%20*%206)%3B%0A%20%20%20%20st.renderer.toneMappingExposure%20%3D%20exposure%3B%0A%20%20%7D%3B%0A%20%20relight()%3B%0A%20%20return%20%7B%20light%2C%20relight%20%7D%3B%0A%7D%0A%0A%2F%2F%20Canvas%20textures%20for%20surface%20detail.%20Shared%20ones%20are%20made%20once.%0Afunction%20canvasTexture(n%2C%20paint%2C%20%7B%20srgb%20%3D%20false%2C%20repeat%20%3D%201%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20c%20%3D%20document.createElement(%22canvas%22)%3B%0A%20%20c.width%20%3D%20c.height%20%3D%20n%3B%0A%20%20paint(c.getContext(%222d%22)%2C%20n)%3B%0A%20%20const%20t%20%3D%20new%20THREE.CanvasTexture(c)%3B%0A%20%20if%20(srgb)%20t.colorSpace%20%3D%20THREE.SRGBColorSpace%3B%0A%20%20t.anisotropy%20%3D%208%3B%20t.wrapS%20%3D%20t.wrapT%20%3D%20THREE.RepeatWrapping%3B%20t.repeat.set(repeat%2C%20repeat)%3B%0A%20%20return%20t%3B%0A%7D%0Aconst%20once%20%3D%20(make)%20%3D%3E%20%7B%20let%20t%3B%20return%20()%20%3D%3E%20t%20%7C%7C%20(t%20%3D%20make())%3B%20%7D%3B%0Aconst%20rainbowStrip%20%3D%20once(()%20%3D%3E%20canvasTexture(1024%2C%20(g%2C%20n)%20%3D%3E%20%7B%20const%20l%20%3D%20g.createLinearGradient(0%2C%200%2C%20n%2C%200)%2C%20hues%20%3D%20%5B205%2C%20265%2C%20320%2C%2018%2C%2048%2C%20150%2C%20205%5D%3B%20hues.forEach((h%2C%20i)%20%3D%3E%20l.addColorStop(i%20%2F%20(hues.length%20-%201)%2C%20%22hsl(%22%20%2B%20h%20%2B%20%22%2C96%25%2C60%25)%22))%3B%20g.fillStyle%20%3D%20l%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20%7D%2C%20%7B%20srgb%3A%20true%20%7D))%3B%0Aexport%20const%20texture%20%3D%20%7B%0A%20%20brushed%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%238c8c8c%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20for%20(let%20i%20%3D%200%3B%20i%20%3C%203000%3B%20i%2B%2B)%20%7B%20const%20v%20%3D%20(95%20%2B%20Math.random()%20*%20100)%20%7C%200%3B%20g.fillStyle%20%3D%20%22rgba(%22%20%2B%20v%20%2B%20%22%2C%22%20%2B%20v%20%2B%20%22%2C%22%20%2B%20v%20%2B%20%22%2C0.4)%22%3B%20g.fillRect(Math.random()%20*%20n%2C%20Math.random()%20*%20n%2C%2040%20%2B%20Math.random()%20*%20260%2C%201)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%201.6%20%7D))%2C%0A%20%20perlage%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%23777%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%20%2B%2030%3B%20y%20%2B%3D%2026)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%20%2B%2030%3B%20x%20%2B%3D%2026)%20%7B%20const%20r%20%3D%20g.createRadialGradient(x%20-%205%2C%20y%20-%205%2C%200%2C%20x%2C%20y%2C%2019)%3B%20r.addColorStop(0%2C%20%22%23d0d0d0%22)%3B%20r.addColorStop(0.6%2C%20%22%236a6a6a%22)%3B%20r.addColorStop(1%2C%20%22%239a9a9a%22)%3B%20g.fillStyle%20%3D%20r%3B%20g.beginPath()%3B%20g.arc(x%2C%20y%2C%2019%2C%200%2C%207)%3B%20g.fill()%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%203%20%7D))%2C%0A%20%20stripes%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%2040)%20%7B%20const%20l%20%3D%20g.createLinearGradient(x%2C%200%2C%20x%20%2B%2040%2C%200)%3B%20l.addColorStop(0%2C%20%22%23555%22)%3B%20l.addColorStop(0.5%2C%20%22%23d5d5d5%22)%3B%20l.addColorStop(1%2C%20%22%23555%22)%3B%20g.fillStyle%20%3D%20l%3B%20g.fillRect(x%2C%200%2C%2040%2C%20n)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%202%20%7D))%2C%0A%20%20knurl%3A%20once(()%20%3D%3E%20canvasTexture(256%2C%20(g%2C%20n)%20%3D%3E%20%7B%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%208)%20%7B%20g.fillStyle%20%3D%20x%20%25%2016%20%3F%20%22%23444%22%20%3A%20%22%23ddd%22%3B%20g.fillRect(x%2C%200%2C%208%2C%20n)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%204%20%7D))%2C%0A%20%20%2F%2F%20A%20raised%20grid%3A%20returns%20%7B%20map%2C%20bump%20%7D%20for%20a%20dial%2C%20keycap%20or%20panel%20face.%0A%20%20grid(%7B%20cell%20%3D%2022%2C%20colors%20%3D%20%5B%22%234a72d8%22%2C%20%22%2324469f%22%2C%20%22%2308133a%22%5D%2C%20size%20%3D%201024%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20%20%20const%20map%20%3D%20canvasTexture(size%2C%20(g%2C%20n)%20%3D%3E%20%7B%0A%20%20%20%20%20%20const%20grd%20%3D%20g.createRadialGradient(n%20*%200.4%2C%20n%20*%200.36%2C%200%2C%20n%20%2F%202%2C%20n%20%2F%202%2C%20n%20*%200.64)%3B%0A%20%20%20%20%20%20colors.forEach((c%2C%20i)%20%3D%3E%20grd.addColorStop(i%20%2F%20(colors.length%20-%201)%2C%20c))%3B%0A%20%20%20%20%20%20g.fillStyle%20%3D%20grd%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%0A%20%20%20%20%20%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%3B%20y%20%2B%3D%20cell)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%20cell)%20%7B%0A%20%20%20%20%20%20%20%20g.fillStyle%20%3D%20%22rgba(255%2C255%2C255%2C0.16)%22%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%20cell%20-%207%2C%202)%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%202%2C%20cell%20-%207)%3B%0A%20%20%20%20%20%20%20%20g.fillStyle%20%3D%20%22rgba(0%2C0%2C25%2C0.42)%22%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%20cell%20-%205%2C%20cell%20-%205%2C%203)%3B%20g.fillRect(x%20%2B%20cell%20-%205%2C%20y%20%2B%203%2C%203%2C%20cell%20-%205)%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%2C%20%7B%20srgb%3A%20true%20%7D)%3B%0A%20%20%20%20const%20bump%20%3D%20canvasTexture(size%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%23000%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20g.fillStyle%20%3D%20%22%23fff%22%3B%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%3B%20y%20%2B%3D%20cell)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%20cell)%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%20cell%20-%207%2C%20cell%20-%207)%3B%20%7D)%3B%0A%20%20%20%20return%20%7B%20map%2C%20bump%20%7D%3B%0A%20%20%7D%2C%0A%20%20%2F%2F%20Underglow%3A%20one%20wide%2C%20seamless%20band%20of%20colour.%20span%20is%20the%20object's%20size%20in%0A%20%20%2F%2F%20scene%20units%2C%20so%20a%20single%20sweep%20of%20hues%20runs%20across%20it%20instead%20of%20repeating%0A%20%20%2F%2F%20as%20thin%20streaks.%20Scroll%20it%20with%20map.offset.x.%0A%20%20rainbow%3A%20(span%20%3D%201)%20%3D%3E%20%7B%20const%20t%20%3D%20rainbowStrip().clone()%3B%20t.repeat.set(1%20%2F%20span%2C%201%20%2F%20span)%3B%20t.needsUpdate%20%3D%20true%3B%20return%20t%3B%20%7D%2C%0A%20%20%2F%2F%20Printed%20or%20engraved%20detail%3A%20draw(ctx%2C%20size)%20paints%20text%2C%20ticks%20or%20logos.%0A%20%20print%3A%20(draw%2C%20%7B%20size%20%3D%201024%2C%20srgb%20%3D%20true%20%7D%20%3D%20%7B%7D)%20%3D%3E%20canvasTexture(size%2C%20draw%2C%20%7B%20srgb%20%7D)%2C%0A%7D%3B%0A%0A%2F%2F%20Finishes.%20Every%20material%20is%20created%20transparent%20so%20fade()%20works%20later%3A%0A%2F%2F%20switching%20transparency%20on%20after%20the%20first%20render%20keeps%20the%20opaque%20shader.%0Aconst%20std%20%3D%20(o)%20%3D%3E%20new%20THREE.MeshStandardMaterial(%7B%20transparent%3A%20true%2C%20...o%20%7D)%3B%0Aconst%20phys%20%3D%20(o)%20%3D%3E%20new%20THREE.MeshPhysicalMaterial(%7B%20transparent%3A%20true%2C%20...o%20%7D)%3B%0Aexport%20const%20finish%20%3D%20%7B%0A%20%20polished%3A%20(color%20%3D%200xcdd0d5)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.07%20%7D)%2C%0A%20%20brushed%3A%20(color%20%3D%200xc3c7cd)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.4%2C%20roughnessMap%3A%20texture.brushed()%2C%20bumpMap%3A%20texture.brushed()%2C%20bumpScale%3A%200.25%20%7D)%2C%0A%20%20machined%3A%20(color%20%3D%200xd3d6da)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.32%2C%20roughnessMap%3A%20texture.stripes()%2C%20bumpMap%3A%20texture.stripes()%2C%20bumpScale%3A%200.5%20%7D)%2C%0A%20%20perlage%3A%20(color%20%3D%200xc8ccd2)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.42%2C%20roughnessMap%3A%20texture.perlage()%2C%20bumpMap%3A%20texture.perlage()%2C%20bumpScale%3A%200.6%20%7D)%2C%0A%20%20knurled%3A%20(color%20%3D%200xcdd0d5)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.3%2C%20bumpMap%3A%20texture.knurl()%2C%20bumpScale%3A%202%20%7D)%2C%0A%20%20gilt%3A%20(color%20%3D%200xd9b46a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.22%20%7D)%2C%0A%20%20blued%3A%20(color%20%3D%200x1d2f7a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.2%20%7D)%2C%0A%20%20paint%3A%20(color%2C%20roughness%20%3D%200.45)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%20%7D)%2C%0A%20%20plastic%3A%20(color%2C%20roughness%20%3D%200.35)%20%3D%3E%20phys(%7B%20color%2C%20roughness%2C%20clearcoat%3A%200.6%20%7D)%2C%0A%20%20rubber%3A%20(color%20%3D%200x07080a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%3A%200.75%20%7D)%2C%0A%20%20lume%3A%20(color%20%3D%200xe9f2ec)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%3A%200.55%20%7D)%2C%0A%20%20jewel%3A%20(color%20%3D%200xa3122f)%20%3D%3E%20phys(%7B%20color%2C%20roughness%3A%200.04%2C%20clearcoat%3A%201%20%7D)%2C%0A%20%20%2F%2F%20Clear%20glass%20adds%20only%20reflections%3A%20a%20black%20body%20and%20additive%20blending%2C%20so%20it%20never%20lays%20a%20milky%20film%20over%20what%20is%20behind%20it.%0A%20%20glass%3A%20(opacity%20%3D%200.35)%20%3D%3E%20phys(%7B%20color%3A%200x000000%2C%20blending%3A%20THREE.AdditiveBlending%2C%20opacity%2C%20roughness%3A%200%2C%20metalness%3A%200%2C%20clearcoat%3A%201%2C%20clearcoatRoughness%3A%200%2C%20ior%3A%201.5%2C%20envMapIntensity%3A%201.4%2C%20depthWrite%3A%20false%20%7D)%2C%0A%20%20%2F%2F%20Emissive%2C%20unlit%20colour%3A%20LED%20strips%20and%20underglow.%20Pass%20a%20texture%20or%20a%20colour.%0A%20%20%2F%2F%20%7B%20halo%3A%20true%20%7D%20makes%20a%20soft%20additive%20spill%20to%20sit%20just%20outside%20the%20strip.%0A%20%20glow%3A%20(src%2C%20%7B%20halo%20%3D%20false%20%7D%20%3D%20%7B%7D)%20%3D%3E%20%7B%20const%20m%20%3D%20new%20THREE.MeshBasicMaterial(%7B%20transparent%3A%20true%2C%20toneMapped%3A%20false%2C%20...(src%20%26%26%20src.isTexture%20%3F%20%7B%20map%3A%20src%20%7D%20%3A%20%7B%20color%3A%20src%20%3F%3F%200xffffff%20%7D)%2C%20...(halo%20%3F%20%7B%20opacity%3A%200.32%2C%20blending%3A%20THREE.AdditiveBlending%2C%20depthWrite%3A%20false%20%7D%20%3A%20%7B%7D)%20%7D)%3B%20m.userData.glow%20%3D%20true%3B%20return%20m%3B%20%7D%2C%0A%20%20surface%3A%20(maps%2C%20o%20%3D%20%7B%7D)%20%3D%3E%20std(%7B%20metalness%3A%200.45%2C%20roughness%3A%200.34%2C%20map%3A%20maps.map%2C%20bumpMap%3A%20maps.bump%2C%20bumpScale%3A%201.5%2C%20...o%20%7D)%2C%0A%7D%3B%0A%0A%2F%2F%20Fades%20materials%20toward%20invisible%20(amount%200%20to%201)%20from%20their%20own%20opacity.%0Aexport%20function%20fade(materials%2C%20amount)%20%7B%0A%20%20for%20(const%20m%20of%20materials)%20%7B%0A%20%20%20%20if%20(m.userData.base%20%3D%3D%3D%20undefined)%20m.userData.base%20%3D%20m.opacity%3B%0A%20%20%20%20m.opacity%20%3D%20m.userData.base%20*%20(1%20-%20amount)%3B%0A%20%20%20%20m.depthWrite%20%3D%20m.userData.base%20%3E%3D%201%20%26%26%20amount%20%3C%200.5%3B%0A%20%20%7D%0A%7D%0A%0A%2F%2F%20Geometry%20with%20real%20edges%3A%20every%20extrusion%20gets%20a%20flat%20polished%20chamfer.%0Aexport%20const%20shape%20%3D%20%7B%0A%20%20polygon(sides%2C%20r%2C%20rot%20%3D%20Math.PI%20%2F%20sides)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%3B%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20sides%3B%20i%2B%2B)%20%7B%20const%20a%20%3D%20rot%20%2B%20(i%20*%20Math.PI%20*%202)%20%2F%20sides%3B%20s%5Bi%20%3F%20%22lineTo%22%20%3A%20%22moveTo%22%5D(Math.cos(a)%20*%20r%2C%20Math.sin(a)%20*%20r)%3B%20%7D%20return%20s%3B%20%7D%2C%0A%20%20points(list)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%3B%20list.forEach((%5Bx%2C%20y%5D%2C%20i)%20%3D%3E%20s%5Bi%20%3F%20%22lineTo%22%20%3A%20%22moveTo%22%5D(x%2C%20y))%3B%20return%20s%3B%20%7D%2C%0A%20%20rounded(w%2C%20h%2C%20r)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%2C%20x%20%3D%20w%20%2F%202%2C%20y%20%3D%20h%20%2F%202%3B%20s.moveTo(-x%20%2B%20r%2C%20-y)%3B%20s.lineTo(x%20-%20r%2C%20-y)%3B%20s.absarc(x%20-%20r%2C%20-y%20%2B%20r%2C%20r%2C%20-Math.PI%20%2F%202%2C%200)%3B%20s.lineTo(x%2C%20y%20-%20r)%3B%20s.absarc(x%20-%20r%2C%20y%20-%20r%2C%20r%2C%200%2C%20Math.PI%20%2F%202)%3B%20s.lineTo(-x%20%2B%20r%2C%20y)%3B%20s.absarc(-x%20%2B%20r%2C%20y%20-%20r%2C%20r%2C%20Math.PI%20%2F%202%2C%20Math.PI)%3B%20s.lineTo(-x%2C%20-y%20%2B%20r)%3B%20s.absarc(-x%20%2B%20r%2C%20-y%20%2B%20r%2C%20r%2C%20Math.PI%2C%20Math.PI%20*%201.5)%3B%20return%20s%3B%20%7D%2C%0A%20%20%2F%2F%20A%20rounded-rectangle%20opening%2C%20for%20trays%2C%20frames%20and%20bezels.%0A%20%20cut(s%2C%20w%2C%20h%2C%20r%20%3D%200.2)%20%7B%20s.holes.push(this.rounded(w%2C%20h%2C%20r))%3B%20return%20s%3B%20%7D%2C%0A%20%20%2F%2F%20Rounded%20rectangular%20openings%20at%20%5Bx%2C%20y%2C%20w%2C%20h%5D%3A%20switch%20plates%2C%20grilles%2C%20vents.%0A%20%20slots(s%2C%20list%2C%20r%20%3D%200.04)%20%7B%20for%20(const%20%5Bx%2C%20y%2C%20w%2C%20h%5D%20of%20list)%20%7B%20const%20p%20%3D%20new%20THREE.Path()%2C%20a%20%3D%20w%20%2F%202%2C%20b%20%3D%20h%20%2F%202%2C%20q%20%3D%20Math.min(r%2C%20a%2C%20b)%3B%20p.moveTo(x%20-%20a%20%2B%20q%2C%20y%20-%20b)%3B%20p.lineTo(x%20%2B%20a%20-%20q%2C%20y%20-%20b)%3B%20p.absarc(x%20%2B%20a%20-%20q%2C%20y%20-%20b%20%2B%20q%2C%20q%2C%20-Math.PI%20%2F%202%2C%200)%3B%20p.lineTo(x%20%2B%20a%2C%20y%20%2B%20b%20-%20q)%3B%20p.absarc(x%20%2B%20a%20-%20q%2C%20y%20%2B%20b%20-%20q%2C%20q%2C%200%2C%20Math.PI%20%2F%202)%3B%20p.lineTo(x%20-%20a%20%2B%20q%2C%20y%20%2B%20b)%3B%20p.absarc(x%20-%20a%20%2B%20q%2C%20y%20%2B%20b%20-%20q%2C%20q%2C%20Math.PI%20%2F%202%2C%20Math.PI)%3B%20p.lineTo(x%20-%20a%2C%20y%20-%20b%20%2B%20q)%3B%20p.absarc(x%20-%20a%20%2B%20q%2C%20y%20-%20b%20%2B%20q%2C%20q%2C%20Math.PI%2C%20Math.PI%20*%201.5)%3B%20s.holes.push(p)%3B%20%7D%20return%20s%3B%20%7D%2C%0A%20%20hole(s%2C%20r%2C%20x%20%3D%200%2C%20y%20%3D%200)%20%7B%20const%20h%20%3D%20new%20THREE.Path()%3B%20h.absarc(x%2C%20y%2C%20r%2C%200%2C%20Math.PI%20*%202%2C%20true)%3B%20s.holes.push(h)%3B%20return%20s%3B%20%7D%2C%0A%20%20%2F%2F%20Bevels%20of%200.05%20and%20up%20are%20rounded%20fillets%20that%20catch%20a%20highlight%3B%20smaller%20ones%20are%20crisp%20chamfers.%0A%20%20extrude%3A%20(s%2C%20depth%2C%20bevel%20%3D%200.03)%20%3D%3E%20new%20THREE.ExtrudeGeometry(s%2C%20%7B%20depth%2C%20bevelEnabled%3A%20bevel%20%3E%200%2C%20bevelThickness%3A%20bevel%2C%20bevelSize%3A%20bevel%2C%20bevelSegments%3A%20bevel%20%3E%3D%200.05%20%3F%206%20%3A%202%2C%20curveSegments%3A%2096%20%7D).translate(0%2C%200%2C%20-depth%20%2F%202)%2C%0A%20%20%2F%2F%20A%20sculpted%20keycap%20or%20button%3A%20a%20rounded%20block%20whose%20top%20is%20narrower%20than%20its%0A%20%20%2F%2F%20base.%20w%20by%20d%20footprint%2C%20h%20tall%2C%20origin%20at%20the%20centre%2C%20top%20toward%20%2Bz.%0A%20%20%2F%2F%20The%20top%20is%20dished%20like%20a%20real%20keycap%20(dish%20is%20its%20depth).%0A%20%20cap(w%2C%20d%2C%20h%2C%20%7B%20taper%20%3D%200.84%2C%20radius%20%3D%200.1%2C%20dish%20%3D%200.025%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20%20%20const%20g%20%3D%20new%20RoundedBoxGeometry(w%2C%20d%2C%20h%2C%205%2C%20Math.min(radius%2C%20w%20%2F%202%2C%20d%20%2F%202%2C%20h%20%2F%202))%2C%20p%20%3D%20g.attributes.position%2C%20n%20%3D%20g.attributes.normal%2C%20half%20%3D%20(w%20*%20taper)%20%2F%202%3B%0A%20%20%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20p.count%3B%20i%2B%2B)%20%7B%0A%20%20%20%20%20%20const%20t%20%3D%20(p.getZ(i)%20%2B%20h%20%2F%202)%20%2F%20h%2C%20x%20%3D%20p.getX(i)%20*%20(1%20-%20(1%20-%20taper)%20*%20t)%3B%0A%20%20%20%20%20%20p.setX(i%2C%20x)%3B%20p.setY(i%2C%20p.getY(i)%20*%20(1%20-%20(1%20-%20taper)%20*%200.6%20*%20t))%3B%0A%20%20%20%20%20%20if%20(t%20%3E%200.97%20%26%26%20Math.abs(x)%20%3C%20half)%20%7B%0A%20%20%20%20%20%20%20%20p.setZ(i%2C%20p.getZ(i)%20-%20dish%20*%20(1%20-%20(x%20%2F%20half)%20**%202))%3B%0A%20%20%20%20%20%20%20%20if%20(n.getZ(i)%20%3E%200.99)%20%7B%20const%20sx%20%3D%20(2%20*%20dish%20*%20x)%20%2F%20(half%20*%20half)%2C%20l%20%3D%20Math.hypot(sx%2C%201)%3B%20n.setXYZ(i%2C%20sx%20%2F%20l%2C%200%2C%201%20%2F%20l)%3B%20%7D%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%20%20%20%20return%20g%3B%0A%20%20%7D%2C%0A%20%20disc%3A%20(r%2C%20h%2C%20seg%20%3D%2096)%20%3D%3E%20new%20THREE.CylinderGeometry(r%2C%20r%2C%20h%2C%20seg).rotateX(Math.PI%20%2F%202)%2C%0A%20%20box%3A%20(w%2C%20h%2C%20d%2C%20r%20%3D%200.02)%20%3D%3E%20new%20RoundedBoxGeometry(w%2C%20h%2C%20d%2C%202%2C%20Math.min(r%2C%20w%20%2F%202%2C%20h%20%2F%202%2C%20d%20%2F%202))%2C%0A%20%20lathe%3A%20(profile%2C%20seg%20%3D%2096)%20%3D%3E%20new%20THREE.LatheGeometry(profile.map((%5Br%2C%20y%5D)%20%3D%3E%20new%20THREE.Vector2(r%2C%20y))%2C%20seg).rotateX(Math.PI%20%2F%202)%2C%0A%7D%3B%0A%0A%2F%2F%20Extruded%20shapes%20take%20%5BfaceMaterial%2C%20sideMaterial%5D%3A%20a%20brushed%20face%20with%20a%0A%2F%2F%20polished%20chamfer%20is%20finish.brushed()%20and%20finish.polished().%0Aexport%20function%20mesh(geo%2C%20mat%2C%20x%20%3D%200%2C%20y%20%3D%200%2C%20z%20%3D%200)%20%7B%20const%20m%20%3D%20new%20THREE.Mesh(geo%2C%20mat)%3B%20m.position.set(x%2C%20y%2C%20z)%3B%20return%20m%3B%20%7D%0Aexport%20function%20group(...kids)%20%7B%20const%20g%20%3D%20new%20THREE.Group()%3B%20kids.forEach((k)%20%3D%3E%20g.add(k))%3B%20return%20g%3B%20%7D%0A%2F%2F%20One%20draw%20call%20for%20n%20copies%3B%20place(obj%2C%20i)%20sets%20each%20copy's%20transform.%0Aexport%20function%20many(geo%2C%20mat%2C%20n%2C%20place)%20%7B%0A%20%20const%20im%20%3D%20new%20THREE.InstancedMesh(geo%2C%20mat%2C%20n)%2C%20t%20%3D%20new%20THREE.Object3D()%3B%0A%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20n%3B%20i%2B%2B)%20%7B%20t.position.set(0%2C%200%2C%200)%3B%20t.rotation.set(0%2C%200%2C%200)%3B%20t.scale.set(1%2C%201%2C%201)%3B%20place(t%2C%20i)%3B%20t.updateMatrix()%3B%20im.setMatrixAt(i%2C%20t.matrix)%3B%20%7D%0A%20%20return%20im%3B%0A%7D%0A%2F%2F%20Placement%20for%20many()%3A%20n%20copies%20on%20a%20circle%20of%20radius%20r%20at%20depth%20z.%0Aexport%20const%20around%20%3D%20(n%2C%20r%2C%20z%20%3D%200%2C%20offset%20%3D%200)%20%3D%3E%20(t%2C%20i)%20%3D%3E%20%7B%20const%20a%20%3D%20offset%20%2B%20(i%20*%20Math.PI%20*%202)%20%2F%20n%3B%20t.position.set(Math.cos(a)%20*%20r%2C%20Math.sin(a)%20*%20r%2C%20z)%3B%20t.rotation.z%20%3D%20a%3B%20%7D%3B%0A%0A%2F%2F%20Bursts%20parts%20apart%20in%20sequence.%20parts%3A%20%5B%7B%20obj%2C%20to%3A%20%5Bx%2C%20y%2C%20z%5D%2C%20spin%3A%20%5Bx%2C%20y%2C%20z%5D%20%7D%5D%2C%0A%2F%2F%20outermost%20first.%20Returns%20explode(t)%20for%20t%20from%200%20(assembled)%20to%201%20(apart).%0Aexport%20function%20exploder(parts%2C%20%7B%20stagger%20%3D%200.08%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20gap%20%3D%20parts.length%20%3E%201%20%3F%20Math.min(stagger%2C%200.6%20%2F%20(parts.length%20-%201))%20%3A%200%3B%0A%20%20const%20span%20%3D%201%20-%20gap%20*%20(parts.length%20-%201)%3B%0A%20%20for%20(const%20p%20of%20parts)%20%7B%20p.home%20%3D%20p.obj.position.clone()%3B%20p.turn%20%3D%20p.obj.rotation.clone()%3B%20p.spin%20%3D%20p.spin%20%7C%7C%20%5B0%2C%200%2C%200%5D%3B%20%7D%0A%20%20return%20(t)%20%3D%3E%20parts.forEach((p%2C%20i)%20%3D%3E%20%7B%0A%20%20%20%20const%20k%20%3D%20ease.smooth(i%20*%20gap%2C%20i%20*%20gap%20%2B%20span%2C%20t)%3B%0A%20%20%20%20p.obj.position.set(p.home.x%20%2B%20p.to%5B0%5D%20*%20k%2C%20p.home.y%20%2B%20p.to%5B1%5D%20*%20k%2C%20p.home.z%20%2B%20p.to%5B2%5D%20*%20k)%3B%0A%20%20%20%20p.obj.rotation.set(p.turn.x%20%2B%20p.spin%5B0%5D%20*%20k%2C%20p.turn.y%20%2B%20p.spin%5B1%5D%20*%20k%2C%20p.turn.z%20%2B%20p.spin%5B2%5D%20*%20k)%3B%0A%20%20%7D)%3B%0A%7D%0A%0A%2F%2F%20Where%20each%20label%20and%20leader%20line%20goes.%20boxes%3A%20each%20part's%20screen%20box%20in%20px.%0A%2F%2F%20Labels%20sit%20in%20two%20columns%20OUTSIDE%20the%20whole%20object's%20silhouette%2C%20and%20each%0A%2F%2F%20leader%20line%20starts%20on%20its%20part's%20own%20outer%20edge%2C%20so%20a%20label%20or%20a%20line%20never%0A%2F%2F%20covers%20the%20product.%20Parts%20left%20of%20centre%20go%20left%2C%20right%20of%20centre%20go%20right%2C%0A%2F%2F%20and%20stacked%20parts%20alternate.%20Pure%20maths%2C%20no%20DOM.%0Aexport%20function%20placeCallouts(boxes%2C%20width%2C%20height%2C%20%7B%20gap%20%3D%200.04%2C%20margin%20%3D%2024%2C%20spacing%20%3D%2048%2C%20room%20%3D%20190%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20x0%20%3D%20Math.min(...boxes.map((b)%20%3D%3E%20b.minX))%2C%20x1%20%3D%20Math.max(...boxes.map((b)%20%3D%3E%20b.maxX))%2C%20mid%20%3D%20(x0%20%2B%20x1)%20%2F%202%3B%0A%20%20%2F%2F%20A%20side%20with%20less%20than%20190px%20before%20the%20screen%20edge%20cannot%20hold%20a%20label%3A%20use%20the%20other%20side.%0A%20%20const%20roomL%20%3D%20x0%20-%20width%20*%20gap%2C%20roomR%20%3D%20width%20-%20(x1%20%2B%20width%20*%20gap)%2C%20only%20%3D%20roomL%20%3C%20room%20%26%26%20roomR%20%3E%3D%20room%20%3F%20%22right%22%20%3A%20roomR%20%3C%20room%20%26%26%20roomL%20%3E%3D%20room%20%3F%20%22left%22%20%3A%20null%3B%0A%20%20const%20spots%20%3D%20boxes.map((b%2C%20i)%20%3D%3E%20%7B%0A%20%20%20%20const%20cx%20%3D%20(b.minX%20%2B%20b.maxX)%20%2F%202%2C%20stacked%20%3D%20Math.abs(cx%20-%20mid)%20%3C%20(x1%20-%20x0)%20*%200.08%3B%0A%20%20%20%20const%20side%20%3D%20only%20%3F%3F%20(stacked%20%3F%20(i%20%25%202%20%3F%20%22right%22%20%3A%20%22left%22)%20%3A%20cx%20%3C%20mid%20%3F%20%22left%22%20%3A%20%22right%22)%3B%0A%20%20%20%20return%20%7B%20i%2C%20side%2C%20ax%3A%20side%20%3D%3D%3D%20%22left%22%20%3F%20b.minX%20%3A%20b.maxX%2C%20ay%3A%20(b.minY%20%2B%20b.maxY)%20%2F%202%20%7D%3B%0A%20%20%7D)%3B%0A%20%20const%20colL%20%3D%20Math.max(margin%2C%20x0%20-%20width%20*%20gap)%2C%20colR%20%3D%20Math.min(width%20-%20margin%2C%20x1%20%2B%20width%20*%20gap)%3B%0A%20%20for%20(const%20side%20of%20%5B%22left%22%2C%20%22right%22%5D)%20%7B%0A%20%20%20%20const%20col%20%3D%20spots.filter((o)%20%3D%3E%20o.side%20%3D%3D%3D%20side).sort((p%2C%20q)%20%3D%3E%20p.ay%20-%20q.ay)%3B%0A%20%20%20%20let%20prev%20%3D%20margin%20-%20spacing%3B%0A%20%20%20%20for%20(const%20o%20of%20col)%20%7B%20o.lx%20%3D%20side%20%3D%3D%3D%20%22left%22%20%3F%20colL%20%3A%20colR%3B%20o.ly%20%3D%20Math.max(o.ay%2C%20prev%20%2B%20spacing)%3B%20prev%20%3D%20o.ly%3B%20%7D%0A%20%20%20%20const%20over%20%3D%20prev%20-%20(height%20-%20margin)%3B%0A%20%20%20%20if%20(over%20%3E%200)%20for%20(const%20o%20of%20col)%20o.ly%20-%3D%20over%3B%0A%20%20%7D%0A%20%20return%20spots%3B%0A%7D%0A%0A%2F%2F%20Numbered%20labels%20tied%20to%20parts%20by%20leader%20lines%2C%20always%20outside%20the%20product.%0A%2F%2F%20parts%3A%20the%20Object3Ds%20to%20label%3B%20labels%3A%20elements%3B%20lines%3A%20SVG%20%3Cg%3E%20elements%0A%2F%2F%20holding%20a%20%3Cline%3E%20and%20a%20%3Ccircle%3E.%20Returns%20update()%2C%20called%20from%20st.after.%0Aexport%20function%20callouts(st%2C%20parts%2C%20labels%2C%20lines%20%3D%20%5B%5D%2C%20opts%20%3D%20%7B%7D)%20%7B%0A%20%20const%20box%20%3D%20new%20THREE.Box3()%2C%20v%20%3D%20new%20THREE.Vector3()%3B%0A%20%20const%20screen%20%3D%20(obj)%20%3D%3E%20%7B%0A%20%20%20%20box.setFromObject(obj)%3B%0A%20%20%20%20const%20r%20%3D%20%7B%20minX%3A%201e9%2C%20minY%3A%201e9%2C%20maxX%3A%20-1e9%2C%20maxY%3A%20-1e9%20%7D%3B%0A%20%20%20%20for%20(let%20k%20%3D%200%3B%20k%20%3C%208%3B%20k%2B%2B)%20%7B%0A%20%20%20%20%20%20v.set(k%20%26%201%20%3F%20box.max.x%20%3A%20box.min.x%2C%20k%20%26%202%20%3F%20box.max.y%20%3A%20box.min.y%2C%20k%20%26%204%20%3F%20box.max.z%20%3A%20box.min.z).project(st.camera)%3B%0A%20%20%20%20%20%20const%20x%20%3D%20((v.x%20%2B%201)%20%2F%202)%20*%20st.width%2C%20y%20%3D%20((1%20-%20v.y)%20%2F%202)%20*%20st.height%3B%0A%20%20%20%20%20%20r.minX%20%3D%20Math.min(r.minX%2C%20x)%3B%20r.maxX%20%3D%20Math.max(r.maxX%2C%20x)%3B%20r.minY%20%3D%20Math.min(r.minY%2C%20y)%3B%20r.maxY%20%3D%20Math.max(r.maxY%2C%20y)%3B%0A%20%20%20%20%7D%0A%20%20%20%20return%20r%3B%0A%20%20%7D%3B%0A%20%20return%20()%20%3D%3E%20%7B%0A%20%20%20%20for%20(const%20o%20of%20placeCallouts(parts.map(screen)%2C%20st.width%2C%20st.height%2C%20opts))%20%7B%0A%20%20%20%20%20%20const%20el%20%3D%20labels%5Bo.i%5D%3B%0A%20%20%20%20%20%20el.dataset.side%20%3D%20o.side%3B%0A%20%20%20%20%20%20el.style.translate%20%3D%20o.side%20%3D%3D%3D%20%22left%22%20%3F%20%22-100%25%200%22%20%3A%20%220%200%22%3B%0A%20%20%20%20%20%20el.style.transform%20%3D%20%22translate(%22%20%2B%20o.lx.toFixed(1)%20%2B%20%22px%2C%20%22%20%2B%20o.ly.toFixed(1)%20%2B%20%22px)%22%3B%0A%20%20%20%20%20%20const%20g%20%3D%20lines%5Bo.i%5D%3B%0A%20%20%20%20%20%20if%20(!g)%20continue%3B%0A%20%20%20%20%20%20const%20%5Bline%2C%20dot%5D%20%3D%20g.children%3B%0A%20%20%20%20%20%20line.setAttribute(%22x1%22%2C%20o.ax)%3B%20line.setAttribute(%22y1%22%2C%20o.ay)%3B%20line.setAttribute(%22x2%22%2C%20o.lx)%3B%20line.setAttribute(%22y2%22%2C%20o.ly)%3B%0A%20%20%20%20%20%20dot.setAttribute(%22cx%22%2C%20o.ax)%3B%20dot.setAttribute(%22cy%22%2C%20o.ay)%3B%0A%20%20%20%20%7D%0A%20%20%7D%3B%0A%7D%0A%0A%2F%2F%20A%20grid%20of%20labels%20on%20one%20canvas%20(keycap%20legends%2C%20tile%20captions%2C%20badges).%0A%2F%2F%20labels%3A%20strings%2C%20or%20%5Bprimary%2C%20secondary%5D.%20color%3A%20ink.%20Returns%20the%20atlas.%0Aexport%20function%20atlas(labels%2C%20%7B%20cols%20%3D%208%2C%20cell%20%3D%20128%2C%20color%20%3D%20%22%23e9e4d6%22%2C%20font%20%3D%20%22700%2060px%20Manrope%2C%20sans-serif%22%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20rows%20%3D%20Math.ceil(labels.length%20%2F%20cols)%2C%20c%20%3D%20document.createElement(%22canvas%22)%3B%0A%20%20c.width%20%3D%20cols%20*%20cell%3B%20c.height%20%3D%20rows%20*%20cell%3B%0A%20%20const%20g%20%3D%20c.getContext(%222d%22)%3B%0A%20%20g.fillStyle%20%3D%20color%3B%20g.textAlign%20%3D%20%22center%22%3B%20g.textBaseline%20%3D%20%22middle%22%3B%0A%20%20const%20px%20%3D%20(n)%20%3D%3E%20font.replace(%2F%5Cd%2Bpx%2F%2C%20n%20%2B%20%22px%22)%3B%0A%20%20labels.forEach((l%2C%20i)%20%3D%3E%20%7B%0A%20%20%20%20const%20%5Ba%2C%20b%5D%20%3D%20Array.isArray(l)%20%3F%20l%20%3A%20%5Bl%5D%2C%20x%20%3D%20(i%20%25%20cols)%20*%20cell%20%2B%20cell%20%2F%202%2C%20y%20%3D%20Math.floor(i%20%2F%20cols)%20*%20cell%20%2B%20cell%20%2F%202%3B%0A%20%20%20%20g.font%20%3D%20px(b%20%3F%2052%20%3A%20a.length%20%3E%205%20%3F%2028%20%3A%20a.length%20%3E%203%20%3F%2034%20%3A%20a.length%20%3E%201%20%3F%2044%20%3A%2064)%3B%0A%20%20%20%20g.fillText(a%2C%20x%2C%20y%20-%20(b%20%3F%2016%20%3A%200))%3B%0A%20%20%20%20if%20(b)%20%7B%20g.font%20%3D%20px(26)%3B%20g.fillText(b%2C%20x%2C%20y%20%2B%2034)%3B%20%7D%0A%20%20%7D)%3B%0A%20%20const%20t%20%3D%20new%20THREE.CanvasTexture(c)%3B%0A%20%20t.colorSpace%20%3D%20THREE.SRGBColorSpace%3B%20t.anisotropy%20%3D%208%3B%0A%20%20return%20%7B%20texture%3A%20t%2C%20cols%2C%20rows%2C%20uv%3A%20(i)%20%3D%3E%20%5B(i%20%25%20cols)%20%2F%20cols%2C%201%20-%20(Math.floor(i%20%2F%20cols)%20%2B%201)%20%2F%20rows%5D%20%7D%3B%0A%7D%0A%0A%2F%2F%20One%20instanced%20plane%20per%20label%2C%20each%20showing%20its%20own%20atlas%20cell%2C%20for%20printed%0A%2F%2F%20legends%20on%20instanced%20parts.%20items%3A%20atlas%20indices%2C%20one%20per%20instance%3B%0A%2F%2F%20place(obj%2C%20i)%20positions%20each%20decal%20just%20above%20its%20part.%0Aexport%20function%20decals(at%2C%20items%2C%20place%2C%20%7B%20size%20%3D%200.78%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20geo%20%3D%20new%20THREE.PlaneGeometry(size%2C%20size)%2C%20uv%20%3D%20new%20Float32Array(items.length%20*%202)%3B%0A%20%20items.forEach((k%2C%20i)%20%3D%3E%20%7B%20const%20%5Bu%2C%20v%5D%20%3D%20at.uv(k)%3B%20uv%5Bi%20*%202%5D%20%3D%20u%3B%20uv%5Bi%20*%202%20%2B%201%5D%20%3D%20v%3B%20%7D)%3B%0A%20%20geo.setAttribute(%22instUV%22%2C%20new%20THREE.InstancedBufferAttribute(uv%2C%202))%3B%0A%20%20const%20mat%20%3D%20new%20THREE.MeshStandardMaterial(%7B%20map%3A%20at.texture%2C%20transparent%3A%20true%2C%20depthWrite%3A%20false%2C%20roughness%3A%200.55%2C%20metalness%3A%200%2C%20polygonOffset%3A%20true%2C%20polygonOffsetFactor%3A%20-2%20%7D)%3B%0A%20%20mat.onBeforeCompile%20%3D%20(sh)%20%3D%3E%20%7B%0A%20%20%20%20sh.vertexShader%20%3D%20sh.vertexShader.replace(%22%23include%20%3Ccommon%3E%22%2C%20%22%23include%20%3Ccommon%3E%5Cnattribute%20vec2%20instUV%3B%22)%0A%20%20%20%20%20%20.replace(%22%23include%20%3Cuv_vertex%3E%22%2C%20%22%23include%20%3Cuv_vertex%3E%5Cn%23ifdef%20USE_MAP%5CnvMapUv%20%3D%20(%20mapTransform%20*%20vec3(%20uv%20*%20vec2(%20%22%20%2B%20(1%20%2F%20at.cols).toFixed(6)%20%2B%20%22%2C%20%22%20%2B%20(1%20%2F%20at.rows).toFixed(6)%20%2B%20%22%20)%20%2B%20instUV%2C%201.0%20)%20).xy%3B%5Cn%23endif%22)%3B%0A%20%20%7D%3B%0A%20%20mat.customProgramCacheKey%20%3D%20()%20%3D%3E%20%22decal%22%20%2B%20at.cols%20%2B%20%22x%22%20%2B%20at.rows%3B%0A%20%20return%20many(geo%2C%20mat%2C%20items.length%2C%20place)%3B%0A%7D%0A%0A%2F%2F%20Rigid%20spheres%20in%20a%20box%3A%20gravity%2C%20bounce%2C%20collisions%20between%20bodies%20and%20a%0A%2F%2F%20push%20away%20from%20the%20pointer%2C%20with%20tumbling%20spin.%20bodies%3A%20%5B%7B%20obj%2C%20r%20%7D%5D.%20No%0A%2F%2F%20THREE%20needed.%20step(dt%2C%20pointer)%20returns%20the%20average%20kinetic%20energy%2C%20so%20the%0A%2F%2F%20caller%20can%20stop%20rendering%20once%20everything%20has%20settled.%0Aexport%20function%20physics(bodies%2C%20%7B%20bounds%20%3D%20%5B4%2C%203%2C%203%5D%2C%20gravity%20%3D%200%2C%20bounce%20%3D%200.6%2C%20damp%20%3D%200.4%2C%20push%20%3D%2022%2C%20spin%20%3D%201%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20AX%20%3D%20%5B%22x%22%2C%20%22y%22%2C%20%22z%22%5D%3B%0A%20%20for%20(const%20b%20of%20bodies)%20%7B%20b.v%20%3D%20b.v%20%7C%7C%20%7B%20x%3A%200%2C%20y%3A%200%2C%20z%3A%200%20%7D%3B%20b.w%20%3D%20b.w%20%7C%7C%20%7B%20x%3A%20Math.random()%20-%200.5%2C%20y%3A%20Math.random()%20-%200.5%2C%20z%3A%20Math.random()%20-%200.5%20%7D%3B%20%7D%0A%20%20const%20step%20%3D%20(dt%2C%20ptr)%20%3D%3E%20%7B%0A%20%20%20%20const%20n%20%3D%202%2C%20h%20%3D%20dt%20%2F%20n%3B%0A%20%20%20%20for%20(let%20s%20%3D%200%3B%20s%20%3C%20n%3B%20s%2B%2B)%20%7B%0A%20%20%20%20%20%20for%20(const%20b%20of%20bodies)%20%7B%0A%20%20%20%20%20%20%20%20const%20p%20%3D%20b.obj.position%3B%0A%20%20%20%20%20%20%20%20b.v.y%20%2B%3D%20gravity%20*%20h%3B%0A%20%20%20%20%20%20%20%20if%20(ptr%20%26%26%20ptr.active)%20%7B%0A%20%20%20%20%20%20%20%20%20%20const%20dx%20%3D%20p.x%20-%20ptr.x%2C%20dy%20%3D%20p.y%20-%20ptr.y%2C%20dz%20%3D%20p.z%20-%20ptr.z%2C%20dist%20%3D%20Math.hypot(dx%2C%20dy%2C%20dz)%2C%20reach%20%3D%20b.r%20*%203.2%3B%0A%20%20%20%20%20%20%20%20%20%20if%20(dist%20%3C%20reach%20%26%26%20dist%20%3E%201e-4)%20%7B%20const%20k%20%3D%20(push%20*%20(1%20-%20dist%20%2F%20reach)%20*%20h)%20%2F%20dist%3B%20b.v.x%20%2B%3D%20dx%20*%20k%3B%20b.v.y%20%2B%3D%20dy%20*%20k%3B%20b.v.z%20%2B%3D%20dz%20*%20k%3B%20%7D%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20const%20drag%20%3D%20Math.exp(-damp%20*%20h)%3B%0A%20%20%20%20%20%20%20%20AX.forEach((a%2C%20i)%20%3D%3E%20%7B%20b.v%5Ba%5D%20*%3D%20drag%3B%20p%5Ba%5D%20%2B%3D%20b.v%5Ba%5D%20*%20h%3B%20const%20max%20%3D%20bounds%5Bi%5D%20-%20b.r%3B%20if%20(p%5Ba%5D%20%3E%20max)%20%7B%20p%5Ba%5D%20%3D%20max%3B%20if%20(b.v%5Ba%5D%20%3E%200)%20b.v%5Ba%5D%20*%3D%20-bounce%3B%20%7D%20else%20if%20(p%5Ba%5D%20%3C%20-max)%20%7B%20p%5Ba%5D%20%3D%20-max%3B%20if%20(b.v%5Ba%5D%20%3C%200)%20b.v%5Ba%5D%20*%3D%20-bounce%3B%20%7D%20%7D)%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20bodies.length%3B%20i%2B%2B)%20for%20(let%20j%20%3D%20i%20%2B%201%3B%20j%20%3C%20bodies.length%3B%20j%2B%2B)%20%7B%0A%20%20%20%20%20%20%20%20const%20a%20%3D%20bodies%5Bi%5D%2C%20c%20%3D%20bodies%5Bj%5D%2C%20pa%20%3D%20a.obj.position%2C%20pc%20%3D%20c.obj.position%3B%0A%20%20%20%20%20%20%20%20const%20dx%20%3D%20pc.x%20-%20pa.x%2C%20dy%20%3D%20pc.y%20-%20pa.y%2C%20dz%20%3D%20pc.z%20-%20pa.z%2C%20dist%20%3D%20Math.hypot(dx%2C%20dy%2C%20dz)%2C%20min%20%3D%20a.r%20%2B%20c.r%3B%0A%20%20%20%20%20%20%20%20if%20(dist%20%3E%3D%20min%20%7C%7C%20dist%20%3C%201e-5)%20continue%3B%0A%20%20%20%20%20%20%20%20const%20nx%20%3D%20dx%20%2F%20dist%2C%20ny%20%3D%20dy%20%2F%20dist%2C%20nz%20%3D%20dz%20%2F%20dist%2C%20over%20%3D%20(min%20-%20dist)%20%2F%202%3B%0A%20%20%20%20%20%20%20%20pa.x%20-%3D%20nx%20*%20over%3B%20pa.y%20-%3D%20ny%20*%20over%3B%20pa.z%20-%3D%20nz%20*%20over%3B%20pc.x%20%2B%3D%20nx%20*%20over%3B%20pc.y%20%2B%3D%20ny%20*%20over%3B%20pc.z%20%2B%3D%20nz%20*%20over%3B%0A%20%20%20%20%20%20%20%20const%20rel%20%3D%20(c.v.x%20-%20a.v.x)%20*%20nx%20%2B%20(c.v.y%20-%20a.v.y)%20*%20ny%20%2B%20(c.v.z%20-%20a.v.z)%20*%20nz%3B%0A%20%20%20%20%20%20%20%20if%20(rel%20%3E%3D%200)%20continue%3B%0A%20%20%20%20%20%20%20%20const%20imp%20%3D%20(-(1%20%2B%20bounce)%20*%20rel)%20%2F%202%3B%0A%20%20%20%20%20%20%20%20a.v.x%20-%3D%20nx%20*%20imp%3B%20a.v.y%20-%3D%20ny%20*%20imp%3B%20a.v.z%20-%3D%20nz%20*%20imp%3B%20c.v.x%20%2B%3D%20nx%20*%20imp%3B%20c.v.y%20%2B%3D%20ny%20*%20imp%3B%20c.v.z%20%2B%3D%20nz%20*%20imp%3B%0A%20%20%20%20%20%20%20%20a.w.y%20%2B%3D%20imp%20*%200.5%3B%20c.w.y%20-%3D%20imp%20*%200.5%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%20%20%20%20let%20energy%20%3D%200%3B%0A%20%20%20%20for%20(const%20b%20of%20bodies)%20%7B%0A%20%20%20%20%20%20const%20r%20%3D%20b.obj.rotation%2C%20k%20%3D%20Math.exp(-0.6%20*%20dt)%3B%0A%20%20%20%20%20%20AX.forEach((a)%20%3D%3E%20%7B%20r%5Ba%5D%20%2B%3D%20b.w%5Ba%5D%20*%20dt%20*%20spin%3B%20b.w%5Ba%5D%20*%3D%20k%3B%20%7D)%3B%0A%20%20%20%20%20%20energy%20%2B%3D%20b.v.x%20**%202%20%2B%20b.v.y%20**%202%20%2B%20b.v.z%20**%202%20%2B%20(b.w.x%20**%202%20%2B%20b.w.y%20**%202%20%2B%20b.w.z%20**%202)%20*%200.25%3B%0A%20%20%20%20%7D%0A%20%20%20%20return%20energy%20%2F%20Math.max(1%2C%20bodies.length)%3B%0A%20%20%7D%3B%0A%20%20return%20%7B%20step%2C%20bodies%20%7D%3B%0A%7D%0A%0A%2F%2F%20The%20pointer%20as%20a%20point%20in%20the%20scene%2C%20on%20the%20plane%20z%20%3D%20depth.%20Live%20object%3A%0A%2F%2F%20%7B%20x%2C%20y%2C%20z%2C%20active%20%7D%3B%20active%20is%20false%20while%20the%20pointer%20is%20off%20the%20canvas.%0Aexport%20function%20pointer(st%2C%20depth%20%3D%200)%20%7B%0A%20%20const%20p%20%3D%20%7B%20x%3A%200%2C%20y%3A%200%2C%20z%3A%20depth%2C%20active%3A%20false%20%7D%2C%20ray%20%3D%20new%20THREE.Raycaster()%2C%20plane%20%3D%20new%20THREE.Plane(new%20THREE.Vector3(0%2C%200%2C%201)%2C%20-depth)%2C%20hit%20%3D%20new%20THREE.Vector3()%2C%20ndc%20%3D%20new%20THREE.Vector2()%3B%0A%20%20addEventListener(%22pointermove%22%2C%20(e)%20%3D%3E%20%7B%0A%20%20%20%20const%20b%20%3D%20st.canvas.getBoundingClientRect()%3B%0A%20%20%20%20p.active%20%3D%20e.clientX%20%3E%3D%20b.left%20%26%26%20e.clientX%20%3C%3D%20b.right%20%26%26%20e.clientY%20%3E%3D%20b.top%20%26%26%20e.clientY%20%3C%3D%20b.bottom%3B%0A%20%20%20%20if%20(!p.active)%20return%3B%0A%20%20%20%20ndc.set(((e.clientX%20-%20b.left)%20%2F%20b.width)%20*%202%20-%201%2C%20-((e.clientY%20-%20b.top)%20%2F%20b.height)%20*%202%20%2B%201)%3B%0A%20%20%20%20ray.setFromCamera(ndc%2C%20st.camera)%3B%0A%20%20%20%20if%20(ray.ray.intersectPlane(plane%2C%20hit))%20%7B%20p.x%20%3D%20hit.x%3B%20p.y%20%3D%20hit.y%3B%20%7D%0A%20%20%7D%2C%20%7B%20passive%3A%20true%20%7D)%3B%0A%20%20return%20p%3B%0A%7D%0A%0A%2F%2F%20Runs%20frames%20continuously%20while%20tick(dt)%20returns%20more%20than%200.02%20(the%0A%2F%2F%20energy%20from%20physics.step)%2C%20then%20sleeps%20until%20the%20pointer%20moves%20again.%0Aexport%20function%20live(st%2C%20tick)%20%7B%0A%20%20let%20on%20%3D%20false%2C%20last%20%3D%200%3B%0A%20%20const%20run%20%3D%20(now)%20%3D%3E%20%7B%0A%20%20%20%20const%20dt%20%3D%20Math.min(0.033%2C%20(now%20-%20last)%20%2F%201000%20%7C%7C%200.016)%3B%0A%20%20%20%20last%20%3D%20now%3B%0A%20%20%20%20const%20energy%20%3D%20tick(dt)%3B%0A%20%20%20%20st.frame()%3B%0A%20%20%20%20on%20%3D%20energy%20%3E%200.02%20%26%26%20st.visible%3B%0A%20%20%20%20if%20(on)%20requestAnimationFrame(run)%3B%0A%20%20%7D%3B%0A%20%20const%20wake%20%3D%20()%20%3D%3E%20%7B%20if%20(!on%20%26%26%20st.visible)%20%7B%20on%20%3D%20true%3B%20last%20%3D%20performance.now()%3B%20requestAnimationFrame(run)%3B%20%7D%20%7D%3B%0A%20%20addEventListener(%22pointermove%22%2C%20wake%2C%20%7B%20passive%3A%20true%20%7D)%3B%0A%20%20wake()%3B%0A%20%20return%20wake%3B%0A%7D%0A%0A%2F%2F%20A%20scroll%20story%20as%20shots%3A%20%5B%7B%20at%2C%20cut%2C%20pose(t)%20%7D%5D%2C%20sorted%20by%20at%20(progress%0A%2F%2F%20where%20the%20shot%20starts).%20cut%3A%20true%20starts%20the%20shot%20with%20a%20hard%20cut%2C%20hidden%20by%0A%2F%2F%20a%20short%20flash%20through%20the%20page%20background.%20Returns%20play(progress).%0Aexport%20function%20shots(list%2C%20st)%20%7B%0A%20%20let%20last%20%3D%20-1%2C%20flash%20%3D%20null%3B%0A%20%20if%20(st)%20%7B%0A%20%20%20%20flash%20%3D%20document.createElement(%22div%22)%3B%0A%20%20%20%20flash.className%20%3D%20%22scene-cut%22%3B%0A%20%20%20%20flash.setAttribute(%22aria-hidden%22%2C%20%22true%22)%3B%0A%20%20%20%20st.canvas.parentElement.appendChild(flash)%3B%0A%20%20%7D%0A%20%20return%20(p)%20%3D%3E%20%7B%0A%20%20%20%20let%20i%20%3D%200%3B%0A%20%20%20%20while%20(i%20%2B%201%20%3C%20list.length%20%26%26%20p%20%3E%3D%20list%5Bi%20%2B%201%5D.at)%20i%2B%2B%3B%0A%20%20%20%20const%20s%20%3D%20list%5Bi%5D%2C%20end%20%3D%20i%20%2B%201%20%3C%20list.length%20%3F%20list%5Bi%20%2B%201%5D.at%20%3A%201%3B%0A%20%20%20%20if%20(i%20!%3D%3D%20last%20%26%26%20last%20!%3D%3D%20-1%20%26%26%20(list%5BMath.max(i%2C%20last)%5D.cut)%20%26%26%20flash)%20%7B%20flash.classList.remove(%22is-cut%22)%3B%20void%20flash.offsetWidth%3B%20flash.classList.add(%22is-cut%22)%3B%20%7D%0A%20%20%20%20last%20%3D%20i%3B%0A%20%20%20%20s.pose(ease.clamp((p%20-%20s.at)%20%2F%20Math.max(1e-6%2C%20end%20-%20s.at))%2C%20i)%3B%0A%20%20%20%20return%20i%3B%0A%20%20%7D%3B%0A%7D%0A%0A%2F%2F%20Follows%20the%20page's%20motion%20system%3A%20--progress%20and%20%22scrub%22%2C%20--open%20and%0A%2F%2F%20%22portal%22%2C%20and%20the%20intro%20hand-off.%20Each%20change%20asks%20for%20one%20frame.%0Aexport%20function%20follow(root%2C%20st)%20%7B%0A%20%20const%20num%20%3D%20(v)%20%3D%3E%20parseFloat(root.style.getPropertyValue(v))%20%7C%7C%200%3B%0A%20%20const%20state%20%3D%20%7B%20progress%3A%20num(%22--progress%22)%2C%20open%3A%20num(%22--open%22)%2C%20enter%3A%20document.querySelector(%22.s-intro%3Anot(.is-out)%22)%20%3F%200%20%3A%201%20%7D%3B%0A%20%20const%20ask%20%3D%20()%20%3D%3E%20st%20%26%26%20st.request()%3B%0A%20%20root.addEventListener(%22scrub%22%2C%20(e)%20%3D%3E%20%7B%20state.progress%20%3D%20e.detail%3B%20ask()%3B%20%7D)%3B%0A%20%20%2F%2F%20While%20the%20portal%20opens%20the%20scene%20is%20mostly%20covered%2C%20so%20it%20renders%20at%201x%20to%20keep%20scrolling%20smooth.%0A%20%20const%20full%20%3D%20st%20%3F%20st.renderer.getPixelRatio()%20%3A%201%3B%0A%20%20root.addEventListener(%22portal%22%2C%20(e)%20%3D%3E%20%7B%0A%20%20%20%20const%20was%20%3D%20state.open%20%3E%200.02%2C%20now%20%3D%20e.detail%20%3E%200.02%3B%0A%20%20%20%20state.open%20%3D%20e.detail%3B%0A%20%20%20%20if%20(st%20%26%26%20was%20!%3D%3D%20now%20%26%26%20root.getAttribute(%22data-portal%22)%20!%3D%3D%20%22frame%22)%20%7B%20st.renderer.setPixelRatio(now%20%3F%201%20%3A%20full)%3B%20st.renderer.setSize(st.width%2C%20st.height%2C%20false)%3B%20if%20(st.resize)%20st.resize(st.width%2C%20st.height)%3B%20%7D%0A%20%20%20%20ask()%3B%0A%20%20%7D)%3B%0A%20%20if%20(state.enter%20%3C%201)%20document.addEventListener(%22intro%3Adone%22%2C%20()%20%3D%3E%20%7B%0A%20%20%20%20const%20t0%20%3D%20performance.now()%3B%0A%20%20%20%20const%20step%20%3D%20(now)%20%3D%3E%20%7B%20state.enter%20%3D%20Math.min(1%2C%20(now%20-%20t0)%20%2F%201800)%3B%20if%20(st)%20st.frame()%3B%20if%20(state.enter%20%3C%201)%20requestAnimationFrame(step)%3B%20%7D%3B%0A%20%20%20%20requestAnimationFrame(step)%3B%0A%20%20%7D%2C%20%7B%20once%3A%20true%20%7D)%3B%0A%20%20return%20state%3B%0A%7D%0A%0A%2F%2F%20Shows%20chapters%20(%5Bdata-at%3D%22from%2Cto%22%5D%20in%20progress)%20as%20the%20root%20scrolls.%0A%2F%2F%20Works%20without%20WebGL%2C%20so%20the%20copy%20still%20changes%20on%20a%20static%20fallback.%0Aexport%20function%20chapters(root)%20%7B%0A%20%20const%20els%20%3D%20%5B...root.querySelectorAll(%22%5Bdata-at%5D%22)%5D%3B%0A%20%20const%20show%20%3D%20(p)%20%3D%3E%20els.forEach((el)%20%3D%3E%20%7B%20const%20%5Ba%2C%20b%5D%20%3D%20el.dataset.at.split(%22%2C%22).map(Number)%3B%20el.classList.toggle(%22is-active%22%2C%20p%20%3E%3D%20a%20%26%26%20p%20%3C%20b)%3B%20%7D)%3B%0A%20%20root.addEventListener(%22scrub%22%2C%20(e)%20%3D%3E%20show(e.detail))%3B%0A%20%20show(parseFloat(root.style.getPropertyValue(%22--progress%22))%20%7C%7C%200)%3B%0A%7D%0A%0A%2F%2F%20Renders%20the%20first%20frame%2C%20reveals%20the%20canvas%20and%20tells%20the%20intro%20screen%20the%0A%2F%2F%20scene%20is%20ready.%20Call%20it%20once%20everything%20is%20built%2C%20or%20with%20null%20on%20fallback.%0A%2F%2F%20Film%20finish%20over%20the%20whole%20scene%3A%20bloom%20on%20true%20highlights%20only%2C%20a%20colour%0A%2F%2F%20grade%20(lift%2C%20gain%20and%20saturation)%2C%20a%20vignette%20and%20fine%20animated%20grain.%0Aconst%20FINISH_SHADER%20%3D%20%7B%0A%20%20uniforms%3A%20%7B%20tDiffuse%3A%20%7B%20value%3A%20null%20%7D%2C%20lift%3A%20%7B%20value%3A%20null%20%7D%2C%20gain%3A%20%7B%20value%3A%20null%20%7D%2C%20sat%3A%20%7B%20value%3A%201%20%7D%2C%20vignette%3A%20%7B%20value%3A%200.3%20%7D%2C%20grain%3A%20%7B%20value%3A%200.03%20%7D%2C%20time%3A%20%7B%20value%3A%200%20%7D%20%7D%2C%0A%20%20vertexShader%3A%20%22varying%20vec2%20vUv%3B%20void%20main()%20%7B%20vUv%20%3D%20uv%3B%20gl_Position%20%3D%20projectionMatrix%20*%20modelViewMatrix%20*%20vec4(position%2C%201.0)%3B%20%7D%22%2C%0A%20%20fragmentShader%3A%20%22uniform%20sampler2D%20tDiffuse%3B%20uniform%20vec3%20lift%2C%20gain%3B%20uniform%20float%20sat%2C%20vignette%2C%20grain%2C%20time%3B%20varying%20vec2%20vUv%3B%5Cn%22%20%2B%0A%20%20%20%20%22float%20hash(vec2%20p)%20%7B%20return%20fract(sin(dot(p%2C%20vec2(12.9898%2C%2078.233))%20%2B%20time)%20*%2043758.5453)%3B%20%7D%5Cn%22%20%2B%0A%20%20%20%20%22void%20main()%20%7B%20vec4%20c%20%3D%20texture2D(tDiffuse%2C%20vUv)%3B%20vec3%20col%20%3D%20c.rgb%20*%20gain%20%2B%20lift%20*%20(1.0%20-%20c.rgb)%3B%20float%20l%20%3D%20dot(col%2C%20vec3(0.2126%2C%200.7152%2C%200.0722))%3B%20col%20%3D%20mix(vec3(l)%2C%20col%2C%20sat)%3B%5Cn%22%20%2B%0A%20%20%20%20%22%20%20vec2%20d%20%3D%20vUv%20-%200.5%3B%20col%20*%3D%201.0%20-%20vignette%20*%20smoothstep(0.25%2C%200.85%2C%20length(d%20*%20vec2(1.15%2C%201.0))%20*%201.4)%3B%20col%20%2B%3D%20(hash(vUv%20*%20900.0)%20-%200.5)%20*%20grain%3B%20gl_FragColor%20%3D%20vec4(col%2C%20c.a)%3B%20%7D%22%2C%0A%7D%3B%0A%2F%2F%20Selective%20bloom%3A%20only%20light%20sources%20glow%2C%20in%20their%20own%20colour.%20A%20second%0A%2F%2F%20pass%20renders%20the%20scene%20with%20every%20non-glow%20surface%20black%20(so%20polished%20metal%0A%2F%2F%20reflecting%20a%20softbox%20never%20blooms%20and%20nothing%20gets%20a%20white%20haze)%2C%20blurs%20it%2C%0A%2F%2F%20and%20adds%20it%20to%20the%20normal%20render.%20Then%20a%20gentle%20grade%2C%20vignette%20and%20grain.%0A%2F%2F%20lift%20raises%20the%20blacks%3A%20keep%20it%20at%200%20unless%20the%20world%20is%20hazy%20on%20purpose.%0Aconst%20MIX_SHADER%20%3D%20%7B%0A%20%20uniforms%3A%20%7B%20baseTexture%3A%20%7B%20value%3A%20null%20%7D%2C%20bloomTexture%3A%20%7B%20value%3A%20null%20%7D%2C%20amount%3A%20%7B%20value%3A%201%20%7D%20%7D%2C%0A%20%20vertexShader%3A%20%22varying%20vec2%20vUv%3B%20void%20main()%20%7B%20vUv%20%3D%20uv%3B%20gl_Position%20%3D%20projectionMatrix%20*%20modelViewMatrix%20*%20vec4(position%2C%201.0)%3B%20%7D%22%2C%0A%20%20fragmentShader%3A%20%22uniform%20sampler2D%20baseTexture%2C%20bloomTexture%3B%20uniform%20float%20amount%3B%20varying%20vec2%20vUv%3B%20void%20main()%20%7B%20vec4%20b%20%3D%20texture2D(baseTexture%2C%20vUv)%3B%20gl_FragColor%20%3D%20vec4(b.rgb%20%2B%20texture2D(bloomTexture%2C%20vUv).rgb%20*%20amount%2C%20b.a)%3B%20%7D%22%2C%0A%7D%3B%0Aexport%20function%20post(st%2C%20%7B%20bloom%20%3D%200.7%2C%20radius%20%3D%200.5%2C%20lift%20%3D%20%5B0%2C%200%2C%200%5D%2C%20gain%20%3D%20%5B1%2C%201%2C%201%5D%2C%20sat%20%3D%201%2C%20vignette%20%3D%200.24%2C%20grain%20%3D%200.022%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(!st)%20return%20null%3B%0A%20%20const%20r%20%3D%20st.renderer%2C%20black%20%3D%20new%20THREE.MeshBasicMaterial(%7B%20color%3A%200x000000%20%7D)%2C%20saved%20%3D%20new%20Map()%3B%0A%20%20let%20glows%20%3D%20false%3B%0A%20%20st.scene.traverse((o)%20%3D%3E%20%7B%20%5B%5D.concat(o.material%20%7C%7C%20%5B%5D).forEach((m)%20%3D%3E%20%7B%20if%20(m.userData.glow)%20glows%20%3D%20true%3B%20%7D)%3B%20%7D)%3B%0A%20%20const%20composer%20%3D%20new%20EffectComposer(r)%2C%20finish%20%3D%20new%20ShaderPass(FINISH_SHADER)%3B%0A%20%20Object.assign(finish.uniforms%2C%20%7B%20lift%3A%20%7B%20value%3A%20new%20THREE.Vector3(...lift)%20%7D%2C%20gain%3A%20%7B%20value%3A%20new%20THREE.Vector3(...gain)%20%7D%20%7D)%3B%0A%20%20finish.uniforms.sat.value%20%3D%20sat%3B%20finish.uniforms.vignette.value%20%3D%20vignette%3B%20finish.uniforms.grain.value%20%3D%20grain%3B%0A%20%20composer.addPass(new%20RenderPass(st.scene%2C%20st.camera))%3B%0A%20%20let%20glowPass%20%3D%20null%2C%20bloomPass%20%3D%20null%3B%0A%20%20if%20(glows%20%26%26%20bloom%20%3E%200)%20%7B%0A%20%20%20%20glowPass%20%3D%20new%20EffectComposer(r)%3B%20glowPass.renderToScreen%20%3D%20false%3B%0A%20%20%20%20bloomPass%20%3D%20new%20UnrealBloomPass(new%20THREE.Vector2(st.width%2C%20st.height)%2C%201%2C%20radius%2C%200)%3B%0A%20%20%20%20glowPass.addPass(new%20RenderPass(st.scene%2C%20st.camera))%3B%20glowPass.addPass(bloomPass)%3B%0A%20%20%20%20const%20mix%20%3D%20new%20ShaderPass(MIX_SHADER%2C%20%22baseTexture%22)%3B%0A%20%20%20%20mix.uniforms.bloomTexture.value%20%3D%20glowPass.renderTarget2.texture%3B%20mix.uniforms.amount.value%20%3D%20bloom%3B%0A%20%20%20%20composer.addPass(mix)%3B%0A%20%20%7D%0A%20%20composer.addPass(new%20OutputPass())%3B%20composer.addPass(finish)%3B%0A%20%20const%20darken%20%3D%20()%20%3D%3E%20st.scene.traverse((o)%20%3D%3E%20%7B%20if%20(o.isMesh%20%26%26%20o.material%20%26%26%20!%5B%5D.concat(o.material).some((m)%20%3D%3E%20m.userData.glow))%20%7B%20saved.set(o%2C%20o.material)%3B%20o.material%20%3D%20black%3B%20%7D%20%7D)%3B%0A%20%20const%20restore%20%3D%20()%20%3D%3E%20%7B%20saved.forEach((m%2C%20o)%20%3D%3E%20%7B%20o.material%20%3D%20m%3B%20%7D)%3B%20saved.clear()%3B%20%7D%3B%0A%20%20st.render%20%3D%20()%20%3D%3E%20%7B%0A%20%20%20%20finish.uniforms.time.value%20%3D%20(performance.now()%20%2F%201000)%20%25%20100%3B%0A%20%20%20%20if%20(glowPass)%20%7B%20const%20fog%20%3D%20st.scene.fog%3B%20st.scene.fog%20%3D%20null%3B%20darken()%3B%20glowPass.render()%3B%20restore()%3B%20st.scene.fog%20%3D%20fog%3B%20%7D%0A%20%20%20%20composer.render()%3B%0A%20%20%7D%3B%0A%20%20st.resize%20%3D%20(w%2C%20h)%20%3D%3E%20%7B%20%5Bcomposer%2C%20glowPass%5D.forEach((c)%20%3D%3E%20%7B%20if%20(c)%20%7B%20c.setPixelRatio(r.getPixelRatio())%3B%20c.setSize(w%2C%20h)%3B%20%7D%20%7D)%3B%20%7D%3B%0A%20%20st.resize(st.width%2C%20st.height)%3B%0A%20%20return%20%7B%20composer%2C%20bloom%3A%20bloomPass%2C%20finish%20%7D%3B%0A%7D%0A%0A%2F%2F%20A%20floor%20that%20catches%20real%20soft%20shadows%20from%20the%20studio%20key%20light%2C%20plus%20a%0A%2F%2F%20soft%20contact%20shadow%20right%20under%20the%20object%2C%20so%20it%20never%20floats%20in%20a%20void.%0A%2F%2F%20up%20is%20the%20axis%20that%20points%20away%20from%20the%20floor%20(y%20by%20default).%0Aexport%20function%20ground(st%2C%20%7B%20at%20%3D%20-1%2C%20size%20%3D%2040%2C%20opacity%20%3D%200.42%2C%20contact%20%3D%200.55%2C%20up%20%3D%20%22y%22%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(!st)%20return%20null%3B%0A%20%20st.renderer.shadowMap.enabled%20%3D%20true%3B%20st.renderer.shadowMap.type%20%3D%20THREE.PCFSoftShadowMap%3B%0A%20%20st.scene.traverse((o)%20%3D%3E%20%7B%20if%20(o.isMesh%20%26%26%20!o.userData.backdrop)%20%7B%20o.castShadow%20%3D%20true%3B%20o.receiveShadow%20%3D%20true%3B%20%7D%20if%20(o.isDirectionalLight)%20%7B%20o.castShadow%20%3D%20true%3B%20o.shadow.mapSize.set(2048%2C%202048)%3B%20Object.assign(o.shadow.camera%2C%20%7B%20left%3A%20-size%20%2F%203%2C%20right%3A%20size%20%2F%203%2C%20top%3A%20size%20%2F%203%2C%20bottom%3A%20-size%20%2F%203%2C%20near%3A%200.5%2C%20far%3A%2060%20%7D)%3B%20o.shadow.bias%20%3D%20-0.0004%3B%20o.shadow.normalBias%20%3D%200.02%3B%20%7D%20%7D)%3B%0A%20%20const%20floor%20%3D%20new%20THREE.Mesh(new%20THREE.PlaneGeometry(size%2C%20size)%2C%20new%20THREE.ShadowMaterial(%7B%20opacity%2C%20transparent%3A%20true%20%7D))%3B%0A%20%20const%20blob%20%3D%20new%20THREE.Mesh(new%20THREE.PlaneGeometry(size%20%2F%202.2%2C%20size%20%2F%202.2)%2C%20new%20THREE.MeshBasicMaterial(%7B%20map%3A%20contactTexture()%2C%20transparent%3A%20true%2C%20opacity%3A%20contact%2C%20depthWrite%3A%20false%2C%20toneMapped%3A%20false%20%7D))%3B%0A%20%20const%20g%20%3D%20group(floor%2C%20blob)%3B%0A%20%20floor.receiveShadow%20%3D%20true%3B%20blob.position.z%20%3D%200.01%3B%20floor.userData.backdrop%20%3D%20blob.userData.backdrop%20%3D%20true%3B%0A%20%20if%20(up%20%3D%3D%3D%20%22y%22)%20%7B%20g.rotation.x%20%3D%20-Math.PI%20%2F%202%3B%20g.position.y%20%3D%20at%3B%20%7D%20else%20g.position.z%20%3D%20at%3B%0A%20%20st.scene.add(g)%3B%0A%20%20return%20g%3B%0A%7D%0Aconst%20contactTexture%20%3D%20once(()%20%3D%3E%20canvasTexture(256%2C%20(g%2C%20n)%20%3D%3E%20%7B%20const%20r%20%3D%20g.createRadialGradient(n%20%2F%202%2C%20n%20%2F%202%2C%200%2C%20n%20%2F%202%2C%20n%20%2F%202%2C%20n%20%2F%202)%3B%20r.addColorStop(0%2C%20%22rgba(0%2C0%2C0%2C0.9)%22)%3B%20r.addColorStop(0.45%2C%20%22rgba(0%2C0%2C0%2C0.35)%22)%3B%20r.addColorStop(1%2C%20%22rgba(0%2C0%2C0%2C0)%22)%3B%20g.fillStyle%20%3D%20r%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20%7D))%3B%0A%0A%2F%2F%20Depth%20around%20the%20object%3A%20a%20graded%20backdrop%20dome%20(top%20to%20bottom%20colour)%20and%0A%2F%2F%20distance%20fog%20in%20the%20same%20colour%20family%2C%20like%20a%20lit%20studio%20or%20a%20hazy%20world.%0Aexport%20function%20atmosphere(st%2C%20%7B%20top%20%3D%200x1b1f27%2C%20bottom%20%3D%200x060709%2C%20fog%20%3D%20null%2C%20near%20%3D%2060%2C%20far%20%3D%20240%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(!st)%20return%20null%3B%0A%20%20const%20mat%20%3D%20new%20THREE.ShaderMaterial(%7B%20side%3A%20THREE.BackSide%2C%20depthWrite%3A%20false%2C%20uniforms%3A%20%7B%20top%3A%20%7B%20value%3A%20new%20THREE.Color(top)%20%7D%2C%20bottom%3A%20%7B%20value%3A%20new%20THREE.Color(bottom)%20%7D%20%7D%2C%0A%20%20%20%20vertexShader%3A%20%22varying%20vec3%20vDir%3B%20void%20main()%20%7B%20vDir%20%3D%20normalize(position)%3B%20gl_Position%20%3D%20projectionMatrix%20*%20modelViewMatrix%20*%20vec4(position%2C%201.0)%3B%20%7D%22%2C%0A%20%20%20%20fragmentShader%3A%20%22uniform%20vec3%20top%2C%20bottom%3B%20varying%20vec3%20vDir%3B%20void%20main()%20%7B%20gl_FragColor%20%3D%20vec4(mix(bottom%2C%20top%2C%20smoothstep(-0.35%2C%200.7%2C%20vDir.y))%2C%201.0)%3B%5Cn%23include%20%3Ctonemapping_fragment%3E%5Cn%23include%20%3Ccolorspace_fragment%3E%5Cn%7D%22%20%7D)%3B%0A%20%20const%20dome%20%3D%20new%20THREE.Mesh(new%20THREE.SphereGeometry(400%2C%2048%2C%2024)%2C%20mat)%3B%0A%20%20dome.userData.backdrop%20%3D%20true%3B%20dome.renderOrder%20%3D%20-1%3B%0A%20%20st.scene.add(dome)%3B%0A%20%20st.scene.fog%20%3D%20new%20THREE.Fog(fog%20%3F%3F%20bottom%2C%20near%2C%20far)%3B%0A%20%20return%20dome%3B%0A%7D%0A%0A%2F%2F%20Product%20screens%20for%20other%20sections%2C%20rendered%20from%20the%20real%20model%3A%20every%0A%2F%2F%20canvas%5Bdata-screen%5D%20on%20the%20page%20gets%20a%20still%20of%20object%20from%20a%20named%20angle%0A%2F%2F%20(three-quarter%2C%20top%2C%20profile%2C%20detail)%2C%20in%20an%20optional%20data-colourway%0A%2F%2F%20(%22light%22%20or%20%22accent%22)%2C%20on%20a%20transparent%20background.%20colourways%20maps%20a%20name%0A%2F%2F%20to%20%7B%20materialKey%3A%20hex%20%7D%20over%20the%20materials%20passed%20in.%20Runs%20once%2C%20before%20ready().%0Aconst%20SCREEN_ANGLES%20%3D%20%7B%20%22three-quarter%22%3A%20%7B%20rot%3A%20%5B-0.95%2C%200%2C%20-0.42%5D%2C%20zoom%3A%201%2C%20light%3A%200.8%20%7D%2C%20top%3A%20%7B%20rot%3A%20%5B0%2C%200%2C%200%5D%2C%20zoom%3A%201%2C%20light%3A%200.4%20%7D%2C%20profile%3A%20%7B%20rot%3A%20%5B-1.38%2C%200%2C%20-0.16%5D%2C%20zoom%3A%201%2C%20light%3A%201.2%20%7D%2C%20detail%3A%20%7B%20rot%3A%20%5B-0.9%2C%200%2C%20-0.62%5D%2C%20zoom%3A%200.45%2C%20light%3A%201%2C%20aim%3A%20%5B0.5%2C%20-0.2%5D%20%7D%20%7D%3B%0Aexport%20function%20screens(st%2C%20object%2C%20%7B%20materials%20%3D%20%7B%7D%2C%20colourways%20%3D%20%7B%7D%2C%20light%2C%20angles%20%3D%20%7B%7D%2C%20variants%20%3D%20%7B%7D%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20list%20%3D%20%5B...document.querySelectorAll(%22canvas%5Bdata-screen%5D%22)%5D%3B%0A%20%20if%20(!st%20%7C%7C%20!list.length)%20return%3B%0A%20%20const%20pose%20%3D%20(o)%20%3D%3E%20%5Bo%2C%20o.position.clone()%2C%20o.rotation.clone()%2C%20o.scale.clone()%5D%3B%0A%20%20const%20rest%20%3D%20%5B%5D%3B%20object.traverse((o)%20%3D%3E%20rest.push(pose(o)))%3B%0A%20%20const%20shoot%20%3D%20(cs)%20%3D%3E%20%7B%0A%20%20%20%20const%20now%20%3D%20rest.map((%5Bo%5D)%20%3D%3E%20pose(o))%2C%20apply%20%3D%20(set)%20%3D%3E%20set.forEach((%5Bo%2C%20p%2C%20r%2C%20k%5D)%20%3D%3E%20%7B%20o.position.copy(p)%3B%20o.rotation.copy(r)%3B%20o.scale.copy(k)%3B%20%7D)%3B%0A%20%20%20%20const%20r%20%3D%20st.renderer%2C%20cam%20%3D%20st.camera%2C%20keep%20%3D%20%7B%20cam%3A%20cam.position.clone()%2C%20q%3A%20cam.quaternion.clone()%2C%20ratio%3A%20r.getPixelRatio()%2C%20exposure%3A%20r.toneMappingExposure%20%7D%3B%0A%20%20%20%20apply(rest)%3B%0A%20%20%20%20const%20fog%20%3D%20st.scene.fog%2C%20hidden%20%3D%20%5B%5D%3B%20st.scene.fog%20%3D%20null%3B%0A%20%20%20%20st.scene.traverse((o)%20%3D%3E%20%7B%20if%20(o.userData.backdrop%20%26%26%20o.visible)%20%7B%20o.visible%20%3D%20false%3B%20hidden.push(o)%3B%20%7D%20%7D)%3B%0A%20%20%20%20const%20named%20%3D%20Object.assign(%7B%7D%2C%20SCREEN_ANGLES%2C%20angles)%3B%0A%20%20%20%20cs.forEach((c)%20%3D%3E%20screenshot(%7B%20st%2C%20object%2C%20c%2C%20named%2C%20variant%3A%20variants%5Bc.dataset.variant%5D%2C%20scheme%3A%20colourways%5Bc.dataset.colourway%5D%2C%20materials%2C%20light%20%7D))%3B%0A%20%20%20%20apply(now)%3B%20st.scene.fog%20%3D%20fog%3B%20hidden.forEach((o)%20%3D%3E%20%7B%20o.visible%20%3D%20true%3B%20%7D)%3B%0A%20%20%20%20cam.position.copy(keep.cam)%3B%20cam.quaternion.copy(keep.q)%3B%0A%20%20%20%20r.setPixelRatio(keep.ratio)%3B%20r.toneMappingExposure%20%3D%20keep.exposure%3B%20r.setSize(st.width%2C%20st.height%2C%20false)%3B%0A%20%20%20%20cam.aspect%20%3D%20st.width%20%2F%20st.height%3B%20cam.updateProjectionMatrix()%3B%20st.request%20%26%26%20st.request()%3B%0A%20%20%7D%3B%0A%20%20if%20(typeof%20ResizeObserver%20%3D%3D%3D%20%22undefined%22)%20return%20shoot(list)%3B%0A%20%20%2F%2F%20Each%20canvas%20is%20shot%20once%20it%20has%20its%20laid-out%20size%2C%20again%20if%20that%20size%0A%20%20%2F%2F%20changes%2C%20and%20again%20(with%20a%20soft%20fade)%20when%20a%20tab%20changes%20its%20angle%20or%20colourway.%0A%20%20const%20ro%20%3D%20new%20ResizeObserver((es)%20%3D%3E%20shoot(es.map((e)%20%3D%3E%20e.target).filter((c)%20%3D%3E%20c.clientWidth%20%3E%201%20%26%26%20Math.abs(c.clientWidth%20*%20Math.min(devicePixelRatio%2C%202)%20-%20c.width)%20%3E%202)))%3B%0A%20%20const%20mo%20%3D%20new%20MutationObserver((ms)%20%3D%3E%20%7B%20const%20cs%20%3D%20%5B...new%20Set(ms.map((m)%20%3D%3E%20m.target))%5D%3B%20cs.forEach((c)%20%3D%3E%20%7B%20c.classList.remove(%22is-fresh%22)%3B%20void%20c.offsetWidth%3B%20c.classList.add(%22is-fresh%22)%3B%20%7D)%3B%20shoot(cs)%3B%20%7D)%3B%0A%20%20list.forEach((c)%20%3D%3E%20%7B%20ro.observe(c)%3B%20mo.observe(c%2C%20%7B%20attributes%3A%20true%2C%20attributeFilter%3A%20%5B%22data-screen%22%2C%20%22data-colourway%22%2C%20%22data-variant%22%5D%20%7D)%3B%20if%20(c.hasAttribute(%22data-orbit%22))%20orbit(c%2C%20shoot)%3B%20%7D)%3B%0A%7D%0A%2F%2F%20data-orbit%3A%20drag%20a%20product%20screen%20to%20turn%20the%20real%20model%2C%20with%20a%20little%20glide%20after%20release.%0Afunction%20orbit(c%2C%20shoot)%20%7B%0A%20%20const%20turn%20%3D%20(c.turn%20%3D%20%7B%20x%3A%200%2C%20z%3A%200%20%7D)%3B%20let%20last%20%3D%20null%2C%20vx%20%3D%200%2C%20vz%20%3D%200%2C%20queued%20%3D%200%3B%0A%20%20const%20frame%20%3D%20()%20%3D%3E%20%7B%20queued%20%3D%200%3B%20shoot(%5Bc%5D)%3B%20%7D%3B%0A%20%20const%20ask%20%3D%20()%20%3D%3E%20%7B%20if%20(!queued)%20queued%20%3D%20requestAnimationFrame(frame)%3B%20%7D%3B%0A%20%20const%20glide%20%3D%20()%20%3D%3E%20%7B%20vz%20*%3D%200.92%3B%20vx%20*%3D%200.92%3B%20turn.z%20%2B%3D%20vz%3B%20turn.x%20%3D%20Math.max(-0.5%2C%20Math.min(0.35%2C%20turn.x%20%2B%20vx))%3B%20ask()%3B%20if%20(Math.abs(vz)%20%2B%20Math.abs(vx)%20%3E%200.0008%20%26%26%20!last)%20requestAnimationFrame(glide)%3B%20%7D%3B%0A%20%20c.style.touchAction%20%3D%20%22pan-y%22%3B%20c.style.cursor%20%3D%20%22grab%22%3B%0A%20%20c.addEventListener(%22pointerdown%22%2C%20(e)%20%3D%3E%20%7B%20last%20%3D%20%5Be.clientX%2C%20e.clientY%5D%3B%20c.setPointerCapture(e.pointerId)%3B%20c.style.cursor%20%3D%20%22grabbing%22%3B%20%7D)%3B%0A%20%20c.addEventListener(%22pointermove%22%2C%20(e)%20%3D%3E%20%7B%20if%20(!last)%20return%3B%20vz%20%3D%20(e.clientX%20-%20last%5B0%5D)%20*%200.009%3B%20vx%20%3D%20(e.clientY%20-%20last%5B1%5D)%20*%200.005%3B%20last%20%3D%20%5Be.clientX%2C%20e.clientY%5D%3B%20turn.z%20%2B%3D%20vz%3B%20turn.x%20%3D%20Math.max(-0.5%2C%20Math.min(0.35%2C%20turn.x%20%2B%20vx))%3B%20ask()%3B%20%7D)%3B%0A%20%20const%20end%20%3D%20()%20%3D%3E%20%7B%20if%20(!last)%20return%3B%20last%20%3D%20null%3B%20c.style.cursor%20%3D%20%22grab%22%3B%20requestAnimationFrame(glide)%3B%20%7D%3B%0A%20%20c.addEventListener(%22pointerup%22%2C%20end)%3B%20c.addEventListener(%22pointercancel%22%2C%20end)%3B%0A%7D%0Afunction%20screenshot(%7B%20st%2C%20object%2C%20c%2C%20named%2C%20variant%2C%20scheme%2C%20materials%2C%20light%20%7D)%20%7B%0A%20%20const%20r%20%3D%20st.renderer%2C%20cam%20%3D%20st.camera%2C%20a%20%3D%20named%5Bc.dataset.screen%5D%20%7C%7C%20named%5B%22three-quarter%22%5D%2C%20ratio%20%3D%20Math.min(devicePixelRatio%2C%20c.turn%20%3F%201.5%20%3A%202)%3B%0A%20%20c.width%20%3D%20Math.round((c.clientWidth%20%7C%7C%20640)%20*%20ratio)%3B%20c.height%20%3D%20Math.round((c.clientHeight%20%7C%7C%20400)%20*%20ratio)%3B%0A%20%20r.setPixelRatio(1)%3B%20r.setSize(c.width%2C%20c.height%2C%20false)%3B%20r.toneMappingExposure%20%3D%201%3B%0A%20%20cam.aspect%20%3D%20c.width%20%2F%20c.height%3B%20cam.updateProjectionMatrix()%3B%0A%20%20if%20(variant)%20variant(true)%3B%0A%20%20const%20t%20%3D%20c.turn%20%7C%7C%20%7B%20x%3A%200%2C%20z%3A%200%20%7D%3B%0A%20%20object.position.set(0%2C%200%2C%200)%3B%20object.rotation.set(a.rot%5B0%5D%20%2B%20t.x%2C%20a.rot%5B1%5D%2C%20a.rot%5B2%5D%20%2B%20t.z)%3B%20object.scale.setScalar(1)%3B%20object.updateMatrixWorld(true)%3B%0A%20%20%2F%2F%20Frame%20the%20posed%20object's%20real%20bounds%20with%20a%20little%20air%2C%20whatever%20the%20canvas%20shape.%0A%20%20const%20box%20%3D%20visibleBox(object)%2C%20mid%20%3D%20box.getCenter(new%20THREE.Vector3())%2C%20size%20%3D%20box.getSize(new%20THREE.Vector3())%3B%0A%20%20const%20tan%20%3D%20Math.tan(THREE.MathUtils.degToRad(cam.fov)%20%2F%202)%2C%20aim%20%3D%20a.aim%20%7C%7C%20%5B0%2C%200%5D%3B%0A%20%20const%20fit%20%3D%20(Math.max(size.x%20%2F%202%20%2F%20(tan%20*%20cam.aspect)%2C%20size.y%20%2F%202%20%2F%20tan)%20*%201.14%20%2B%20size.z%20%2F%202)%20*%20a.zoom%2C%20x%20%3D%20mid.x%20%2B%20(aim%5B0%5D%20*%20size.x)%20%2F%202%2C%20y%20%3D%20mid.y%20%2B%20(aim%5B1%5D%20*%20size.y)%20%2F%202%3B%0A%20%20cam.position.set(x%2C%20y%2C%20mid.z%20%2B%20fit)%3B%20cam.lookAt(x%2C%20y%2C%20mid.z)%3B%20cam.updateMatrixWorld()%3B%0A%20%20if%20(light)%20light.relight(a.light)%3B%0A%20%20const%20undo%20%3D%20recolour(materials%2C%20scheme)%3B%0A%20%20r.render(st.scene%2C%20cam)%3B%0A%20%20if%20(variant)%20variant(false)%3B%0A%20%20c.getContext(%222d%22).drawImage(r.domElement%2C%200%2C%200%2C%20c.width%2C%20c.height)%3B%0A%20%20undo()%3B%20c.classList.add(%22is-live%22)%3B%0A%7D%0A%2F%2F%20Bounds%20of%20what%20is%20actually%20shown%2C%20so%20a%20variant%20that%20hides%20parts%20is%20framed%20tightly.%0Afunction%20visibleBox(object)%20%7B%0A%20%20const%20box%20%3D%20new%20THREE.Box3()%2C%20part%20%3D%20new%20THREE.Box3()%3B%0A%20%20if%20(!object.traverseVisible)%20return%20box.setFromObject(object)%3B%0A%20%20object.traverseVisible((o)%20%3D%3E%20%7B%0A%20%20%20%20if%20(!o.geometry)%20return%3B%0A%20%20%20%20if%20(o.isInstancedMesh)%20%7B%20o.computeBoundingBox()%3B%20part.copy(o.boundingBox)%3B%20%7D%20else%20%7B%20if%20(!o.geometry.boundingBox)%20o.geometry.computeBoundingBox()%3B%20part.copy(o.geometry.boundingBox)%3B%20%7D%0A%20%20%20%20box.union(part.applyMatrix4(o.matrixWorld))%3B%0A%20%20%7D)%3B%0A%20%20return%20box%3B%0A%7D%0Afunction%20recolour(materials%2C%20scheme)%20%7B%0A%20%20const%20was%20%3D%20%5B%5D%3B%0A%20%20for%20(const%20%5Bk%2C%20hex%5D%20of%20Object.entries(scheme%20%7C%7C%20%7B%7D))%20if%20(materials%5Bk%5D)%20%7B%20was.push(%5Bmaterials%5Bk%5D%2C%20materials%5Bk%5D.color.getHex()%5D)%3B%20materials%5Bk%5D.color.setHex(hex)%3B%20%7D%0A%20%20return%20()%20%3D%3E%20was.forEach((%5Bm%2C%20hex%5D)%20%3D%3E%20m.color.setHex(hex))%3B%0A%7D%0A%0Aexport%20function%20ready(st)%20%7B%0A%20%20if%20(st)%20%7B%20st.frame()%3B%20st.canvas.classList.add(%22is-live%22)%3B%20%7D%0A%20%20document.dispatchEvent(new%20Event(%22scene%3Aready%22))%3B%0A%7D%0A" } }</script>
<script type="module">
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { post, ground, atmosphere, screens } from "druve/scene-kit";

const root = document.querySelector(".s-hero");
const scrub = root.querySelector("[data-scrub]");
const canvas = root.querySelector("[data-scene]");
const cut = root.querySelector(".s-hero__cut");
const chapters = [...root.querySelectorAll(".s-hero__chapter")];
const spots = [...root.querySelectorAll(".s-hero__spot")];
const marks = [...root.querySelectorAll(".s-hero__lines g")];
const ready = () => document.dispatchEvent(new Event("scene:ready"));

let progress = parseFloat(scrub.style.getPropertyValue("--progress")) || 0;
let draw = () => {};
let queued = false;
const frame = () => {
  queued = false;
  chapters.forEach((c) => { const [a, b] = c.dataset.at.split(",").map(Number); c.classList.toggle("is-active", progress >= a && progress < b); });
  draw();
};
const request = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
scrub.addEventListener("scrub", (e) => { progress = e.detail; request(); });
let opening = 0;
scrub.addEventListener("portal", (e) => { opening = e.detail; request(); });
request();

let renderer = null;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (err) { renderer = null; }
}
if (renderer) { try { await start(renderer); } catch (err) { canvas.remove(); } }
ready();

async function start(renderer) {
  const fonts = Promise.all([document.fonts.load("700 30px Syncopate"), document.fonts.load("54px 'Monsieur La Doulaise'")]);
  await Promise.race([fonts, new Promise((r) => setTimeout(r, 1500))]);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);

  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0x030405);
  const softbox = (w, h, x, y, z, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k * 1.05), side: THREE.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); };
  softbox(12, 2.4, 0, 9, 1, 3.4);
  softbox(2.4, 10, -8, 1, 4, 5.5);
  softbox(0.7, 10, 8, 0, -3, 8);
  softbox(7, 1, 2, -7, 5, 0.7);
  softbox(2.5, 2.5, 6, 5, 6, 1.8);
  softbox(9, 4, 0, 2, 11, 1.1);
  softbox(14, 8, 0, 0, -10, 0.8);
  softbox(4, 10, -9, 0, -5, 2.2);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio, 0.015).texture;
  pmrem.dispose();
  const key = new THREE.DirectionalLight(0xffffff, 1.3);
  scene.add(key);

  const aniso = renderer.capabilities.getMaxAnisotropy();
  const tex = (n, paint, srgb, rep = 1) => {
    const c = document.createElement("canvas"); c.width = c.height = n;
    paint(c.getContext("2d"), n);
    const t = new THREE.CanvasTexture(c);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = aniso; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep);
    return t;
  };
  const brushed = tex(512, (g, n) => { g.fillStyle = "#8c8c8c"; g.fillRect(0, 0, n, n); for (let i = 0; i < 3000; i++) { const v = (95 + Math.random() * 100) | 0; g.fillStyle = `rgba(${v},${v},${v},0.4)`; g.fillRect(Math.random() * n, Math.random() * n, 40 + Math.random() * 260, 1); } }, false, 1.6);
  const S = 1024, cell = 22;
  const dialMap = tex(S, (g) => {
    const grd = g.createRadialGradient(S * 0.4, S * 0.36, 0, S / 2, S / 2, S * 0.64);
    grd.addColorStop(0, "#4a72d8"); grd.addColorStop(0.5, "#24469f"); grd.addColorStop(1, "#08133a");
    g.fillStyle = grd; g.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += cell) for (let x = 0; x < S; x += cell) {
      g.fillStyle = "rgba(255,255,255,0.16)"; g.fillRect(x + 3, y + 3, cell - 7, 2); g.fillRect(x + 3, y + 3, 2, cell - 7);
      g.fillStyle = "rgba(0,0,25,0.42)"; g.fillRect(x + 3, y + cell - 5, cell - 5, 3); g.fillRect(x + cell - 5, y + 3, 3, cell - 5);
    }
    g.save(); g.translate(S / 2, S / 2); g.fillStyle = "rgba(236,241,255,0.9)";
    for (let i = 0; i < 60; i++) { g.rotate(Math.PI / 30); g.fillRect(-1.5, -S * 0.488, 3, i % 5 === 4 ? 18 : 9); }
    g.restore();
    g.fillStyle = "rgba(240,244,255,0.94)"; g.textAlign = "center";
    g.font = "700 30px Syncopate, sans-serif"; g.fillText("OKTAV", S / 2, S * 0.335);
    g.font = "58px 'Monsieur La Doulaise', cursive"; g.fillText("Automatic", S / 2, S * 0.7);
    g.font = "700 11px Syncopate, sans-serif"; g.fillText("SERIES 01", S / 2, S * 0.755);
  }, true);
  const dialBump = tex(S, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, S, S); g.fillStyle = "#fff"; for (let y = 0; y < S; y += cell) for (let x = 0; x < S; x += cell) g.fillRect(x + 3, y + 3, cell - 7, cell - 7); });
  const perlage = tex(512, (g, n) => { g.fillStyle = "#777"; g.fillRect(0, 0, n, n); for (let y = 0; y < n + 30; y += 26) for (let x = 0; x < n + 30; x += 26) { const r = g.createRadialGradient(x - 5, y - 5, 0, x, y, 19); r.addColorStop(0, "#d0d0d0"); r.addColorStop(0.6, "#6a6a6a"); r.addColorStop(1, "#9a9a9a"); g.fillStyle = r; g.beginPath(); g.arc(x, y, 19, 0, 7); g.fill(); } }, false, 3);
  const cotes = tex(512, (g, n) => { for (let x = 0; x < n; x += 40) { const l = g.createLinearGradient(x, 0, x + 40, 0); l.addColorStop(0, "#555"); l.addColorStop(0.5, "#d5d5d5"); l.addColorStop(1, "#555"); g.fillStyle = l; g.fillRect(x, 0, 40, n); } }, false, 2);
  const knurl = tex(256, (g, n) => { for (let x = 0; x < n; x += 8) { g.fillStyle = x % 16 ? "#444" : "#ddd"; g.fillRect(x, 0, 8, n); } }, false, 4);

  const STEEL = 0xcdd0d5;
  const polished = new THREE.MeshStandardMaterial({ transparent: true, color: STEEL, metalness: 1, roughness: 0.07 });
  const satin = new THREE.MeshStandardMaterial({ transparent: true, color: 0xc3c7cd, metalness: 1, roughness: 0.4, roughnessMap: brushed, bumpMap: brushed, bumpScale: 0.25 });
  const crownM = new THREE.MeshStandardMaterial({ transparent: true, color: STEEL, metalness: 1, roughness: 0.3, bumpMap: knurl, bumpScale: 2 });
  const rubber = new THREE.MeshStandardMaterial({ transparent: true, color: 0x07080a, metalness: 0, roughness: 0.65 });
  const dial = new THREE.MeshStandardMaterial({ transparent: true, map: dialMap, bumpMap: dialBump, bumpScale: 1.5, metalness: 0.45, roughness: 0.4, envMapIntensity: 0.55 });
  const flange = new THREE.MeshStandardMaterial({ transparent: true, color: 0x0b1840, metalness: 0.4, roughness: 0.45, side: THREE.DoubleSide });
  const lume = new THREE.MeshStandardMaterial({ transparent: true, color: 0xe9f2ec, metalness: 0, roughness: 0.55 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x000000, transparent: true, blending: THREE.AdditiveBlending, opacity: 0.35, roughness: 0, metalness: 0, clearcoat: 1, clearcoatRoughness: 0, ior: 1.5, envMapIntensity: 1.4, depthWrite: false });
  const plateM = new THREE.MeshStandardMaterial({ color: 0xc8ccd2, metalness: 1, roughness: 0.42, roughnessMap: perlage, bumpMap: perlage, bumpScale: 0.6 });
  const bridgeM = new THREE.MeshStandardMaterial({ color: 0xd3d6da, metalness: 1, roughness: 0.32, roughnessMap: cotes, bumpMap: cotes, bumpScale: 0.5 });
  const gilt = new THREE.MeshStandardMaterial({ color: 0xd9b46a, metalness: 1, roughness: 0.22 });
  const blued = new THREE.MeshStandardMaterial({ color: 0x1d2f7a, metalness: 1, roughness: 0.2 });
  const ruby = new THREE.MeshPhysicalMaterial({ color: 0xa3122f, metalness: 0, roughness: 0.04, clearcoat: 1 });
  const fading = [polished, satin, crownM, rubber, dial, flange, lume];

  const oct = (r) => { const s = new THREE.Shape(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i * Math.PI) / 4; s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } return s; };
  const ring = (s, r) => { const h = new THREE.Path(); h.absarc(0, 0, r, 0, Math.PI * 2, true); s.holes.push(h); return s; };
  const poly = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](x, y)); return s; };
  const ext = (shape, depth, bevel) => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 96 }).translate(0, 0, -depth / 2);
  const disc = (r, h, seg = 96) => new THREE.CylinderGeometry(r, r, h, seg).rotateX(Math.PI / 2);
  const M = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m; };
  const G = (...kids) => { const g = new THREE.Group(); kids.forEach((k) => g.add(k)); return g; };
  const many = (geo, mat, n, place) => {
    const im = new THREE.InstancedMesh(geo, mat, n); const t = new THREE.Object3D();
    for (let i = 0; i < n; i++) { t.position.set(0, 0, 0); t.rotation.set(0, 0, 0); t.scale.set(1, 1, 1); place(t, i); t.updateMatrix(); im.setMatrixAt(i, t.matrix); }
    return im;
  };
  const around = (n, r, z, off = Math.PI / 8) => (t, i) => { const a = off + (i * Math.PI * 2) / n; t.position.set(Math.cos(a) * r, Math.sin(a) * r, z); t.rotation.z = a; };

  const watch = new THREE.Group();
  scene.add(watch);
  const layers = [];
  const layer = (obj, z, out) => { obj.position.z = z; obj.userData = { z, out }; layers.push(obj); watch.add(obj); return obj; };

  const lug = ext(poly([[-1.05, 0], [1.05, 0], [0.9, 0.46], [-0.9, 0.46]]), 0.3, 0.035);
  const caseG = layer(G(
    M(ext(ring(oct(1.48), 1.1), 0.4, 0.045), [polished, satin]),
    M(lug, [polished, satin], 0, 1.12, -0.03),
    M(lug, [polished, satin], 0, -1.12, -0.03).rotateZ(Math.PI),
    M(new THREE.CylinderGeometry(0.085, 0.1, 0.12, 6).rotateZ(Math.PI / 2), polished, 1.42, 0, 0),
    M(new THREE.CylinderGeometry(0.15, 0.15, 0.17, 48).rotateZ(Math.PI / 2), crownM, 1.56, 0, 0),
    M(new THREE.CylinderGeometry(0.11, 0.15, 0.02, 48).rotateZ(Math.PI / 2), polished, 1.655, 0, 0),
  ), 0, 0);
  layer(M(ext(ring(oct(1.37), 1.1), 0.03, 0), rubber), 0.26, 1.35);
  const bezel = layer(G(
    M(ext(ring(oct(1.34), 1.05), 0.07, 0.05), [satin, polished]),
    many(new THREE.CylinderGeometry(0.058, 0.064, 0.035, 6).rotateX(Math.PI / 2), polished, 8, around(8, 1.19, 0.1)),
    many(new THREE.BoxGeometry(0.075, 0.012, 0.01), rubber, 8, around(8, 1.19, 0.12)),
  ), 0.33, 1.95);
  const dialG = layer(G(
    M(new THREE.CircleGeometry(1.0, 128), dial),
    M(new THREE.CylinderGeometry(1.05, 0.99, 0.1, 128, 1, true).rotateX(Math.PI / 2), flange, 0, 0, 0.05),
    many(new RoundedBoxGeometry(0.07, 0.22, 0.045, 2, 0.014), polished, 13, (t, i) => { const k = Math.max(0, i - 1), a = (k * Math.PI) / 6; t.position.set(Math.sin(a) * 0.76 + (i < 2 ? (i ? 0.05 : -0.05) : 0), Math.cos(a) * 0.76, 0.025); t.rotation.z = -a; }),
    many(new THREE.BoxGeometry(0.024, 0.15, 0.01), lume, 13, (t, i) => { const k = Math.max(0, i - 1), a = (k * Math.PI) / 6; t.position.set(Math.sin(a) * 0.76 + (i < 2 ? (i ? 0.05 : -0.05) : 0), Math.cos(a) * 0.76, 0.05); t.rotation.z = -a; }),
  ), 0.22, 0.6);
  const blade = (len, w, from) => poly([[-w / 2, from], [w / 2, from], [w * 0.42, len * 0.9], [0, len], [-w * 0.42, len * 0.9]]);
  const hand = (len, w, z, turn) => { const g = G(M(ext(blade(len, w, -0.12), 0.01, 0.008), polished), M(ext(blade(len * 0.8, w * 0.46, 0.12), 0.006, 0), lume, 0, 0, 0.012)); g.position.z = z; g.rotation.z = -turn * Math.PI * 2; return g; };
  const seconds = G(M(new THREE.BoxGeometry(0.012, 0.98, 0.006).translate(0, 0.33, 0), polished), M(disc(0.04, 0.006, 32), polished, 0, -0.15, 0));
  seconds.position.z = 0.115; seconds.rotation.z = -(35 / 60) * Math.PI * 2;
  const hands = layer(G(hand(0.5, 0.09, 0.07, 10.15 / 12), hand(0.78, 0.07, 0.09, 10 / 60), seconds, M(disc(0.032, 0.03, 32), polished, 0, 0, 0.125)), 0.2, 1.2);
  const crystal = layer(M(disc(1.07, 0.04), glass), 0.44, 2.7);

  const rounded = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.absarc(w / 2 - r, -h / 2 + r, r, -Math.PI / 2, 0); s.lineTo(w / 2, h / 2 - r); s.absarc(w / 2 - r, h / 2 - r, r, 0, Math.PI / 2); s.lineTo(-w / 2 + r, h / 2); s.absarc(-w / 2 + r, h / 2 - r, r, Math.PI / 2, Math.PI); s.lineTo(-w / 2, -h / 2 + r); s.absarc(-w / 2 + r, -h / 2 + r, r, Math.PI, Math.PI * 1.5); return s; };
  const gear = (r, x, y, n) => { const g = G(M(disc(r, 0.025, 64), gilt), many(new THREE.BoxGeometry(0.035, 0.045, 0.025), gilt, n, around(n, r, 0, 0))); g.position.set(x, y, -0.07); return g; };
  const gears = [gear(0.3, -0.38, 0.28, 30), gear(0.18, 0.22, 0.46, 20), gear(0.22, 0.36, -0.2, 24)];
  const spring = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => { const a = i * 0.42, r = 0.04 + i * 0.0026; return new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0); })), 120, 0.0035, 5);
  const balance = G(M(new THREE.TorusGeometry(0.24, 0.022, 12, 64), gilt), many(new THREE.BoxGeometry(0.47, 0.018, 0.012), gilt, 2, (t, i) => { t.rotation.z = i * Math.PI / 2; }), M(spring, blued, 0, 0, -0.025));
  balance.position.set(-0.34, -0.42, -0.1);
  const bridges = G(
    M(ext(rounded(1.15, 0.32, 0.15), 0.05, 0.012), [bridgeM, polished], 0.05, 0.58, -0.1).rotateZ(-0.15),
    M(ext(rounded(0.9, 0.3, 0.14), 0.05, 0.012), [bridgeM, polished], 0.45, 0.05, -0.1).rotateZ(1.2),
    M(ext(rounded(0.62, 0.2, 0.1), 0.05, 0.012), [bridgeM, polished], -0.18, -0.4, -0.13).rotateZ(0.6),
  );
  const pins = [[-0.38, 0.28], [0.22, 0.46], [0.36, -0.2], [-0.34, -0.42], [0.62, 0.42], [-0.05, 0.6]];
  const rotor = G(
    M(new THREE.CylinderGeometry(0.94, 0.94, 0.03, 96, 1, false, 0, Math.PI).rotateX(Math.PI / 2), bridgeM),
    M(new THREE.TorusGeometry(0.93, 0.03, 10, 96, Math.PI).rotateZ(Math.PI / 2), gilt),
    M(disc(0.1, 0.05, 48), polished),
  );
  rotor.position.z = -0.17;
  const mov = layer(G(
    M(disc(0.98, 0.08), plateM), ...gears, balance, bridges, rotor,
    many(new THREE.SphereGeometry(0.026, 16, 10), ruby, pins.length, (t, i) => t.position.set(pins[i][0], pins[i][1], -0.16)),
    many(disc(0.032, 0.015, 24), blued, 4, (t, i) => t.position.set([0.55, -0.42, 0.62, -0.02][i], [0.66, 0.5, -0.1, -0.52][i], -0.14)),
  ), -0.05, -1.1);
  layer(G(
    M(ext(ring(oct(1.3), 0.74), 0.06, 0.02), [polished, satin]),
    M(disc(0.75, 0.02), glass),
    many(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 6).rotateX(Math.PI / 2), polished, 8, around(8, 1.04, -0.04)),
  ), -0.29, -2.5);

  const rows = 9, R = 1.7;
  const at = (t, k, side, x, sc) => { const th = (k + 0.5) * 0.2; t.position.set(x * (1 - k * 0.022), side * R * Math.sin(th), -0.04 - R * (1 - Math.cos(th))); t.rotation.x = -side * th; t.scale.set(sc * (1 - k * 0.022), 1, 1); };
  const band = (side) => {
    const g = G(
      many(new RoundedBoxGeometry(0.44, 0.27, 0.22, 2, 0.05), polished, rows, (t, k) => at(t, k, side, 0, 1)),
      many(new RoundedBoxGeometry(0.42, 0.31, 0.27, 2, 0.04), satin, rows * 2, (t, i) => at(t, i % rows, side, i < rows ? -0.46 : 0.46, 1)),
    );
    watch.add(g);
    return g;
  };
  const bands = [band(1), band(-1)];

  const anchorAt = [[crystal, 0.62, 0.78, 0], [bezel, 1.1, -0.5, 0.1], [hands, 0.12, 0.62, 0.1], [dialG, -0.62, -0.62, 0], [caseG, -1.36, 0.42, 0], [mov, 0.62, -0.55, -0.1]];
  const anchors = anchorAt.map(([o, x, y, z]) => { const a = new THREE.Object3D(); a.position.set(x, y, z); o.add(a); return a; });

  const st = { renderer, scene, camera, width: canvas.clientWidth || 1, height: canvas.clientHeight || 1 };
  atmosphere(st, { top: 0x1a1d23, bottom: 0x040506, near: 40, far: 160 });
  ground(st, { at: -2.35, size: 30, opacity: 0.5, contact: 0.6 });
  post(st, { sat: 1.06, vignette: 0.24, grain: 0.02 });

  let wide = false, visible = true, w = 1, h = 1;
  const size = () => {
    w = canvas.clientWidth; h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    st.width = w; st.height = h; if (st.resize) st.resize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    wide = w >= 768;
    request();
  };
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) request(); }).observe(canvas);

  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a + (b - a) * t;
  const shot = { i: 0, rx: 0, ry: 0, x: 0, y: 0, cx: 0, cy: 0, cz: 15, tx: 0, ty: 0, env: 0, exp: 1, e: 0, iso: 0 };
  const film = (p) => {
    const s = shot, W = wide;
    s.e = 0; s.iso = 0; s.cx = 0; s.cy = 0; s.tx = 0; s.ty = 0; s.y = W ? 0 : 0.75;
    if (p < 0.2) {
      const t = p / 0.2; s.i = 0;
      s.ry = mix(-0.62, -0.28, t); s.rx = 0.16; s.x = W ? 1.2 : 0; s.cz = mix(W ? 15.5 : 21, W ? 14 : 19, t); s.env = mix(0, 0.45, t); s.exp = 1;
    } else if (p < 0.38) {
      const t = (p - 0.2) / 0.18; s.i = 1;
      s.ry = mix(0.32, 0.08, t); s.rx = mix(0.1, -0.02, t); s.x = 0; s.y = 0;
      s.cx = mix(-0.25, 0.35, t) - (W ? 0.95 : 0); s.cy = mix(0.55, 0.05, t) - (W ? 0 : 0.6); s.cz = W ? 4.6 : 5.6;
      s.tx = mix(-0.3, 0.25, t) - (W ? 1.45 : 0); s.ty = mix(0.4, 0, t) - (W ? 0 : 0.6); s.env = mix(1.7, 2.1, t); s.exp = 1.12;
    } else if (p < 0.6) {
      const t = (p - 0.38) / 0.22; s.i = 2;
      s.e = ss(0, 0.6, t); s.ry = mix(-0.25, -0.95, ss(0, 0.8, t)); s.rx = 0.26; s.x = W ? -0.35 : 0;
      s.cz = W ? 18.5 : 27; s.env = mix(0.9, 1.25, t); s.exp = 1.05;
    } else if (p < 0.8) {
      const t = (p - 0.6) / 0.2, k = ss(0, 0.5, t); s.i = 2;
      s.e = 1; s.iso = ss(0, 0.4, t); s.ry = mix(-0.95, Math.PI + 0.22, k); s.rx = mix(0.26, 0.08, k); s.x = mix(W ? -0.35 : 0, W ? 1.15 : 0, k);
      s.cz = mix(W ? 18.5 : 27, W ? 8 : 11, ss(0, 0.6, t)); s.env = mix(1.25, 0.35, k); s.exp = mix(1.05, 1.25, t);
    } else {
      const t = (p - 0.8) / 0.2; s.i = 3;
      s.ry = mix(-1.3, -0.55, t); s.rx = mix(-0.08, 0.16, t); s.x = W ? mix(0.6, 1.2, t) : 0;
      s.cy = mix(-1.5, 0, t); s.ty = mix(-0.3, 0, t); s.cz = mix(W ? 11 : 16, W ? 14.5 : 20, t); s.env = mix(5.1, 6.28, t); s.exp = 1;
    }
    return s;
  };

  let lastShot = -1, enter = document.querySelector(".s-intro:not(.is-out)") ? 0 : 1;
  const v = new THREE.Vector3();
  const pts = anchors.map((_, i) => ({ i, x: 0, y: 0 }));
  const order = pts.slice();
  draw = () => {
    if (!visible) return;
    const s = film(progress);
    if (s.i !== lastShot && lastShot !== -1) { cut.classList.remove("is-cut"); void cut.offsetWidth; cut.classList.add("is-cut"); }
    lastShot = s.i;
    const ent = 1 - (1 - enter) ** 3;
    watch.rotation.set(s.rx, s.ry - 1.4 * (1 - ent), 0);
    watch.position.set(s.x, s.y, 0);
    layers.forEach((o) => { o.position.z = o.userData.z + o.userData.out * s.e * (o === mov ? 1 - s.iso : 1); });
    bands.forEach((g, i) => { g.position.y = (i ? -1 : 1) * (1.58 + 1.0 * s.e); });
    fading.forEach((m) => { m.opacity = 1 - 0.94 * s.iso; m.depthWrite = s.iso < 0.5; });
    glass.opacity = 0.35 * (1 - s.iso);
    rotor.rotation.z = progress * 18;
    gears.forEach((g, i) => { g.rotation.z = progress * (i % 2 ? -26 : 17); });
    balance.rotation.z = Math.sin(progress * 160) * 1.1;
    scene.environmentRotation.y = s.env;
    key.position.set(Math.sin(s.env) * 6, 4 + Math.cos(s.env * 1.3) * 2, Math.cos(s.env) * 6);
    renderer.toneMappingExposure = s.exp * 0.74 * (0.35 + 0.65 * ent);
    camera.position.set(s.cx, s.cy, s.cz + 5 * (1 - ent) + 4 * (1 - (1 - opening) ** 3));
    camera.lookAt(s.tx, s.ty, 0);
    if (st.render) st.render(); else renderer.render(scene, camera);

    const show = s.e > 0.9 && s.iso < 0.05;
    root.classList.toggle("is-exploded", show);
    if (!show) return;
    pts.forEach((pt) => { anchors[pt.i].getWorldPosition(v).project(camera); pt.x = ((v.x + 1) / 2) * w; pt.y = ((1 - v.y) / 2) * h; });
    order.sort((a, b) => a.y - b.y);
    order.forEach((pt, k) => {
      const lx = wide ? w * 0.74 : pt.x, ly = wide ? h * (0.2 + k * 0.105) : pt.y;
      spots[pt.i].style.transform = `translate(${lx}px, ${ly}px)`;
      const [ln, dot] = marks[pt.i].children;
      ln.setAttribute("x1", pt.x); ln.setAttribute("y1", pt.y); ln.setAttribute("x2", lx); ln.setAttribute("y2", ly);
      dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
    });
  };

  document.addEventListener("intro:done", () => {
    const t0 = performance.now();
    const step = (now) => { enter = Math.min(1, (now - t0) / 1800); draw(); if (enter < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, { once: true });

  size();
  draw();
  screens(st, watch, {
    materials: { dial, flange, satin },
    colourways: { midnight: { dial: 0x232c4a, flange: 0x070b1c }, glacier: { dial: 0xd6d0e6, flange: 0x6f6b8c, satin: 0xdadce3 } },
    angles: { "three-quarter": { rot: [0.12, -0.55, 0], zoom: 1.02, light: 0.9 }, front: { rot: [0, 0, 0], zoom: 0.9, light: 0.5 }, head: { rot: [0.08, -0.32, 0], zoom: 0.92, light: 0.7 }, "macro-case": { rot: [0.22, -0.9, 0.05], zoom: 0.46, light: 1.2, aim: [-0.14, 0.06] }, "macro-dial": { rot: [0, -0.08, 0], zoom: 0.3, light: 0.5, aim: [0.1, 0.12] }, "macro-bracelet": { rot: [0.18, -0.4, 0], zoom: 0.42, light: 0.9, aim: [0.04, 0.46] }, side: { rot: [0.05, -1.25, 0], zoom: 0.9, light: 1.4 } },
    variants: { head: (on) => bands.forEach((b) => { b.visible = !on; }) },
    light: { relight: (a) => { scene.environmentRotation.y = a * 3; key.position.set(Math.sin(a * 3) * 6, 5, Math.cos(a * 3) * 6); } },
  });
  canvas.classList.add("is-live");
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

- Fixed (hero): removed 3 size, offset or spacing declaration(s) from [data-accent]; the page aligns the accent face from measured font metrics
- Fixed (hero): mapped 1 hard-coded colour(s) to the nearest design token
- **Check** (hero): function start is 268 lines; split the scene into named functions of 30 lines or fewer (for example layout(), makeCaps(), direct())
- **Check** (hero): projects labels itself; use callouts() so labels and leader lines stay outside the product
- Fixed (how): removed 2 size, offset or spacing declaration(s) from [data-accent]; the page aligns the accent face from measured font metrics

## Keep building

Paste this line into your next request to keep the same palette, type and stack:

```text
druve-project {"v":1,"title":"Oktav","palette":"obsidian-steel","fonts":"horology","stack":"html","accent":null}
```

Nothing was run or previewed. Open the page and look at it in both themes before shipping.
