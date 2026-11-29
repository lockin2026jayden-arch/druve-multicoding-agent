# Keyform

Built 5 of 5 section(s) in 5 model call(s).

## Design decisions

- **What:** landing page, bold register, single HTML file
- **Palette:** obsidian, brushed steel and pale silver (light and dark)
- **Type:** Syncopate for headings, Manrope for text, Monsieur La Doulaise mixed into headings
- **Scroll:** smooth scrolling with Lenis and GSAP ScrollTrigger (reveals, parallax, pinning, scroll-scrubbed sequences, scroll-feel zones, slide-up pages)
- **Depth:** WebGL scene in the hero section, studio-lit, with a static SVG fallback
- **Intro:** a blueprint drawing of the subject draws itself while the page loads, then slides away
- **Opening:** the 3D screen opens onto the next section as a "doors-y" portal, with the scene moving out of the way
- **Exploded view:** requested, so the scene must burst into labelled, individually detailed parts
- **Interaction:** cursor ring plus hover moments (trail, reveal, tilt, magnet, lift); touch and keyboard see everything
- **Sections:** intro → hero → features → how → cta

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
  --measure: 62ch; --container: 72rem;
}

*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
[data-theme="light"] { color-scheme: light; } [data-theme="dark"] { color-scheme: dark; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 400 var(--step-0)/1.6 var(--font-body); -webkit-font-smoothing: antialiased; transition: background var(--dur-2) var(--ease), color var(--dur-2) var(--ease); }
h1, h2, h3, h4 { font-family: var(--font-display); font-weight: var(--display-weight); line-height: 1.1; letter-spacing: var(--display-tracking); text-transform: var(--display-case); margin: 0 0 var(--space-4); text-wrap: balance; }
p { margin: 0 0 var(--space-4); max-width: var(--measure); text-wrap: pretty; }
a { color: inherit; text-underline-offset: 0.2em; }
img, svg { max-width: 100%; display: block; }
button, input, select, textarea { font: inherit; color: inherit; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
::selection { background: var(--accent); color: var(--accent-ink); }
.wrap { width: min(100% - 2 * var(--space-5), var(--container)); margin-inline: auto; }
.theme-toggle { position: fixed; right: var(--space-4); bottom: var(--space-4); z-index: 50; display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--radius-pill); border: 1px solid var(--line); background: var(--surface); color: var(--ink); cursor: pointer; }
.motion [data-reveal] { transition: opacity var(--dur-3) var(--ease), transform var(--dur-3) var(--ease), clip-path var(--dur-3) var(--ease); }
.motion [data-reveal]:not(.is-in) { opacity: 0; transform: translateY(24px); }
.motion [data-reveal="mask"]:not(.is-in) { opacity: 1; transform: translateY(100%); clip-path: inset(0 0 100% 0); }
[data-accent] { font-family: var(--font-accent); font-weight: 400; font-style: normal; text-transform: none; letter-spacing: 0; font-size: calc(1em * var(--accent-scale, 1.2)); line-height: 0; white-space: nowrap; padding-inline: 0.06em; }
[data-hover] { position: relative; }
[data-hover="tilt"] { transform: perspective(60rem) rotateX(calc(var(--py, 0) * -7deg)) rotateY(calc(var(--px, 0) * 9deg)); transition: transform var(--dur-1) var(--ease); }
[data-hover="magnet"] { transition: translate var(--dur-1) var(--ease); }
.hover-trail { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.hover-dot { position: absolute; width: 0.9rem; height: 0.9rem; margin: -0.45rem 0 0 -0.45rem; border-radius: 50%; background: var(--accent); opacity: 0.75; animation: hover-dot 0.8s var(--ease) forwards; }
@keyframes hover-dot { to { opacity: 0; transform: scale(0.15) translateY(0.75rem); } }
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  [data-hover="reveal"] > [data-hover-layer] { position: absolute; inset: 0; pointer-events: none; opacity: 0; -webkit-mask-image: radial-gradient(circle 9rem at var(--mx, 50%) var(--my, 50%), #000 55%, transparent); mask-image: radial-gradient(circle 9rem at var(--mx, 50%) var(--my, 50%), #000 55%, transparent); transition: opacity var(--dur-2) var(--ease); }
  [data-hover="reveal"].is-hover > [data-hover-layer] { opacity: 1; }
  [data-hover="lift"] [data-hover-show] { opacity: 0; transform: translateY(0.75rem); transition: opacity var(--dur-2) var(--ease), transform var(--dur-2) var(--ease); }
  [data-hover="lift"].is-hover [data-hover-show], [data-hover="lift"]:focus-within [data-hover-show] { opacity: 1; transform: none; }
  [data-hover="lift"] [data-hover-show]:nth-child(2) { transition-delay: 60ms; } [data-hover="lift"] [data-hover-show]:nth-child(3) { transition-delay: 120ms; }
}
.scene-cut { position: absolute; inset: 0; z-index: 2; background: var(--bg); opacity: 0; pointer-events: none; } .scene-cut.is-cut { animation: scene-cut 380ms cubic-bezier(0.3, 0, 0.2, 1); } @keyframes scene-cut { 0%, 30% { opacity: 1; } 100% { opacity: 0; } }
.cursor-ring { position: fixed; left: -0.6rem; top: -0.6rem; z-index: 120; width: 1.2rem; height: 1.2rem; border: 1px solid var(--accent); border-radius: 50%; pointer-events: none; transform: translate3d(-100px, -100px, 0); transition: scale var(--dur-2) var(--ease), background var(--dur-2) var(--ease), opacity var(--dur-2) var(--ease); }
.cursor-ring.is-link { scale: 1.9; } .cursor-ring.is-on { scale: 2.6; background: color-mix(in srgb, var(--accent) 14%, transparent); }
[data-portal="doors-x"].is-opening > [data-stage] { -webkit-mask-image: linear-gradient(90deg, #000 calc(50% - var(--open) * 50%), transparent calc(50% - var(--open) * 50%), transparent calc(50% + var(--open) * 50%), #000 calc(50% + var(--open) * 50%)); mask-image: linear-gradient(90deg, #000 calc(50% - var(--open) * 50%), transparent calc(50% - var(--open) * 50%), transparent calc(50% + var(--open) * 50%), #000 calc(50% + var(--open) * 50%)); }
[data-portal="doors-y"].is-opening > [data-stage] { -webkit-mask-image: linear-gradient(180deg, #000 calc(50% - var(--open) * 50%), transparent calc(50% - var(--open) * 50%), transparent calc(50% + var(--open) * 50%), #000 calc(50% + var(--open) * 50%)); mask-image: linear-gradient(180deg, #000 calc(50% - var(--open) * 50%), transparent calc(50% - var(--open) * 50%), transparent calc(50% + var(--open) * 50%), #000 calc(50% + var(--open) * 50%)); }
[data-portal="iris"].is-opening > [data-stage] { -webkit-mask-image: radial-gradient(circle at 50% 50%, transparent calc(var(--open) * 100%), #000 calc(var(--open) * 100% + 1px)); mask-image: radial-gradient(circle at 50% 50%, transparent calc(var(--open) * 100%), #000 calc(var(--open) * 100% + 1px)); }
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
.s-hero__stage { position: sticky; top: 0; height: 100vh; overflow: hidden; background: radial-gradient(70% 60% at 62% 50%, color-mix(in oklab, var(--surface) 80%, var(--accent) 8%), var(--bg) 78%); }
.s-hero__canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 1.2s var(--ease); }
.s-hero__canvas.is-live { opacity: 1; }
.s-hero__fallback { position: absolute; inset: 0; margin: auto; width: min(80vw, 34rem); height: auto; color: var(--muted); transition: opacity var(--dur-3) var(--ease); }
.s-hero__canvas.is-live ~ .s-hero__fallback { opacity: 0; }
.s-hero__lines { position: absolute; inset: 0; width: 100%; height: 100%; display: none; color: var(--muted); }
.s-hero__lines line { stroke: currentColor; }
.s-hero__lines circle { fill: var(--bg); stroke: var(--ink); }
.s-hero__spots span { position: absolute; left: 0; top: 0; margin: -0.75em 0 0 0.6rem; font-size: var(--step--1); letter-spacing: 0.14em; text-transform: uppercase; white-space: nowrap; }
.s-hero__spots b { font-weight: 400; color: var(--muted); }
.s-hero__spots, .s-hero__lines { opacity: 0; transition: opacity var(--dur-3) var(--ease); }
.s-hero.is-exploded .s-hero__spots, .s-hero.is-exploded .s-hero__lines { opacity: 1; }
.s-hero__chapter { position: absolute; inset: auto var(--space-5) var(--space-7); opacity: 0; transform: translateY(1.5rem); transition: opacity var(--dur-3) var(--ease), transform var(--dur-3) var(--ease); pointer-events: none; }
.s-hero__chapter.is-active { opacity: 1; transform: none; pointer-events: auto; }
.s-hero__chapter h1, .s-hero__chapter h2 { font-size: var(--step-3); max-width: 13ch; }
.s-hero__chapter p { color: var(--muted); max-width: 32ch; }
.s-hero__kicker { font-size: var(--step--1); letter-spacing: 0.24em; text-transform: uppercase; }
@media (min-width: 48rem) {
  .s-hero__lines { display: block; }
  .s-hero__chapter { inset: 50% auto auto max(var(--space-6), calc((100vw - var(--container)) / 2)); width: 30rem; translate: 0 -50%; }
  .s-hero__chapter--low { inset: auto auto var(--space-7) max(var(--space-6), calc((100vw - var(--container)) / 2)); translate: none; }
}
@media (prefers-reduced-motion: reduce) {
  .s-hero { height: auto; }
  .s-hero__stage { position: relative; height: auto; padding: var(--space-8) var(--space-5); display: grid; gap: var(--space-6); }
  .s-hero__fallback, .s-hero__chapter, .s-hero__chapter--low { position: relative; inset: auto; translate: none; opacity: 1; transform: none; }
  .s-hero__spots, .s-hero__lines, .s-hero__canvas { display: none; }
}

.s-features { padding-block: var(--space-8); background: var(--bg); }
.s-features__kicker { font-size: var(--step--1); letter-spacing: 0.24em; text-transform: uppercase; color: var(--muted); }
.s-features h2 { font-size: var(--step-3); max-width: 16ch; }
.s-features [data-accent] { color: var(--accent); }
.s-features__grid { list-style: none; padding: 0; margin: var(--space-7) 0; display: grid; gap: var(--space-5); }
.s-features__tile { padding: var(--space-6) var(--space-5); background: var(--surface); border: 1px solid var(--line); min-height: 14rem; overflow: hidden; }
.s-features__tile h3 { font-size: var(--step-1); }
.s-features__tile p { color: var(--muted); }
.s-features__plan { background: linear-gradient(var(--accent) 1px, transparent 1px) 0 0 / 1.5rem 1.5rem, linear-gradient(90deg, var(--accent) 1px, transparent 1px) 0 0 / 1.5rem 1.5rem; }
.s-features__cta { display: inline-block; padding: var(--space-3) var(--space-6); background: var(--accent); color: var(--accent-ink); text-decoration: none; letter-spacing: 0.16em; text-transform: uppercase; font-size: var(--step--1); }
@media (min-width: 48rem) { .s-features__grid { grid-template-columns: repeat(3, 1fr); } }

.s-how { padding-block: var(--space-8); background: var(--surface); }
.s-how h2 { font-size: var(--step-3); max-width: 18ch; }
.s-how [data-accent] { color: var(--accent); }
.s-how__steps { list-style: none; padding: 0; margin: var(--space-7) 0 0; display: grid; gap: var(--space-5); }
.s-how__steps span { color: var(--accent); font-size: var(--step--1); letter-spacing: 0.2em; }
.s-how__steps p { color: var(--muted); }
@media (min-width: 48rem) { .s-how__steps { grid-template-columns: repeat(3, 1fr); } }

.s-cta { padding-block: var(--space-8) var(--space-6); background: var(--bg); }
.s-cta__inner { display: grid; justify-items: center; gap: var(--space-6); text-align: center; }
.s-cta h2 { font-size: var(--step-4); }
.s-cta [data-accent] { color: var(--accent); }
.s-cta__btn { display: grid; place-items: center; width: min(100%, 24rem); height: 9rem; border: 1px solid var(--line); text-decoration: none; letter-spacing: 0.2em; text-transform: uppercase; font-size: var(--step--1); background: var(--surface); }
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
    <text x="160" y="176" font-size="7" fill="currentColor" stroke="none" text-anchor="middle">40% LAYOUT / 1:2</text>
    <text x="287" y="35" font-size="7" fill="currentColor" stroke="none">KNOB</text>
  </svg>
</div>

<header class="s-hero" data-portal="doors-y" data-feel="heavy">
  <div class="s-hero__stage" data-stage>
    <canvas class="s-hero__canvas" data-scene aria-hidden="true"></canvas>
    <svg class="s-hero__fallback" viewBox="0 0 320 140" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" role="img" aria-label="The Keyform keyboard: an aluminium case holding four rows of keys and a knob">
      <path d="M20 20c0-6 4-10 10-10h260c6 0 10 4 10 10v100c0 6-4 10-10 10H30c-6 0-10-4-10-10z"/>
      <path d="M36 28h220M36 54h220M36 80h220M36 106h220" stroke-dasharray="18 6"/>
      <circle cx="276" cy="36" r="10"/>
    </svg>
    <svg class="s-hero__lines" aria-hidden="true"><g><line/><circle r="3"/></g><g><line/><circle r="3"/></g><g><line/><circle r="3"/></g><g><line/><circle r="3"/></g><g><line/><circle r="3"/></g></svg>
    <div class="s-hero__spots" aria-hidden="true">
      <span><b>[01]</b> Doubleshot keycaps</span><span><b>[02]</b> Lubed linear switches</span><span><b>[03]</b> Brass plate</span><span><b>[04]</b> Hot-swap PCB</span><span><b>[05]</b> Milled aluminium case</span>
    </div>
    <div class="s-hero__chapter" data-at="-1,0.2"><p class="s-hero__kicker">[ Keyform 40 ]</p><h1>Forty keys, nothing <span data-accent>missing</span></h1><p>A compact board milled from one block of aluminium. Scroll to take it apart.</p></div>
    <div class="s-hero__chapter" data-at="0.23,0.4"><p class="s-hero__kicker">[ 01 ] Keycaps</p><h2>Legends that never <span data-accent>fade</span></h2><p>Two plastics moulded together, so the letters go all the way through.</p></div>
    <div class="s-hero__chapter s-hero__chapter--low" data-at="0.43,0.72"><p class="s-hero__kicker">[ 02 ] Exploded</p><h2>Five layers, all <span data-accent>serviceable</span></h2></div>
  </div>
</header>

<section class="s-features" id="craft">
  <div class="wrap">
    <p class="s-features__kicker" data-reveal>[ Method ]</p>
    <h2 data-reveal="mask">Built to be <span data-accent>opened</span></h2>
    <ul class="s-features__grid">
      <li class="s-features__tile" data-hover="tilt"><h3>Gasket mount</h3><p>The plate floats on silicone, so every key lands soft.</p></li>
      <li class="s-features__tile" data-hover="reveal"><div class="s-features__plan" data-hover-layer></div><h3>Hot-swap</h3><p>Pull any switch with your fingers; no solder.</p></li>
      <li class="s-features__tile" data-hover="lift"><h3>Firmware</h3><p>Remap any key in a browser tab.</p><p data-hover-show>Layers, macros and the knob, all yours.</p><a data-hover-show href="#how">See how it works</a></li>
    </ul>
    <a class="s-features__cta" href="#how" data-hover="magnet">Reserve one</a>
  </div>
</section>

<section class="s-how" id="how" data-slide>
  <div class="wrap">
    <h2 data-reveal="mask">From box to <span data-accent>desk</span></h2>
    <ol class="s-how__steps">
      <li data-reveal><span>01</span><h3>Unbox</h3><p>Plug in the braided cable.</p></li>
      <li data-reveal><span>02</span><h3>Tune</h3><p>Swap switches to taste.</p></li>
      <li data-reveal><span>03</span><h3>Type</h3><p>It just works.</p></li>
    </ol>
  </div>
</section>

<section class="s-cta" id="register">
  <div class="wrap s-cta__inner">
    <h2 data-reveal="mask">Hold <span data-accent>one</span></h2>
    <a class="s-cta__btn" href="#top" data-hover="trail">Reserve a board</a>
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
  var frame = function () { shown = Math.min(target, shown + Math.max(0.4, (target - shown) * 0.08)); count.textContent = String(Math.round(shown)).padStart(3, "0"); if (shown >= 100) leave(); else if (!out) requestAnimationFrame(frame); };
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
  gsap.registerPlugin(ST);
  var lenis = new libs.Lenis();
  lenis.on("scroll", ST.update);
  var tick = function (t) { lenis.raf(t * 1000); };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  if (intro) { lenis.stop(); gate(function () { lenis.start(); ST.refresh(); }); }
  gate(function () { els.forEach(function (el) { var onScreen = el.getBoundingClientRect().top < window.innerHeight; var mask = el.getAttribute("data-reveal") === "mask"; gsap.fromTo(el, mask ? { yPercent: 100, clipPath: "inset(0% 0% 100% 0%)" } : { y: 28, opacity: 0 }, { yPercent: 0, y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: mask ? 1.1 : 0.9, ease: mask ? "expo.out" : "power3.out", scrollTrigger: { trigger: el, start: onScreen ? "top bottom" : "top 85%", once: true } }); }); });
  document.querySelectorAll("[data-parallax]").forEach(function (el) { var s = parseFloat(el.getAttribute("data-parallax")) || 0.2; gsap.to(el, { yPercent: -s * 100, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }); });
  document.querySelectorAll("[data-pin]").forEach(function (el) { ST.create({ trigger: el, start: "top top", end: "+=100%", pin: true }); });
  var smooth = function (t) { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  document.querySelectorAll("[data-portal]").forEach(function (el) { var stage = el.querySelector("[data-stage]"), next = el.nextElementSibling; if (!stage) return; stage.style.zIndex = 3; if (next) { next.style.position = "relative"; next.style.zIndex = 1; var pull = function () { next.style.marginTop = "-" + window.innerHeight + "px"; }; pull(); window.addEventListener("resize", pull); } });
  document.querySelectorAll("[data-scrub], [data-portal]").forEach(function (el) { var portal = el.hasAttribute("data-portal"), from = parseFloat(el.getAttribute("data-portal-from")) || 0.72, stage = portal ? el.querySelector("[data-stage]") : null, next = portal ? el.nextElementSibling : null; var put = function (p) { el.style.setProperty("--progress", p.toFixed(4)); el.dispatchEvent(new CustomEvent("scrub", { detail: p })); if (!portal) return; var o = smooth((p - from) / (1 - from)); el.style.setProperty("--open", o.toFixed(4)); el.classList.toggle("is-opening", o > 0.001); if (stage) { stage.style.pointerEvents = o > 0.02 ? "none" : ""; stage.style.visibility = o > 0.999 ? "hidden" : ""; } if (next && stage) next.style.translate = o > 0 ? "0 " + (-(1 - p) * (el.offsetHeight - window.innerHeight)).toFixed(1) + "px" : ""; el.dispatchEvent(new CustomEvent("portal", { detail: o })); }; var st = ST.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: function (self) { put(self.progress); } }); put(st.progress); });
  var feel = { heavy: 0.045, quick: 0.2 };
  document.querySelectorAll("[data-feel]").forEach(function (el) { var l = feel[el.getAttribute("data-feel")]; if (l) ST.create({ trigger: el, start: "top 55%", end: "bottom 45%", onToggle: function (self) { lenis.options.lerp = self.isActive ? l : 0.1; } }); });
  var layer = 2;
  document.querySelectorAll("[data-slide]").forEach(function (el) { var prev = el.previousElementSibling; if (prev && prev.hasAttribute("data-portal")) return; el.style.zIndex = layer++; gsap.fromTo(el, { y: "12vh" }, { y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: true } }); if (!prev) return; var chrome = Array.prototype.some.call(prev.querySelectorAll("*"), function (n) { return getComputedStyle(n).position === "fixed"; }); if (chrome) return; var stick = function () { prev.style.top = (window.innerHeight - prev.offsetHeight) + "px"; }; prev.classList.add("is-under"); stick(); window.addEventListener("resize", stick); ST.create({ trigger: el, start: "top top", onEnter: function () { prev.style.visibility = "hidden"; }, onLeaveBack: function () { prev.style.visibility = ""; } }); var shade = document.createElement("div"); shade.className = "slide-shade"; prev.appendChild(shade); gsap.fromTo(shade, { opacity: 0 }, { opacity: 0.65, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } }); });
  var atEnd = function () { if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) { gsap.to(els, { yPercent: 0, y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.out", overwrite: "auto" }); window.removeEventListener("scroll", atEnd); } };
  window.addEventListener("scroll", atEnd, { passive: true });
  atEnd();
  return function () { window.removeEventListener("scroll", atEnd); gsap.ticker.remove(tick); ST.getAll().forEach(function (t) { t.kill(); }); lenis.destroy(); };
}
function initHover() {
  var none = function () {};
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return none;
  var root = document.documentElement, ring = document.createElement("div"), cur = null, kind = "", mx = -100, my = -100, rx = -100, ry = -100, run = 0, dotAt = 0;
  ring.className = "cursor-ring"; ring.setAttribute("aria-hidden", "true"); document.body.appendChild(ring); root.classList.add("has-cursor");
  var loop = function () { rx += (mx - rx) * 0.22; ry += (my - ry) * 0.22; ring.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)"; run = Math.abs(mx - rx) + Math.abs(my - ry) > 0.2 ? requestAnimationFrame(loop) : 0; };
  var leave = function () { if (!cur) return; cur.classList.remove("is-hover"); cur.style.removeProperty("--px"); cur.style.removeProperty("--py"); cur.style.removeProperty("translate"); cur.dispatchEvent(new CustomEvent("hover", { detail: false })); cur = null; ring.classList.remove("is-on"); };
  var enter = function (el) { cur = el; kind = el.getAttribute("data-hover"); el.classList.add("is-hover"); ring.classList.add("is-on"); if (kind === "trail" && !el.querySelector(".hover-trail")) { var l = document.createElement("span"); l.className = "hover-trail"; l.setAttribute("aria-hidden", "true"); el.appendChild(l); } el.dispatchEvent(new CustomEvent("hover", { detail: true })); };
  var move = function (e) {
    mx = e.clientX; my = e.clientY; if (!run) run = requestAnimationFrame(loop);
    var t = e.target && e.target.closest ? e.target.closest("[data-hover]") : null;
    if (t !== cur) { leave(); if (t) enter(t); }
    if (!cur) { ring.classList.toggle("is-link", !!(e.target && e.target.closest && e.target.closest("a, button, summary, input, label"))); return; }
    var b = cur.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, px = (x / b.width) * 2 - 1, py = (y / b.height) * 2 - 1;
    cur.style.setProperty("--mx", x + "px"); cur.style.setProperty("--my", y + "px"); cur.style.setProperty("--px", px.toFixed(3)); cur.style.setProperty("--py", py.toFixed(3));
    if (kind === "magnet") cur.style.translate = (px * 10).toFixed(1) + "px " + (py * 8).toFixed(1) + "px";
    if (kind === "trail" && e.timeStamp - dotAt > 30) { dotAt = e.timeStamp; var l = cur.querySelector(".hover-trail"), d = document.createElement("i"); d.className = "hover-dot"; d.style.left = x + "px"; d.style.top = y + "px"; d.addEventListener("animationend", function () { if (d.parentNode) d.parentNode.removeChild(d); }); l.appendChild(d); while (l.childNodes.length > 40) l.removeChild(l.firstChild); }
  };
  var out = function (e) { if (!e.relatedTarget) { leave(); ring.style.opacity = "0"; } };
  var back = function () { ring.style.opacity = ""; };
  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerout", out);
  document.addEventListener("pointerover", back);
  return function () { document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", out); document.removeEventListener("pointerover", back); if (run) cancelAnimationFrame(run); leave(); if (ring.parentNode) ring.parentNode.removeChild(ring); root.classList.remove("has-cursor"); };
}
initMotion({ gsap: window.gsap, ScrollTrigger: window.ScrollTrigger, Lenis: window.Lenis });
initHover();
</script>
<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/", "druve/scene-kit": "data:text/javascript,%2F%2F%20Druve%20scene%20kit%3A%20the%20parts%20of%20a%20photographed-looking%2C%20scroll-driven%203D%0A%2F%2F%20scene%20that%20never%20change%20between%20products%2C%20so%20section%20code%20only%20describes%0A%2F%2F%20the%20object.%20Plain%20three.js%3B%20works%20in%20any%20stack.%0Aimport%20*%20as%20THREE%20from%20%22three%22%3B%0Aimport%20%7B%20RoundedBoxGeometry%20%7D%20from%20%22three%2Faddons%2Fgeometries%2FRoundedBoxGeometry.js%22%3B%0A%0Aexport%20%7B%20THREE%20%7D%3B%0A%0Aexport%20const%20ease%20%3D%20%7B%0A%20%20clamp%3A%20(x%2C%20a%20%3D%200%2C%20b%20%3D%201)%20%3D%3E%20Math.min(b%2C%20Math.max(a%2C%20x))%2C%0A%20%20mix%3A%20(a%2C%20b%2C%20t)%20%3D%3E%20a%20%2B%20(b%20-%20a)%20*%20t%2C%0A%20%20smooth%3A%20(a%2C%20b%2C%20x)%20%3D%3E%20%7B%20const%20t%20%3D%20Math.min(1%2C%20Math.max(0%2C%20(x%20-%20a)%20%2F%20(b%20-%20a)))%3B%20return%20t%20*%20t%20*%20(3%20-%202%20*%20t)%3B%20%7D%2C%0A%20%20out3%3A%20(t)%20%3D%3E%201%20-%20(1%20-%20t)%20**%203%2C%0A%7D%3B%0A%0A%2F%2F%20Renderer%2C%20camera%20and%20render-on-demand.%20null%20when%20motion%20is%20reduced%20or%0A%2F%2F%20WebGL%20is%20missing%2C%20so%20the%20caller%20keeps%20its%20static%20fallback.%0Aexport%20function%20stage(canvas%2C%20%7B%20fov%20%3D%2024%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20if%20(matchMedia(%22(prefers-reduced-motion%3A%20reduce)%22).matches)%20return%20null%3B%0A%20%20let%20renderer%3B%0A%20%20try%20%7B%20renderer%20%3D%20new%20THREE.WebGLRenderer(%7B%20canvas%2C%20antialias%3A%20true%2C%20alpha%3A%20true%20%7D)%3B%20%7D%20catch%20(err)%20%7B%20return%20null%3B%20%7D%0A%20%20renderer.setPixelRatio(Math.min(devicePixelRatio%2C%202))%3B%0A%20%20renderer.toneMapping%20%3D%20THREE.ACESFilmicToneMapping%3B%0A%20%20const%20st%20%3D%20%7B%20canvas%2C%20renderer%2C%20scene%3A%20new%20THREE.Scene()%2C%20camera%3A%20new%20THREE.PerspectiveCamera(fov%2C%201%2C%200.1%2C%20200)%2C%20width%3A%201%2C%20height%3A%201%2C%20wide%3A%20false%2C%20visible%3A%20true%2C%20draw()%20%7B%7D%2C%20after()%20%7B%7D%20%7D%3B%0A%20%20let%20queued%20%3D%20false%3B%0A%20%20st.frame%20%3D%20()%20%3D%3E%20%7B%20st.draw()%3B%20st.camera.updateMatrixWorld()%3B%20renderer.render(st.scene%2C%20st.camera)%3B%20st.after()%3B%20%7D%3B%0A%20%20st.request%20%3D%20()%20%3D%3E%20%7B%20if%20(queued%20%7C%7C%20!st.visible)%20return%3B%20queued%20%3D%20true%3B%20requestAnimationFrame(()%20%3D%3E%20%7B%20queued%20%3D%20false%3B%20st.frame()%3B%20%7D)%3B%20%7D%3B%0A%20%20const%20size%20%3D%20()%20%3D%3E%20%7B%0A%20%20%20%20st.width%20%3D%20canvas.clientWidth%20%7C%7C%201%3B%20st.height%20%3D%20canvas.clientHeight%20%7C%7C%201%3B%0A%20%20%20%20renderer.setSize(st.width%2C%20st.height%2C%20false)%3B%0A%20%20%20%20st.camera.aspect%20%3D%20st.width%20%2F%20st.height%3B%20st.camera.updateProjectionMatrix()%3B%0A%20%20%20%20st.wide%20%3D%20st.width%20%3E%3D%20768%3B%20st.request()%3B%0A%20%20%7D%3B%0A%20%20new%20ResizeObserver(size).observe(canvas)%3B%0A%20%20new%20IntersectionObserver((%5Be%5D)%20%3D%3E%20%7B%20st.visible%20%3D%20e.isIntersecting%3B%20st.request()%3B%20%7D).observe(canvas)%3B%0A%20%20size()%3B%0A%20%20return%20st%3B%0A%7D%0A%0A%2F%2F%20A%20dark%20room%20of%20emissive%20softboxes%20baked%20into%20the%20environment%2C%20plus%20a%20key%0A%2F%2F%20light.%20Includes%20a%20front%20card%20and%20a%20back%20wall%2C%20so%20faces%20turned%20toward%20or%0A%2F%2F%20away%20from%20the%20camera%20still%20catch%20light.%20relight()%20turns%20it%20between%20shots.%0Aconst%20SOFTBOXES%20%3D%20%5B%5B12%2C%202.4%2C%200%2C%209%2C%201%2C%203.4%5D%2C%20%5B2.4%2C%2010%2C%20-8%2C%201%2C%204%2C%205.5%5D%2C%20%5B0.7%2C%2010%2C%208%2C%200%2C%20-3%2C%208%5D%2C%20%5B7%2C%201%2C%202%2C%20-7%2C%205%2C%200.7%5D%2C%20%5B2.5%2C%202.5%2C%206%2C%205%2C%206%2C%201.8%5D%2C%20%5B9%2C%204%2C%200%2C%202%2C%2011%2C%201.1%5D%2C%20%5B14%2C%208%2C%200%2C%200%2C%20-10%2C%200.8%5D%2C%20%5B4%2C%2010%2C%20-9%2C%200%2C%20-5%2C%202.2%5D%5D%3B%0Aexport%20function%20studio(st%2C%20%7B%20boxes%20%3D%20SOFTBOXES%2C%20key%20%3D%201.3%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20room%20%3D%20new%20THREE.Scene()%3B%0A%20%20room.background%20%3D%20new%20THREE.Color(0x030405)%3B%0A%20%20for%20(const%20%5Bw%2C%20h%2C%20x%2C%20y%2C%20z%2C%20k%5D%20of%20boxes)%20%7B%0A%20%20%20%20const%20m%20%3D%20new%20THREE.Mesh(new%20THREE.PlaneGeometry(w%2C%20h)%2C%20new%20THREE.MeshBasicMaterial(%7B%20color%3A%20new%20THREE.Color(k%2C%20k%2C%20k%20*%201.05)%2C%20side%3A%20THREE.DoubleSide%2C%20toneMapped%3A%20false%20%7D))%3B%0A%20%20%20%20m.position.set(x%2C%20y%2C%20z)%3B%20m.lookAt(0%2C%200%2C%200)%3B%20room.add(m)%3B%0A%20%20%7D%0A%20%20const%20pm%20%3D%20new%20THREE.PMREMGenerator(st.renderer)%3B%0A%20%20st.scene.environment%20%3D%20pm.fromScene(room%2C%200.015).texture%3B%0A%20%20pm.dispose()%3B%0A%20%20const%20light%20%3D%20new%20THREE.DirectionalLight(0xffffff%2C%20key)%3B%0A%20%20st.scene.add(light)%3B%0A%20%20const%20relight%20%3D%20(angle%20%3D%200%2C%20exposure%20%3D%201)%20%3D%3E%20%7B%0A%20%20%20%20st.scene.environmentRotation.y%20%3D%20angle%3B%0A%20%20%20%20light.position.set(Math.sin(angle)%20*%206%2C%204%20%2B%20Math.cos(angle%20*%201.3)%20*%202%2C%20Math.cos(angle)%20*%206)%3B%0A%20%20%20%20st.renderer.toneMappingExposure%20%3D%20exposure%3B%0A%20%20%7D%3B%0A%20%20relight()%3B%0A%20%20return%20%7B%20light%2C%20relight%20%7D%3B%0A%7D%0A%0A%2F%2F%20Canvas%20textures%20for%20surface%20detail.%20Shared%20ones%20are%20made%20once.%0Afunction%20canvasTexture(n%2C%20paint%2C%20%7B%20srgb%20%3D%20false%2C%20repeat%20%3D%201%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20c%20%3D%20document.createElement(%22canvas%22)%3B%0A%20%20c.width%20%3D%20c.height%20%3D%20n%3B%0A%20%20paint(c.getContext(%222d%22)%2C%20n)%3B%0A%20%20const%20t%20%3D%20new%20THREE.CanvasTexture(c)%3B%0A%20%20if%20(srgb)%20t.colorSpace%20%3D%20THREE.SRGBColorSpace%3B%0A%20%20t.anisotropy%20%3D%208%3B%20t.wrapS%20%3D%20t.wrapT%20%3D%20THREE.RepeatWrapping%3B%20t.repeat.set(repeat%2C%20repeat)%3B%0A%20%20return%20t%3B%0A%7D%0Aconst%20once%20%3D%20(make)%20%3D%3E%20%7B%20let%20t%3B%20return%20()%20%3D%3E%20t%20%7C%7C%20(t%20%3D%20make())%3B%20%7D%3B%0Aexport%20const%20texture%20%3D%20%7B%0A%20%20brushed%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%238c8c8c%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20for%20(let%20i%20%3D%200%3B%20i%20%3C%203000%3B%20i%2B%2B)%20%7B%20const%20v%20%3D%20(95%20%2B%20Math.random()%20*%20100)%20%7C%200%3B%20g.fillStyle%20%3D%20%22rgba(%22%20%2B%20v%20%2B%20%22%2C%22%20%2B%20v%20%2B%20%22%2C%22%20%2B%20v%20%2B%20%22%2C0.4)%22%3B%20g.fillRect(Math.random()%20*%20n%2C%20Math.random()%20*%20n%2C%2040%20%2B%20Math.random()%20*%20260%2C%201)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%201.6%20%7D))%2C%0A%20%20perlage%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%23777%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%20%2B%2030%3B%20y%20%2B%3D%2026)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%20%2B%2030%3B%20x%20%2B%3D%2026)%20%7B%20const%20r%20%3D%20g.createRadialGradient(x%20-%205%2C%20y%20-%205%2C%200%2C%20x%2C%20y%2C%2019)%3B%20r.addColorStop(0%2C%20%22%23d0d0d0%22)%3B%20r.addColorStop(0.6%2C%20%22%236a6a6a%22)%3B%20r.addColorStop(1%2C%20%22%239a9a9a%22)%3B%20g.fillStyle%20%3D%20r%3B%20g.beginPath()%3B%20g.arc(x%2C%20y%2C%2019%2C%200%2C%207)%3B%20g.fill()%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%203%20%7D))%2C%0A%20%20stripes%3A%20once(()%20%3D%3E%20canvasTexture(512%2C%20(g%2C%20n)%20%3D%3E%20%7B%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%2040)%20%7B%20const%20l%20%3D%20g.createLinearGradient(x%2C%200%2C%20x%20%2B%2040%2C%200)%3B%20l.addColorStop(0%2C%20%22%23555%22)%3B%20l.addColorStop(0.5%2C%20%22%23d5d5d5%22)%3B%20l.addColorStop(1%2C%20%22%23555%22)%3B%20g.fillStyle%20%3D%20l%3B%20g.fillRect(x%2C%200%2C%2040%2C%20n)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%202%20%7D))%2C%0A%20%20knurl%3A%20once(()%20%3D%3E%20canvasTexture(256%2C%20(g%2C%20n)%20%3D%3E%20%7B%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%208)%20%7B%20g.fillStyle%20%3D%20x%20%25%2016%20%3F%20%22%23444%22%20%3A%20%22%23ddd%22%3B%20g.fillRect(x%2C%200%2C%208%2C%20n)%3B%20%7D%20%7D%2C%20%7B%20repeat%3A%204%20%7D))%2C%0A%20%20%2F%2F%20A%20raised%20grid%3A%20returns%20%7B%20map%2C%20bump%20%7D%20for%20a%20dial%2C%20keycap%20or%20panel%20face.%0A%20%20grid(%7B%20cell%20%3D%2022%2C%20colors%20%3D%20%5B%22%234a72d8%22%2C%20%22%2324469f%22%2C%20%22%2308133a%22%5D%2C%20size%20%3D%201024%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20%20%20const%20map%20%3D%20canvasTexture(size%2C%20(g%2C%20n)%20%3D%3E%20%7B%0A%20%20%20%20%20%20const%20grd%20%3D%20g.createRadialGradient(n%20*%200.4%2C%20n%20*%200.36%2C%200%2C%20n%20%2F%202%2C%20n%20%2F%202%2C%20n%20*%200.64)%3B%0A%20%20%20%20%20%20colors.forEach((c%2C%20i)%20%3D%3E%20grd.addColorStop(i%20%2F%20(colors.length%20-%201)%2C%20c))%3B%0A%20%20%20%20%20%20g.fillStyle%20%3D%20grd%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%0A%20%20%20%20%20%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%3B%20y%20%2B%3D%20cell)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%20cell)%20%7B%0A%20%20%20%20%20%20%20%20g.fillStyle%20%3D%20%22rgba(255%2C255%2C255%2C0.16)%22%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%20cell%20-%207%2C%202)%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%202%2C%20cell%20-%207)%3B%0A%20%20%20%20%20%20%20%20g.fillStyle%20%3D%20%22rgba(0%2C0%2C25%2C0.42)%22%3B%20g.fillRect(x%20%2B%203%2C%20y%20%2B%20cell%20-%205%2C%20cell%20-%205%2C%203)%3B%20g.fillRect(x%20%2B%20cell%20-%205%2C%20y%20%2B%203%2C%203%2C%20cell%20-%205)%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%2C%20%7B%20srgb%3A%20true%20%7D)%3B%0A%20%20%20%20const%20bump%20%3D%20canvasTexture(size%2C%20(g%2C%20n)%20%3D%3E%20%7B%20g.fillStyle%20%3D%20%22%23000%22%3B%20g.fillRect(0%2C%200%2C%20n%2C%20n)%3B%20g.fillStyle%20%3D%20%22%23fff%22%3B%20for%20(let%20y%20%3D%200%3B%20y%20%3C%20n%3B%20y%20%2B%3D%20cell)%20for%20(let%20x%20%3D%200%3B%20x%20%3C%20n%3B%20x%20%2B%3D%20cell)%20g.fillRect(x%20%2B%203%2C%20y%20%2B%203%2C%20cell%20-%207%2C%20cell%20-%207)%3B%20%7D)%3B%0A%20%20%20%20return%20%7B%20map%2C%20bump%20%7D%3B%0A%20%20%7D%2C%0A%20%20%2F%2F%20Printed%20or%20engraved%20detail%3A%20draw(ctx%2C%20size)%20paints%20text%2C%20ticks%20or%20logos.%0A%20%20print%3A%20(draw%2C%20%7B%20size%20%3D%201024%2C%20srgb%20%3D%20true%20%7D%20%3D%20%7B%7D)%20%3D%3E%20canvasTexture(size%2C%20draw%2C%20%7B%20srgb%20%7D)%2C%0A%7D%3B%0A%0A%2F%2F%20Finishes.%20Every%20material%20is%20created%20transparent%20so%20fade()%20works%20later%3A%0A%2F%2F%20switching%20transparency%20on%20after%20the%20first%20render%20keeps%20the%20opaque%20shader.%0Aconst%20std%20%3D%20(o)%20%3D%3E%20new%20THREE.MeshStandardMaterial(%7B%20transparent%3A%20true%2C%20...o%20%7D)%3B%0Aconst%20phys%20%3D%20(o)%20%3D%3E%20new%20THREE.MeshPhysicalMaterial(%7B%20transparent%3A%20true%2C%20...o%20%7D)%3B%0Aexport%20const%20finish%20%3D%20%7B%0A%20%20polished%3A%20(color%20%3D%200xcdd0d5)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.07%20%7D)%2C%0A%20%20brushed%3A%20(color%20%3D%200xc3c7cd)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.4%2C%20roughnessMap%3A%20texture.brushed()%2C%20bumpMap%3A%20texture.brushed()%2C%20bumpScale%3A%200.25%20%7D)%2C%0A%20%20machined%3A%20(color%20%3D%200xd3d6da)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.32%2C%20roughnessMap%3A%20texture.stripes()%2C%20bumpMap%3A%20texture.stripes()%2C%20bumpScale%3A%200.5%20%7D)%2C%0A%20%20perlage%3A%20(color%20%3D%200xc8ccd2)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.42%2C%20roughnessMap%3A%20texture.perlage()%2C%20bumpMap%3A%20texture.perlage()%2C%20bumpScale%3A%200.6%20%7D)%2C%0A%20%20knurled%3A%20(color%20%3D%200xcdd0d5)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.3%2C%20bumpMap%3A%20texture.knurl()%2C%20bumpScale%3A%202%20%7D)%2C%0A%20%20gilt%3A%20(color%20%3D%200xd9b46a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.22%20%7D)%2C%0A%20%20blued%3A%20(color%20%3D%200x1d2f7a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%201%2C%20roughness%3A%200.2%20%7D)%2C%0A%20%20paint%3A%20(color%2C%20roughness%20%3D%200.45)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%20%7D)%2C%0A%20%20plastic%3A%20(color%2C%20roughness%20%3D%200.35)%20%3D%3E%20phys(%7B%20color%2C%20roughness%2C%20clearcoat%3A%200.6%20%7D)%2C%0A%20%20rubber%3A%20(color%20%3D%200x07080a)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%3A%200.75%20%7D)%2C%0A%20%20lume%3A%20(color%20%3D%200xe9f2ec)%20%3D%3E%20std(%7B%20color%2C%20metalness%3A%200%2C%20roughness%3A%200.55%20%7D)%2C%0A%20%20jewel%3A%20(color%20%3D%200xa3122f)%20%3D%3E%20phys(%7B%20color%2C%20roughness%3A%200.04%2C%20clearcoat%3A%201%20%7D)%2C%0A%20%20glass%3A%20(opacity%20%3D%200.14)%20%3D%3E%20phys(%7B%20opacity%2C%20roughness%3A%200%2C%20metalness%3A%200%2C%20clearcoat%3A%201%2C%20clearcoatRoughness%3A%200%2C%20ior%3A%201.77%2C%20envMapIntensity%3A%202.4%2C%20depthWrite%3A%20false%20%7D)%2C%0A%20%20surface%3A%20(maps%2C%20o%20%3D%20%7B%7D)%20%3D%3E%20std(%7B%20metalness%3A%200.45%2C%20roughness%3A%200.34%2C%20map%3A%20maps.map%2C%20bumpMap%3A%20maps.bump%2C%20bumpScale%3A%201.5%2C%20...o%20%7D)%2C%0A%7D%3B%0A%0A%2F%2F%20Fades%20materials%20toward%20invisible%20(amount%200%20to%201)%20from%20their%20own%20opacity.%0Aexport%20function%20fade(materials%2C%20amount)%20%7B%0A%20%20for%20(const%20m%20of%20materials)%20%7B%0A%20%20%20%20if%20(m.userData.base%20%3D%3D%3D%20undefined)%20m.userData.base%20%3D%20m.opacity%3B%0A%20%20%20%20m.opacity%20%3D%20m.userData.base%20*%20(1%20-%20amount)%3B%0A%20%20%20%20m.depthWrite%20%3D%20m.userData.base%20%3E%3D%201%20%26%26%20amount%20%3C%200.5%3B%0A%20%20%7D%0A%7D%0A%0A%2F%2F%20Geometry%20with%20real%20edges%3A%20every%20extrusion%20gets%20a%20flat%20polished%20chamfer.%0Aexport%20const%20shape%20%3D%20%7B%0A%20%20polygon(sides%2C%20r%2C%20rot%20%3D%20Math.PI%20%2F%20sides)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%3B%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20sides%3B%20i%2B%2B)%20%7B%20const%20a%20%3D%20rot%20%2B%20(i%20*%20Math.PI%20*%202)%20%2F%20sides%3B%20s%5Bi%20%3F%20%22lineTo%22%20%3A%20%22moveTo%22%5D(Math.cos(a)%20*%20r%2C%20Math.sin(a)%20*%20r)%3B%20%7D%20return%20s%3B%20%7D%2C%0A%20%20points(list)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%3B%20list.forEach((%5Bx%2C%20y%5D%2C%20i)%20%3D%3E%20s%5Bi%20%3F%20%22lineTo%22%20%3A%20%22moveTo%22%5D(x%2C%20y))%3B%20return%20s%3B%20%7D%2C%0A%20%20rounded(w%2C%20h%2C%20r)%20%7B%20const%20s%20%3D%20new%20THREE.Shape()%2C%20x%20%3D%20w%20%2F%202%2C%20y%20%3D%20h%20%2F%202%3B%20s.moveTo(-x%20%2B%20r%2C%20-y)%3B%20s.lineTo(x%20-%20r%2C%20-y)%3B%20s.absarc(x%20-%20r%2C%20-y%20%2B%20r%2C%20r%2C%20-Math.PI%20%2F%202%2C%200)%3B%20s.lineTo(x%2C%20y%20-%20r)%3B%20s.absarc(x%20-%20r%2C%20y%20-%20r%2C%20r%2C%200%2C%20Math.PI%20%2F%202)%3B%20s.lineTo(-x%20%2B%20r%2C%20y)%3B%20s.absarc(-x%20%2B%20r%2C%20y%20-%20r%2C%20r%2C%20Math.PI%20%2F%202%2C%20Math.PI)%3B%20s.lineTo(-x%2C%20-y%20%2B%20r)%3B%20s.absarc(-x%20%2B%20r%2C%20-y%20%2B%20r%2C%20r%2C%20Math.PI%2C%20Math.PI%20*%201.5)%3B%20return%20s%3B%20%7D%2C%0A%20%20hole(s%2C%20r%2C%20x%20%3D%200%2C%20y%20%3D%200)%20%7B%20const%20h%20%3D%20new%20THREE.Path()%3B%20h.absarc(x%2C%20y%2C%20r%2C%200%2C%20Math.PI%20*%202%2C%20true)%3B%20s.holes.push(h)%3B%20return%20s%3B%20%7D%2C%0A%20%20extrude%3A%20(s%2C%20depth%2C%20bevel%20%3D%200.03)%20%3D%3E%20new%20THREE.ExtrudeGeometry(s%2C%20%7B%20depth%2C%20bevelEnabled%3A%20bevel%20%3E%200%2C%20bevelThickness%3A%20bevel%2C%20bevelSize%3A%20bevel%2C%20bevelSegments%3A%201%2C%20curveSegments%3A%2096%20%7D).translate(0%2C%200%2C%20-depth%20%2F%202)%2C%0A%20%20disc%3A%20(r%2C%20h%2C%20seg%20%3D%2096)%20%3D%3E%20new%20THREE.CylinderGeometry(r%2C%20r%2C%20h%2C%20seg).rotateX(Math.PI%20%2F%202)%2C%0A%20%20box%3A%20(w%2C%20h%2C%20d%2C%20r%20%3D%200.02)%20%3D%3E%20new%20RoundedBoxGeometry(w%2C%20h%2C%20d%2C%202%2C%20Math.min(r%2C%20w%20%2F%202%2C%20h%20%2F%202%2C%20d%20%2F%202))%2C%0A%20%20lathe%3A%20(profile%2C%20seg%20%3D%2096)%20%3D%3E%20new%20THREE.LatheGeometry(profile.map((%5Br%2C%20y%5D)%20%3D%3E%20new%20THREE.Vector2(r%2C%20y))%2C%20seg).rotateX(Math.PI%20%2F%202)%2C%0A%7D%3B%0A%0A%2F%2F%20Extruded%20shapes%20take%20%5BfaceMaterial%2C%20sideMaterial%5D%3A%20a%20brushed%20face%20with%20a%0A%2F%2F%20polished%20chamfer%20is%20finish.brushed()%20and%20finish.polished().%0Aexport%20function%20mesh(geo%2C%20mat%2C%20x%20%3D%200%2C%20y%20%3D%200%2C%20z%20%3D%200)%20%7B%20const%20m%20%3D%20new%20THREE.Mesh(geo%2C%20mat)%3B%20m.position.set(x%2C%20y%2C%20z)%3B%20return%20m%3B%20%7D%0Aexport%20function%20group(...kids)%20%7B%20const%20g%20%3D%20new%20THREE.Group()%3B%20kids.forEach((k)%20%3D%3E%20g.add(k))%3B%20return%20g%3B%20%7D%0A%2F%2F%20One%20draw%20call%20for%20n%20copies%3B%20place(obj%2C%20i)%20sets%20each%20copy's%20transform.%0Aexport%20function%20many(geo%2C%20mat%2C%20n%2C%20place)%20%7B%0A%20%20const%20im%20%3D%20new%20THREE.InstancedMesh(geo%2C%20mat%2C%20n)%2C%20t%20%3D%20new%20THREE.Object3D()%3B%0A%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20n%3B%20i%2B%2B)%20%7B%20t.position.set(0%2C%200%2C%200)%3B%20t.rotation.set(0%2C%200%2C%200)%3B%20t.scale.set(1%2C%201%2C%201)%3B%20place(t%2C%20i)%3B%20t.updateMatrix()%3B%20im.setMatrixAt(i%2C%20t.matrix)%3B%20%7D%0A%20%20return%20im%3B%0A%7D%0A%2F%2F%20Placement%20for%20many()%3A%20n%20copies%20on%20a%20circle%20of%20radius%20r%20at%20depth%20z.%0Aexport%20const%20around%20%3D%20(n%2C%20r%2C%20z%20%3D%200%2C%20offset%20%3D%200)%20%3D%3E%20(t%2C%20i)%20%3D%3E%20%7B%20const%20a%20%3D%20offset%20%2B%20(i%20*%20Math.PI%20*%202)%20%2F%20n%3B%20t.position.set(Math.cos(a)%20*%20r%2C%20Math.sin(a)%20*%20r%2C%20z)%3B%20t.rotation.z%20%3D%20a%3B%20%7D%3B%0A%0A%2F%2F%20Bursts%20parts%20apart%20in%20sequence.%20parts%3A%20%5B%7B%20obj%2C%20to%3A%20%5Bx%2C%20y%2C%20z%5D%2C%20spin%3A%20%5Bx%2C%20y%2C%20z%5D%20%7D%5D%2C%0A%2F%2F%20outermost%20first.%20Returns%20explode(t)%20for%20t%20from%200%20(assembled)%20to%201%20(apart).%0Aexport%20function%20exploder(parts%2C%20%7B%20stagger%20%3D%200.08%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20gap%20%3D%20parts.length%20%3E%201%20%3F%20Math.min(stagger%2C%200.6%20%2F%20(parts.length%20-%201))%20%3A%200%3B%0A%20%20const%20span%20%3D%201%20-%20gap%20*%20(parts.length%20-%201)%3B%0A%20%20for%20(const%20p%20of%20parts)%20%7B%20p.home%20%3D%20p.obj.position.clone()%3B%20p.turn%20%3D%20p.obj.rotation.clone()%3B%20p.spin%20%3D%20p.spin%20%7C%7C%20%5B0%2C%200%2C%200%5D%3B%20%7D%0A%20%20return%20(t)%20%3D%3E%20parts.forEach((p%2C%20i)%20%3D%3E%20%7B%0A%20%20%20%20const%20k%20%3D%20ease.smooth(i%20*%20gap%2C%20i%20*%20gap%20%2B%20span%2C%20t)%3B%0A%20%20%20%20p.obj.position.set(p.home.x%20%2B%20p.to%5B0%5D%20*%20k%2C%20p.home.y%20%2B%20p.to%5B1%5D%20*%20k%2C%20p.home.z%20%2B%20p.to%5B2%5D%20*%20k)%3B%0A%20%20%20%20p.obj.rotation.set(p.turn.x%20%2B%20p.spin%5B0%5D%20*%20k%2C%20p.turn.y%20%2B%20p.spin%5B1%5D%20*%20k%2C%20p.turn.z%20%2B%20p.spin%5B2%5D%20*%20k)%3B%0A%20%20%7D)%3B%0A%7D%0A%0A%2F%2F%20Numbered%20labels%20tied%20to%20parts%20by%20leader%20lines.%20anchors%3A%20Object3Ds%20on%20the%0A%2F%2F%20parts%3B%20labels%3A%20elements%3B%20lines%3A%20SVG%20%3Cg%3E%20elements%20holding%20a%20%3Cline%3E%20and%20a%0A%2F%2F%20%3Ccircle%3E.%20Wide%20screens%20get%20a%20label%20column%3B%20narrow%20ones%20a%20label%20at%20the%20part.%0Aexport%20function%20hotspots(st%2C%20anchors%2C%20labels%2C%20lines%20%3D%20%5B%5D%2C%20%7B%20column%20%3D%200.74%2C%20top%20%3D%200.2%2C%20step%20%3D%200.105%20%7D%20%3D%20%7B%7D)%20%7B%0A%20%20const%20v%20%3D%20new%20THREE.Vector3()%2C%20pts%20%3D%20anchors.map((a%2C%20i)%20%3D%3E%20(%7B%20i%2C%20x%3A%200%2C%20y%3A%200%20%7D))%2C%20order%20%3D%20pts.slice()%3B%0A%20%20return%20()%20%3D%3E%20%7B%0A%20%20%20%20for%20(const%20p%20of%20pts)%20%7B%20anchors%5Bp.i%5D.getWorldPosition(v).project(st.camera)%3B%20p.x%20%3D%20((v.x%20%2B%201)%20%2F%202)%20*%20st.width%3B%20p.y%20%3D%20((1%20-%20v.y)%20%2F%202)%20*%20st.height%3B%20%7D%0A%20%20%20%20order.sort((a%2C%20b)%20%3D%3E%20a.y%20-%20b.y)%3B%0A%20%20%20%20order.forEach((p%2C%20k)%20%3D%3E%20%7B%0A%20%20%20%20%20%20const%20lx%20%3D%20st.wide%20%3F%20st.width%20*%20column%20%3A%20p.x%2C%20ly%20%3D%20st.wide%20%3F%20st.height%20*%20(top%20%2B%20k%20*%20step)%20%3A%20p.y%3B%0A%20%20%20%20%20%20labels%5Bp.i%5D.style.transform%20%3D%20%22translate(%22%20%2B%20lx.toFixed(1)%20%2B%20%22px%2C%20%22%20%2B%20ly.toFixed(1)%20%2B%20%22px)%22%3B%0A%20%20%20%20%20%20const%20g%20%3D%20lines%5Bp.i%5D%3B%0A%20%20%20%20%20%20if%20(!g)%20return%3B%0A%20%20%20%20%20%20const%20%5Bline%2C%20dot%5D%20%3D%20g.children%3B%0A%20%20%20%20%20%20line.setAttribute(%22x1%22%2C%20p.x)%3B%20line.setAttribute(%22y1%22%2C%20p.y)%3B%20line.setAttribute(%22x2%22%2C%20lx)%3B%20line.setAttribute(%22y2%22%2C%20ly)%3B%0A%20%20%20%20%20%20dot.setAttribute(%22cx%22%2C%20p.x)%3B%20dot.setAttribute(%22cy%22%2C%20p.y)%3B%0A%20%20%20%20%7D)%3B%0A%20%20%7D%3B%0A%7D%0A%0A%2F%2F%20A%20scroll%20story%20as%20shots%3A%20%5B%7B%20at%2C%20cut%2C%20pose(t)%20%7D%5D%2C%20sorted%20by%20at%20(progress%0A%2F%2F%20where%20the%20shot%20starts).%20cut%3A%20true%20starts%20the%20shot%20with%20a%20hard%20cut%2C%20hidden%20by%0A%2F%2F%20a%20short%20flash%20through%20the%20page%20background.%20Returns%20play(progress).%0Aexport%20function%20shots(list%2C%20st)%20%7B%0A%20%20let%20last%20%3D%20-1%2C%20flash%20%3D%20null%3B%0A%20%20if%20(st)%20%7B%0A%20%20%20%20flash%20%3D%20document.createElement(%22div%22)%3B%0A%20%20%20%20flash.className%20%3D%20%22scene-cut%22%3B%0A%20%20%20%20flash.setAttribute(%22aria-hidden%22%2C%20%22true%22)%3B%0A%20%20%20%20st.canvas.parentElement.appendChild(flash)%3B%0A%20%20%7D%0A%20%20return%20(p)%20%3D%3E%20%7B%0A%20%20%20%20let%20i%20%3D%200%3B%0A%20%20%20%20while%20(i%20%2B%201%20%3C%20list.length%20%26%26%20p%20%3E%3D%20list%5Bi%20%2B%201%5D.at)%20i%2B%2B%3B%0A%20%20%20%20const%20s%20%3D%20list%5Bi%5D%2C%20end%20%3D%20i%20%2B%201%20%3C%20list.length%20%3F%20list%5Bi%20%2B%201%5D.at%20%3A%201%3B%0A%20%20%20%20if%20(i%20!%3D%3D%20last%20%26%26%20last%20!%3D%3D%20-1%20%26%26%20(list%5BMath.max(i%2C%20last)%5D.cut)%20%26%26%20flash)%20%7B%20flash.classList.remove(%22is-cut%22)%3B%20void%20flash.offsetWidth%3B%20flash.classList.add(%22is-cut%22)%3B%20%7D%0A%20%20%20%20last%20%3D%20i%3B%0A%20%20%20%20s.pose(ease.clamp((p%20-%20s.at)%20%2F%20Math.max(1e-6%2C%20end%20-%20s.at))%2C%20i)%3B%0A%20%20%20%20return%20i%3B%0A%20%20%7D%3B%0A%7D%0A%0A%2F%2F%20Follows%20the%20page's%20motion%20system%3A%20--progress%20and%20%22scrub%22%2C%20--open%20and%0A%2F%2F%20%22portal%22%2C%20and%20the%20intro%20hand-off.%20Each%20change%20asks%20for%20one%20frame.%0Aexport%20function%20follow(root%2C%20st)%20%7B%0A%20%20const%20num%20%3D%20(v)%20%3D%3E%20parseFloat(root.style.getPropertyValue(v))%20%7C%7C%200%3B%0A%20%20const%20state%20%3D%20%7B%20progress%3A%20num(%22--progress%22)%2C%20open%3A%20num(%22--open%22)%2C%20enter%3A%20document.querySelector(%22.s-intro%3Anot(.is-out)%22)%20%3F%200%20%3A%201%20%7D%3B%0A%20%20const%20ask%20%3D%20()%20%3D%3E%20st%20%26%26%20st.request()%3B%0A%20%20root.addEventListener(%22scrub%22%2C%20(e)%20%3D%3E%20%7B%20state.progress%20%3D%20e.detail%3B%20ask()%3B%20%7D)%3B%0A%20%20root.addEventListener(%22portal%22%2C%20(e)%20%3D%3E%20%7B%20state.open%20%3D%20e.detail%3B%20ask()%3B%20%7D)%3B%0A%20%20if%20(state.enter%20%3C%201)%20document.addEventListener(%22intro%3Adone%22%2C%20()%20%3D%3E%20%7B%0A%20%20%20%20const%20t0%20%3D%20performance.now()%3B%0A%20%20%20%20const%20step%20%3D%20(now)%20%3D%3E%20%7B%20state.enter%20%3D%20Math.min(1%2C%20(now%20-%20t0)%20%2F%201800)%3B%20if%20(st)%20st.frame()%3B%20if%20(state.enter%20%3C%201)%20requestAnimationFrame(step)%3B%20%7D%3B%0A%20%20%20%20requestAnimationFrame(step)%3B%0A%20%20%7D%2C%20%7B%20once%3A%20true%20%7D)%3B%0A%20%20return%20state%3B%0A%7D%0A%0A%2F%2F%20Shows%20chapters%20(%5Bdata-at%3D%22from%2Cto%22%5D%20in%20progress)%20as%20the%20root%20scrolls.%0A%2F%2F%20Works%20without%20WebGL%2C%20so%20the%20copy%20still%20changes%20on%20a%20static%20fallback.%0Aexport%20function%20chapters(root)%20%7B%0A%20%20const%20els%20%3D%20%5B...root.querySelectorAll(%22%5Bdata-at%5D%22)%5D%3B%0A%20%20const%20show%20%3D%20(p)%20%3D%3E%20els.forEach((el)%20%3D%3E%20%7B%20const%20%5Ba%2C%20b%5D%20%3D%20el.dataset.at.split(%22%2C%22).map(Number)%3B%20el.classList.toggle(%22is-active%22%2C%20p%20%3E%3D%20a%20%26%26%20p%20%3C%20b)%3B%20%7D)%3B%0A%20%20root.addEventListener(%22scrub%22%2C%20(e)%20%3D%3E%20show(e.detail))%3B%0A%20%20show(parseFloat(root.style.getPropertyValue(%22--progress%22))%20%7C%7C%200)%3B%0A%7D%0A%0A%2F%2F%20Renders%20the%20first%20frame%2C%20reveals%20the%20canvas%20and%20tells%20the%20intro%20screen%20the%0A%2F%2F%20scene%20is%20ready.%20Call%20it%20once%20everything%20is%20built%2C%20or%20with%20null%20on%20fallback.%0Aexport%20function%20ready(st)%20%7B%0A%20%20if%20(st)%20%7B%20st.frame()%3B%20st.canvas.classList.add(%22is-live%22)%3B%20%7D%0A%20%20document.dispatchEvent(new%20Event(%22scene%3Aready%22))%3B%0A%7D%0A" } }</script>
<script type="module">
import { stage, studio, finish, texture, shape, mesh, group, many, exploder, hotspots, shots, follow, chapters, ease, ready, THREE } from "druve/scene-kit";

const root = document.querySelector(".s-hero");
chapters(root);
const st = stage(root.querySelector("[data-scene]"));
if (st) build(st); else ready(null);

function build(st) {
  const light = studio(st);
  const view = follow(root, st);
  const COLS = 12, ROWS = 4;
  const slot = (c, r) => [(c - (COLS - 1) / 2) * 1.02, (r - (ROWS - 1) / 2) * 1.02];
  const keysAt = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (!(r === 0 && c >= 3 && c <= 8) && !(r === 3 && c === 11)) keysAt.push(slot(c, r));
  const accentAt = [slot(0, 3), slot(11, 1)];
  const place = (list, z) => (t, i) => t.position.set(list[i][0], list[i][1], z);

  const traces = texture.print((g, n) => {
    g.fillStyle = "#14402c"; g.fillRect(0, 0, n, n);
    g.strokeStyle = "#c9a54a"; g.lineWidth = 3;
    for (let i = 0; i < 70; i++) { g.beginPath(); const x = Math.random() * n, y = Math.random() * n; g.moveTo(x, y); g.lineTo(x + 60, y); g.lineTo(x + 90, y + 30); g.stroke(); }
    g.fillStyle = "#e7e2cf"; g.font = "700 28px Syncopate, sans-serif"; g.fillText("KEYFORM 40  REV C", 40, n - 40);
  });
  const legends = texture.print((g, n) => { g.fillStyle = "#2a2f38"; g.fillRect(0, 0, n, n); g.fillStyle = "#e9e4d6"; g.font = "700 300px Manrope, sans-serif"; g.textAlign = "center"; g.fillText("K", n / 2, n * 0.62); }, { size: 512 });

  const caseG = group(
    mesh(shape.extrude(shape.rounded(13.4, 5.4, 0.5), 1.0, 0.09), [finish.brushed(0x9aa0a8), finish.polished(0xc4c9d0)], 0, 0, -0.45),
    mesh(shape.box(1.1, 0.34, 0.3, 0.06), finish.polished(), 4.6, 2.72, -0.3),
    mesh(shape.box(0.5, 0.18, 0.16, 0.04), finish.rubber(), 4.6, 2.86, -0.3),
  );
  const pcb = group(mesh(shape.extrude(shape.rounded(12.6, 4.6, 0.2), 0.07, 0.01), [finish.surface({ map: traces, bump: traces }, { metalness: 0.3, roughness: 0.5 }), finish.gilt()], 0, 0, 0.12));
  const plate = group(mesh(shape.extrude(shape.rounded(12.8, 4.8, 0.25), 0.07, 0.015), [finish.machined(0xc9a35a), finish.polished(0xe0c27a)], 0, 0, 0.3));
  const switches = group(
    many(shape.box(0.66, 0.66, 0.42, 0.05), finish.plastic(0x17181d, 0.5), keysAt.length, place(keysAt, 0.55)),
    many(shape.box(0.2, 0.2, 0.3, 0.03), finish.plastic(0xc23b2e, 0.3), keysAt.length, place(keysAt, 0.84)),
  );
  const caps = group(
    many(shape.box(0.92, 0.92, 0.44, 0.14), finish.surface({ map: legends, bump: legends }, { metalness: 0, roughness: 0.4 }), keysAt.length, place(keysAt, 1.12)),
    many(shape.box(0.92, 0.92, 0.44, 0.14), finish.plastic(0xd9a441), 2, place(accentAt, 1.12)),
    mesh(shape.box(6.0, 0.92, 0.44, 0.14), finish.plastic(0x2a2f38), slot(5.5, 0)[0], slot(5.5, 0)[1], 1.12),
  );
  const knob = group(mesh(shape.disc(0.42, 0.55), finish.knurled()), mesh(shape.disc(0.34, 0.04), finish.polished(), 0, 0, 0.29));
  knob.position.set(...slot(11, 3), 1.05);
  const feet = group(many(shape.box(1.4, 0.5, 0.16, 0.06), finish.rubber(), 2, (t, i) => t.position.set(i ? 5 : -5, 2, -1.03)));
  const board = group(caseG, pcb, plate, switches, caps, knob, feet);
  st.scene.add(board);

  const explode = exploder([
    { obj: knob, to: [0.8, 0.4, 4.4], spin: [0, 0, 3] },
    { obj: caps, to: [0, 0, 3.4], spin: [0.12, 0, 0] },
    { obj: switches, to: [0, 0, 2.3] },
    { obj: plate, to: [0, 0, 1.4], spin: [-0.06, 0, 0] },
    { obj: pcb, to: [0, 0, 0.6] },
    { obj: feet, to: [0, 0, -1.4] },
  ]);
  const anchor = (obj, x, y, z) => { const a = new THREE.Object3D(); a.position.set(x, y, z); obj.add(a); return a; };
  const anchors = [anchor(caps, 4.6, 1.6, 1.3), anchor(switches, -3.1, -0.5, 0.9), anchor(plate, -6.2, 2.1, 0.3), anchor(pcb, -5.6, -2.0, 0.12), anchor(caseG, 6.6, -2.4, -0.4)];
  const lines = [...root.querySelectorAll(".s-hero__lines g")];
  const labels = [...root.querySelectorAll(".s-hero__spots span")];
  const label = hotspots(st, anchors, labels, lines);

  const cam = (x, y, z, tx = 0, ty = 0) => { st.camera.position.set(x, y, z); st.camera.lookAt(tx, ty, 0); };
  const { mix, out3, smooth } = ease;
  let apart = 0;
  const play = shots([
    { at: 0, pose: (t) => { apart = 0; board.rotation.set(-0.95, 0, mix(-0.32, -0.12, t)); board.position.set(st.wide ? 3 : 0, st.wide ? -0.4 : 1.2, 0); cam(0, 0, st.wide ? 25 : 38); light.relight(mix(0, 0.4, t), 1); } },
    { at: 0.22, cut: true, pose: (t) => { apart = 0; board.rotation.set(-1.1, 0, -0.2); board.position.set(0, 0, 0); cam(mix(1.5, 4.5, t) - (st.wide ? 2.5 : 0), mix(-1.5, -0.6, t), st.wide ? 7.5 : 11, mix(1.5, 4, t), mix(-0.5, 0.4, t)); light.relight(mix(1.7, 2.1, t), 1.12); } },
    { at: 0.42, cut: true, pose: (t) => { apart = smooth(0, 0.55, t); board.rotation.set(mix(-0.75, -0.6, t), 0, mix(-0.38, -0.28, t)); board.position.set(st.wide ? 1.4 : 0, st.wide ? -0.6 : 1, 0); cam(0, 0, st.wide ? 30 : 46); light.relight(mix(0.8, 1.1, t), 1.05); } },
  ], st);

  st.draw = () => {
    play(view.progress);
    const fly = out3(view.open);
    explode(apart);
    if (view.open > 0) { apart = 1; explode(1); st.camera.position.z = mix(st.camera.position.z, 3, fly); board.rotation.z += fly * 0.6; }
    const enter = out3(view.enter);
    board.rotation.x -= (1 - enter) * 0.6;
    st.renderer.toneMappingExposure *= 0.35 + 0.65 * enter;
    root.classList.toggle("is-exploded", apart > 0.9 && view.open < 0.05);
  };
  st.after = () => { if (root.classList.contains("is-exploded")) label(); };
  ready(st);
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

- **Check** (cta): accent on "one" carries no meaning; put it on the noun or verb the heading is about

## Keep building

Paste this line into your next request to keep the same palette, type and stack:

```text
druve-project {"v":1,"title":"Keyform","palette":"obsidian-steel","fonts":"precision","stack":"html","accent":null}
```

Nothing was run or previewed. Open the page and look at it in both themes before shipping.
