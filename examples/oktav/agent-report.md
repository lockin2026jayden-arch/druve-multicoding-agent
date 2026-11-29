# Oktav

Built 7 of 7 section(s) in 7 model call(s).

## Design decisions

- **What:** landing page, bold register, single HTML file
- **Palette:** obsidian, brushed steel and pale silver (light and dark)
- **Type:** Syncopate for headings, Manrope for text, Monsieur La Doulaise mixed into headings
- **Scroll:** smooth scrolling with Lenis and GSAP ScrollTrigger (reveals, parallax, pinning, scroll-scrubbed sequences, scroll-feel zones, slide-up pages)
- **Depth:** WebGL scene in the hero section, studio-lit, with a static SVG fallback
- **Intro:** a blueprint drawing of the subject draws itself while the page loads, then slides away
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
  --display-weight: 700;
  --step--1: clamp(0.83rem, 0.8rem + 0.15vw, 0.9rem); --step-0: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
  --step-1: clamp(1.2rem, 1.1rem + 0.5vw, 1.45rem); --step-2: clamp(1.45rem, 1.25rem + 1vw, 2rem);
  --step-3: clamp(1.8rem, 1.4rem + 2vw, 3rem); --step-4: clamp(2.3rem, 1.6rem + 3.5vw, 4.5rem);
  --step-5: clamp(2.9rem, 1.8rem + 5.5vw, 6.5rem);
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
h1, h2, h3, h4 { font-family: var(--font-display); font-weight: var(--display-weight); line-height: 1.08; letter-spacing: -0.02em; margin: 0 0 var(--space-4); text-wrap: balance; }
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
[data-accent] { font-family: var(--font-accent); font-weight: 400; font-style: normal; text-transform: none; letter-spacing: 0; font-size: 1.3em; line-height: 0.8; }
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

.s-hero__nav { position: fixed; inset: 0 0 auto; z-index: 40; display: flex; justify-content: space-between; align-items: center; padding: var(--space-4) var(--space-5); background: linear-gradient(var(--bg), transparent); }
.s-hero__mark { font-family: var(--font-display); font-weight: 700; font-size: var(--step-1); letter-spacing: 0.3em; text-transform: uppercase; text-decoration: none; }
.s-hero__tab { display: none; font-size: var(--step--1); letter-spacing: 0.16em; text-transform: uppercase; text-decoration: none; }
.s-hero__tab span { color: var(--muted); margin-right: var(--space-2); }
.s-hero__tab:hover { color: var(--accent); }
.s-hero__menu { border: 0; background: none; padding: var(--space-2) 0; cursor: pointer; font-size: var(--step--1); letter-spacing: 0.2em; text-transform: uppercase; }
.s-hero__menu span { color: var(--muted); }
.s-hero__panel { position: absolute; top: 100%; right: var(--space-5); display: grid; gap: var(--space-2); min-width: 14rem; padding: var(--space-5); background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-s); }
.s-hero__panel[hidden] { display: none; }
.s-hero__panel a { font-family: var(--font-display); font-size: var(--step-1); text-transform: uppercase; text-decoration: none; }

.s-hero__scrub { position: relative; height: 760vh; }
.s-hero__stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; background: radial-gradient(70% 60% at 62% 48%, color-mix(in oklab, var(--surface) 75%, var(--accent) 8%), var(--bg) 75%); }
.s-hero__stage::after { content: ""; position: absolute; inset: 50% 0 0; background: linear-gradient(transparent, var(--bg) 72%); pointer-events: none; }
.s-hero__canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 1.2s var(--ease); }
.s-hero__canvas.is-live { opacity: 1; }
.s-hero__fallback { position: absolute; inset: 8% 0 auto; margin-inline: auto; height: 52%; width: auto; color: var(--muted); transition: opacity var(--dur-3) var(--ease); }
.s-hero__canvas.is-live ~ .s-hero__fallback { opacity: 0; }
.s-hero__cut { position: absolute; inset: 0; z-index: 2; background: var(--bg); opacity: 0; pointer-events: none; }
.s-hero__cut.is-cut { animation: s-hero-cut 380ms cubic-bezier(0.3, 0, 0.2, 1); }
@keyframes s-hero-cut { 0%, 30% { opacity: 1; } 100% { opacity: 0; } }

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
.s-hero__chapter [data-accent] { font-size: 1.75em; color: var(--accent); margin-inline: 0.05em; vertical-align: -0.12em; }
.s-hero__chapter p { color: var(--muted); max-width: 34ch; }
.s-hero__kicker { margin-bottom: var(--space-4); font-size: var(--step--1); letter-spacing: 0.24em; text-transform: uppercase; color: var(--muted); }
.s-hero__link { display: inline-block; padding-bottom: var(--space-1); border-bottom: 1px solid var(--accent); text-decoration: none; font-size: var(--step--1); letter-spacing: 0.2em; text-transform: uppercase; }
.s-hero__legend { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, auto); gap: var(--space-1) var(--space-5); justify-content: start; font-size: var(--step--1); letter-spacing: 0.08em; color: var(--muted); }
.s-hero__legend b { font-weight: 400; color: var(--ink); margin-right: var(--space-2); }

.s-hero__bar { position: fixed; left: var(--space-4); right: 4.25rem; bottom: var(--space-4); z-index: 45; padding: var(--space-3) var(--space-5); text-align: center; text-decoration: none; font-size: var(--step--1); font-weight: 700; letter-spacing: 0.14em; white-space: nowrap; text-transform: uppercase; color: var(--accent-ink); background: var(--accent); border-radius: var(--radius-s); transition: filter var(--dur-1) var(--ease); }
.s-hero__bar:hover { filter: brightness(1.08); }

@media (min-width: 64rem) {
  .s-hero__nav { display: grid; grid-template-columns: repeat(2, 1fr) auto repeat(2, 1fr); gap: var(--space-5); }
  .s-hero__mark { grid-column: 3; grid-row: 1; padding-left: 0.3em; }
  .s-hero__tab { display: block; grid-row: 1; }
  .s-hero__tab:nth-of-type(3), .s-hero__tab:nth-of-type(4) { justify-self: end; }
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
  .s-hero__bar { left: 50%; right: auto; width: 20rem; padding-block: var(--space-2); translate: -50% 0; font-weight: 400; letter-spacing: 0.1em; }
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

.s-features { padding-block: var(--space-8); overflow: clip; background: var(--bg); }
.s-features__statement { text-align: center; padding-block: var(--space-7); }
.s-features__statement h2 { font-size: var(--step-3); max-width: 18ch; margin-inline: auto; text-transform: uppercase; letter-spacing: 0; }
.s-features [data-accent] { font-size: 1.7em; color: var(--accent); vertical-align: -0.1em; }
.s-features__kicker { margin: 0 auto var(--space-5); font-size: var(--step--1); letter-spacing: 0.3em; text-transform: uppercase; color: var(--muted); }

.s-features__macro { position: relative; height: 70vh; min-height: 24rem; margin-block: var(--space-7); overflow: hidden; background: var(--surface); border-block: 1px solid var(--line); }
.s-features__dial { position: absolute; left: 50%; top: 10%; width: 150vmax; aspect-ratio: 1; translate: -50% 0; border-radius: 50%; background:
  radial-gradient(circle, transparent 46%, color-mix(in oklab, var(--accent) 60%, var(--ink)) 46.3% 47%, transparent 47.3%),
  linear-gradient(90deg, color-mix(in oklab, var(--bg) 70%, transparent) 2px, transparent 2px) 0 0 / 22px 22px,
  linear-gradient(color-mix(in oklab, var(--bg) 70%, transparent) 2px, transparent 2px) 0 0 / 22px 22px,
  radial-gradient(circle at 40% 30%, color-mix(in oklab, var(--accent) 40%, var(--surface)), var(--surface) 60%);
  box-shadow: inset 0 0 8rem color-mix(in oklab, var(--bg) 80%, transparent); }
.s-features__tag { position: absolute; font-size: var(--step--1); letter-spacing: 0.2em; text-transform: uppercase; padding: var(--space-2) var(--space-3); background: color-mix(in oklab, var(--bg) 75%, transparent); border: 1px solid var(--line); border-radius: var(--radius-s); }
.s-features__tag--a { left: var(--space-5); top: var(--space-5); }
.s-features__tag--b { right: var(--space-5); bottom: var(--space-5); }

.s-features__list { list-style: none; padding: 0; margin-block: var(--space-7) 0; display: grid; gap: var(--space-6); }
.s-features__list li { display: grid; gap: var(--space-2); padding-top: var(--space-5); border-top: 1px solid var(--line); }
.s-features__list li > span { font-size: var(--step--1); letter-spacing: 0.2em; color: var(--accent); }
.s-features__list h3 { font-size: var(--step-1); margin: 0; text-transform: uppercase; }
.s-features__list p { color: var(--muted); margin: 0; }

@media (min-width: 48rem) {
  .s-features__list { grid-template-columns: repeat(3, 1fr); gap: var(--space-6); }
  .s-features__list li:nth-child(2) { margin-top: var(--space-7); }
  .s-features__list li:nth-child(3) { margin-top: calc(var(--space-7) * 2); }
}

.s-showcase { padding-block: var(--space-8); background: var(--bg); }
.s-showcase__head { display: grid; gap: var(--space-3); margin-bottom: var(--space-6); }
.s-showcase__kicker { margin: 0; font-size: var(--step--1); letter-spacing: 0.3em; text-transform: uppercase; color: var(--muted); }
.s-showcase__head h2 { font-size: var(--step-3); max-width: 16ch; margin: 0; text-transform: uppercase; letter-spacing: 0; }
.s-showcase__head [data-accent] { font-size: 1.7em; color: var(--accent); vertical-align: -0.1em; }
.s-showcase__nav { display: flex; gap: var(--space-2); }
.s-showcase__nav button { width: 3rem; height: 3rem; border: 1px solid var(--line); border-radius: var(--radius-pill); background: none; cursor: pointer; }
.s-showcase__nav button:hover { border-color: var(--accent); color: var(--accent); }

.s-showcase__track { list-style: none; margin: 0; padding: 0 var(--space-5) var(--space-4); display: grid; grid-auto-flow: column; grid-auto-columns: min(78vw, 26rem); gap: var(--space-5); overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.s-showcase__item { scroll-snap-align: center; display: grid; gap: var(--space-2); padding: var(--space-6) var(--space-5) var(--space-5); background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-s); perspective: 60rem; }
.s-showcase__item h3 { font-size: var(--step-1); margin: var(--space-5) 0 0; text-transform: uppercase; }
.s-showcase__item p { color: var(--muted); margin: 0; }

.s-showcase__face { --case: var(--muted); --dial: color-mix(in oklab, var(--surface) 70%, var(--muted)); position: relative; width: 78%; aspect-ratio: 1; margin-inline: auto; display: grid; place-items: center; clip-path: polygon(29% 0, 71% 0, 100% 29%, 100% 71%, 71% 100%, 29% 100%, 0 71%, 0 29%); background: linear-gradient(135deg, color-mix(in oklab, var(--case) 60%, var(--surface)), var(--case) 45%, color-mix(in oklab, var(--case) 70%, var(--bg))); transition: transform 1.2s var(--ease); }
.s-showcase__face::before { content: ""; position: absolute; inset: 13%; border-radius: 50%; background:
  radial-gradient(circle, var(--ink) 0 3%, transparent 3.5%),
  linear-gradient(to top right, transparent 47%, var(--ink) 47% 53%, transparent 53%) 30.6% 41% / 28% 18% no-repeat,
  linear-gradient(to bottom right, transparent 48%, var(--ink) 48% 52%, transparent 52%) 83.3% 16.7% / 40% 40% no-repeat,
  linear-gradient(90deg, color-mix(in oklab, var(--bg) 35%, transparent) 1px, transparent 1px) 0 0 / 8px 8px,
  linear-gradient(color-mix(in oklab, var(--bg) 35%, transparent) 1px, transparent 1px) 0 0 / 8px 8px,
  radial-gradient(circle, var(--dial) 0 80%, transparent 80.5%),
conic-gradient(from -1deg, var(--ink) 0 2deg, transparent 2deg 88deg, var(--ink) 88deg 92deg, transparent 92deg 178deg, var(--ink) 178deg 182deg, transparent 182deg 268deg, var(--ink) 268deg 272deg, transparent 272deg) 50% 50% / 100% 100% no-repeat,
  var(--dial); transition: box-shadow var(--dur-3) var(--ease), filter var(--dur-3) var(--ease); }
.s-showcase__item[data-tone="midnight"] .s-showcase__face { --case: var(--ink); --dial: color-mix(in oklab, var(--bg) 80%, var(--accent)); }
.s-showcase__item[data-tone="midnight"] .s-showcase__face::before { background-blend-mode: normal; }
.s-showcase__item[data-tone="glacier"] .s-showcase__face { --dial: var(--accent); }
.s-showcase__engraving { position: relative; z-index: 1; font-family: var(--font-display); font-size: var(--step-1); letter-spacing: 0.2em; text-transform: uppercase; color: var(--ink); opacity: 0; transition: opacity var(--dur-2) var(--ease); }

.s-showcase.is-turning .s-showcase__face { transform: rotateY(360deg); }
.s-showcase.is-night .s-showcase__face { --ink: var(--accent); --case: color-mix(in oklab, var(--muted) 30%, var(--bg)); --dial: var(--bg); }
.s-showcase.is-night .s-showcase__face::before { filter: drop-shadow(0 0 0.35rem var(--accent)); }
.s-showcase.is-engraved .s-showcase__face::before { filter: blur(1px) opacity(0.35); }
.s-showcase.is-engraved .s-showcase__engraving { opacity: 1; }

.s-showcase__tools { display: flex; flex-wrap: wrap; gap: var(--space-3); margin-top: var(--space-5); }
.s-showcase__tool, .s-showcase__engrave { display: flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-4); border: 1px solid var(--line); border-radius: var(--radius-pill); background: var(--surface); font-size: var(--step--1); letter-spacing: 0.18em; text-transform: uppercase; cursor: pointer; }
.s-showcase__tool[aria-pressed="true"] { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
.s-showcase__engrave input { width: 9rem; border: 0; background: none; letter-spacing: 0.1em; text-transform: uppercase; }
.s-showcase__engrave input:focus { outline: none; }
.s-showcase__engrave:focus-within { border-color: var(--accent); }

@media (min-width: 48rem) {
  .s-showcase__head { grid-template-columns: 1fr auto; align-items: end; }
  .s-showcase__kicker { grid-column: 1 / -1; }
  .s-showcase__track { padding-inline: max(var(--space-5), calc((100vw - var(--container)) / 2)); }
}

.s-how { padding-block: var(--space-8) calc(var(--space-8) * 1.5); background: var(--surface); }
.s-how__kicker { margin: 0 0 var(--space-3); font-size: var(--step--1); letter-spacing: 0.3em; text-transform: uppercase; color: var(--muted); }
.s-how h2 { font-size: var(--step-3); max-width: 18ch; text-transform: uppercase; letter-spacing: 0; }
.s-how [data-accent] { font-size: 1.7em; color: var(--accent); vertical-align: -0.1em; }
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

.s-faq { padding-block: var(--space-8); background: var(--surface); }
.s-faq__grid { display: grid; gap: var(--space-6); }
.s-faq__kicker { margin: 0 0 var(--space-3); font-size: var(--step--1); letter-spacing: 0.3em; text-transform: uppercase; color: var(--muted); }
.s-faq h2 { font-size: var(--step-3); max-width: 14ch; text-transform: uppercase; letter-spacing: 0; }
.s-faq [data-accent] { font-size: 1.7em; color: var(--accent); vertical-align: -0.1em; }
.s-faq__list { border-top: 1px solid var(--line); }
.s-faq details { border-bottom: 1px solid var(--line); }
.s-faq summary { display: flex; justify-content: space-between; gap: var(--space-4); padding: var(--space-5) 0; cursor: pointer; list-style: none; font-size: var(--step-1); }
.s-faq summary::-webkit-details-marker { display: none; }
.s-faq summary::after { content: "[+]"; flex: none; font-family: var(--font-body); font-size: var(--step--1); letter-spacing: 0.1em; color: var(--accent); padding-top: 0.3em; }
.s-faq details[open] summary::after { content: "[–]"; }
.s-faq summary:hover { color: var(--accent); }
.s-faq details p { color: var(--muted); margin: 0; padding-bottom: var(--space-5); }
@media (min-width: 48rem) {
  .s-faq__grid { grid-template-columns: 2fr 3fr; gap: var(--space-8); }
}

.s-cta { padding-top: var(--space-8); background: linear-gradient(var(--bg), color-mix(in oklab, var(--accent) 24%, var(--bg))); overflow: clip; }
.s-cta__inner { display: grid; gap: var(--space-6); justify-items: center; text-align: center; padding-bottom: var(--space-8); }
.s-cta h2 { font-size: var(--step-4); max-width: 13ch; margin: 0; text-transform: uppercase; letter-spacing: 0; }
.s-cta [data-accent] { display: block; font-size: 1.4em; color: var(--accent); }
.s-cta__form { display: grid; gap: var(--space-2); width: min(100%, 32rem); text-align: left; }
.s-cta__form label { font-size: var(--step--1); letter-spacing: 0.2em; text-transform: uppercase; color: var(--muted); }
.s-cta__form div { display: flex; flex-wrap: wrap; gap: var(--space-2); }
.s-cta__form input { flex: 1 1 14rem; padding: var(--space-3) var(--space-4); border: 1px solid var(--line); border-radius: var(--radius-s); background: var(--surface); }
.s-cta__form button { flex: 1 1 auto; padding: var(--space-3) var(--space-5); border: 0; border-radius: var(--radius-s); background: var(--accent); color: var(--accent-ink); font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; font-size: var(--step--1); cursor: pointer; }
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
    <a class="s-hero__mark" href="#top">Oktav</a>
    <a class="s-hero__tab" href="#craft"><span>[01]</span> Craft</a>
    <a class="s-hero__tab" href="#colourways"><span>[02]</span> Colourways</a>
    <a class="s-hero__tab" href="#process"><span>[03]</span> Reserve</a>
    <a class="s-hero__tab" href="#faq"><span>[04]</span> FAQ</a>
    <button class="s-hero__menu" type="button" aria-expanded="false" aria-controls="s-hero-panel"><span>[+]</span> Menu</button>
    <div class="s-hero__panel" id="s-hero-panel" hidden>
      <a href="#craft">Craft</a>
      <a href="#colourways">Colourways</a>
      <a href="#process">Reserve</a>
      <a href="#faq">Questions</a>
    </div>
  </nav>

  <div class="s-hero__scrub" id="top" data-scrub data-feel="heavy">
    <div class="s-hero__stage">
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
        <p class="s-hero__kicker">[ Series 01 ]</p>
        <h1>Eight sides, <span data-accent>one</span> bar of steel</h1>
        <p>Oktav is a small watch studio. Keep scrolling and we will take the first watch apart, one part at a time.</p>
      </div>
      <div class="s-hero__chapter" data-at="0.21,0.37">
        <p class="s-hero__kicker">[ 01 ] The dial</p>
        <h2>A grid you can <span data-accent>feel</span></h2>
        <p>Hundreds of raised squares, stamped then polished at the edges, so the blue moves from ink to cobalt as your wrist turns.</p>
      </div>
      <div class="s-hero__chapter s-hero__chapter--low" data-at="0.41,0.6">
        <p class="s-hero__kicker">[ 02 ] Exploded</p>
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
        <p class="s-hero__kicker">[ 03 ] Movement</p>
        <h2>The engine <span data-accent>behind</span> the dial</h2>
        <p>A self-winding movement with polished bevels, ruby jewels and blued screws, decorated even where only the caseback sees it.</p>
      </div>
      <div class="s-hero__chapter" data-at="0.82,2">
        <p class="s-hero__kicker">[ 04 ] Assembled</p>
        <h2>Closed again by <span data-accent>one</span> pair of hands</h2>
        <a class="s-hero__link" href="#colourways">See the colourways</a>
      </div>
    </div>
  </div>

  <a class="s-hero__bar" href="#register">Place your interest</a>
</header>

<section class="s-features" id="craft" aria-labelledby="craft-title" data-slide>
  <div class="wrap s-features__statement">
    <p class="s-features__kicker" data-reveal>[ Craft ]</p>
    <h2 id="craft-title" data-reveal="mask">Finished twice: once by machine, once <span data-accent>by hand</span></h2>
  </div>

  <div class="s-features__macro" aria-hidden="true">
    <div class="s-features__dial" data-parallax="0.2"></div>
    <span class="s-features__tag s-features__tag--a">Dial, up close</span>
    <span class="s-features__tag s-features__tag--b">Hand-applied indices</span>
  </div>

  <ol class="wrap s-features__list">
    <li data-reveal>
      <span>01</span>
      <h3>The <span data-accent>case</span></h3>
      <p>Flat faces are brushed in one direction; the bevels between them are polished until they read as lines of light.</p>
    </li>
    <li data-reveal>
      <span>02</span>
      <h3>The <span data-accent>dial</span></h3>
      <p>A stamped grid of tiny squares that turns from matte to bright as the wrist moves, with indices set one at a time.</p>
    </li>
    <li data-reveal>
      <span>03</span>
      <h3>The <span data-accent>bracelet</span></h3>
      <p>Integrated into the case so the octagon runs straight into the links, tapering towards a clasp that sits flat.</p>
    </li>
  </ol>
</section>

<section class="s-showcase" id="colourways" aria-labelledby="colourways-title">
  <div class="wrap s-showcase__head">
    <p class="s-showcase__kicker" data-reveal>[ Colourways ]</p>
    <h2 id="colourways-title" data-reveal="mask">Three ways to wear <span data-accent>one</span> octagon</h2>
    <div class="s-showcase__nav">
      <button type="button" data-step="-1" aria-label="Previous colourway">&larr;</button>
      <button type="button" data-step="1" aria-label="Next colourway">&rarr;</button>
    </div>
  </div>

  <ul class="s-showcase__track" aria-label="Colourways">
    <li class="s-showcase__item" data-tone="steel">
      <div class="s-showcase__face"><span class="s-showcase__engraving" aria-live="polite"></span></div>
      <h3>Steel</h3>
      <p>Brushed case, silver grid dial.</p>
    </li>
    <li class="s-showcase__item" data-tone="midnight">
      <div class="s-showcase__face"><span class="s-showcase__engraving" aria-live="polite"></span></div>
      <h3>Midnight</h3>
      <p>Deep navy dial under a polished bezel.</p>
    </li>
    <li class="s-showcase__item" data-tone="glacier">
      <div class="s-showcase__face"><span class="s-showcase__engraving" aria-live="polite"></span></div>
      <h3>Glacier</h3>
      <p>Pale lavender-grey dial, steel hands.</p>
    </li>
  </ul>

  <div class="wrap s-showcase__tools">
    <button type="button" class="s-showcase__tool" data-tool="turn">360 view</button>
    <button type="button" class="s-showcase__tool" data-tool="night" aria-pressed="false">Night mode</button>
    <label class="s-showcase__engrave">
      <span>Engrave</span>
      <input type="text" maxlength="14" placeholder="Your initials" autocomplete="off">
    </label>
  </div>
</section>

<section class="s-how" id="process" aria-labelledby="process-title" data-slide>
  <div class="wrap">
    <p class="s-how__kicker" data-reveal>[ Reserving ]</p>
    <h2 id="process-title" data-reveal="mask">Small series, reserved <span data-accent>in order</span></h2>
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
    <div>
      <p class="s-faq__kicker" data-reveal>[ Questions ]</p>
      <h2 id="faq-title" data-reveal="mask">Before you sign <span data-accent>your</span> name</h2>
    </div>
    <div class="s-faq__list">
      <details data-reveal>
        <summary>Is Oktav taking orders yet?</summary>
        <p>Not yet. Registering interest holds your place in line; we write when your turn comes.</p>
      </details>
      <details data-reveal>
        <summary>What movement is inside?</summary>
        <p>A self-winding mechanical movement, decorated and regulated in our workshop. Its full specification is in the build record.</p>
      </details>
      <details data-reveal>
        <summary>Can I engrave the caseback?</summary>
        <p>Yes. Initials, a date or a short line, chosen when you confirm your reservation.</p>
      </details>
      <details data-reveal>
        <summary>Will the bracelet fit my wrist?</summary>
        <p>We size it before it ships from a measurement you send us, and include spare links.</p>
      </details>
      <details data-reveal>
        <summary>How is the watch serviced?</summary>
        <p>Send it back to us. The build record means whoever opens it knows exactly how it was put together.</p>
      </details>
    </div>
  </div>
</section>

<section class="s-cta" id="register" aria-labelledby="register-title" data-slide>
  <div class="wrap s-cta__inner">
    <h2 id="register-title" data-reveal="mask">Put your name on <span data-accent>the next one</span></h2>
    <form class="s-cta__form" data-reveal>
      <label for="register-email">Email address</label>
      <div>
        <input id="register-email" type="email" required placeholder="you@example.com" autocomplete="email">
        <button type="submit">Register interest</button>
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
  document.querySelectorAll("[data-scrub]").forEach(function (el) { var put = function (p) { el.style.setProperty("--progress", p.toFixed(4)); el.dispatchEvent(new CustomEvent("scrub", { detail: p })); }; var st = ST.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: function (self) { put(self.progress); } }); put(st.progress); });
  var feel = { heavy: 0.045, quick: 0.2 };
  document.querySelectorAll("[data-feel]").forEach(function (el) { var l = feel[el.getAttribute("data-feel")]; if (l) ST.create({ trigger: el, start: "top 55%", end: "bottom 45%", onToggle: function (self) { lenis.options.lerp = self.isActive ? l : 0.1; } }); });
  var layer = 2;
  document.querySelectorAll("[data-slide]").forEach(function (el) { var prev = el.previousElementSibling; el.style.zIndex = layer++; gsap.fromTo(el, { y: "12vh" }, { y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: true } }); if (!prev) return; var chrome = Array.prototype.some.call(prev.querySelectorAll("*"), function (n) { return getComputedStyle(n).position === "fixed"; }); if (chrome) return; var stick = function () { prev.style.top = (window.innerHeight - prev.offsetHeight) + "px"; }; prev.classList.add("is-under"); stick(); window.addEventListener("resize", stick); ST.create({ trigger: el, start: "top top", onEnter: function () { prev.style.visibility = "hidden"; }, onLeaveBack: function () { prev.style.visibility = ""; } }); var shade = document.createElement("div"); shade.className = "slide-shade"; prev.appendChild(shade); gsap.fromTo(shade, { opacity: 0 }, { opacity: 0.65, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } }); });
  var atEnd = function () { if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) { gsap.to(els, { yPercent: 0, y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.out", overwrite: "auto" }); window.removeEventListener("scroll", atEnd); } };
  window.addEventListener("scroll", atEnd, { passive: true });
  atEnd();
  return function () { window.removeEventListener("scroll", atEnd); gsap.ticker.remove(tick); ST.getAll().forEach(function (t) { t.kill(); }); lenis.destroy(); };
}
initMotion({ gsap: window.gsap, ScrollTrigger: window.ScrollTrigger, Lenis: window.Lenis });
</script>
<script>
(function () {
const root = document.querySelector(".s-showcase");
const track = root.querySelector(".s-showcase__track");
root.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => {
  const item = track.querySelector(".s-showcase__item");
  track.scrollBy({ left: Number(b.dataset.step) * (item.offsetWidth + 24), behavior: "smooth" });
}));
const turn = root.querySelector('[data-tool="turn"]');
turn.addEventListener("click", () => {
  root.classList.remove("is-turning");
  void root.offsetWidth;
  root.classList.add("is-turning");
});
root.addEventListener("transitionend", (e) => { if (e.propertyName === "transform") root.classList.remove("is-turning"); });
const night = root.querySelector('[data-tool="night"]');
night.addEventListener("click", () => {
  const on = night.getAttribute("aria-pressed") !== "true";
  night.setAttribute("aria-pressed", String(on));
  root.classList.toggle("is-night", on);
});
const input = root.querySelector(".s-showcase__engrave input");
input.addEventListener("input", () => {
  const text = input.value.trim();
  root.querySelectorAll(".s-showcase__engraving").forEach((s) => { s.textContent = text; });
  root.classList.toggle("is-engraved", Boolean(text));
});
})();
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
<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/" } }</script>
<script type="module">
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const root = document.querySelector(".s-hero");
const scrub = root.querySelector("[data-scrub]");
const canvas = root.querySelector("[data-scene]");
const cut = root.querySelector(".s-hero__cut");
const chapters = [...root.querySelectorAll(".s-hero__chapter")];
const spots = [...root.querySelectorAll(".s-hero__spot")];
const marks = [...root.querySelectorAll(".s-hero__lines g")];
const menu = root.querySelector(".s-hero__menu");
const panel = root.querySelector(".s-hero__panel");
const ready = () => document.dispatchEvent(new Event("scene:ready"));

menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  menu.firstElementChild.textContent = open ? "[–]" : "[+]";
  panel.hidden = !open;
});
panel.addEventListener("click", (e) => { if (e.target.closest("a")) menu.click(); });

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
  const dial = new THREE.MeshStandardMaterial({ transparent: true, map: dialMap, bumpMap: dialBump, bumpScale: 1.5, metalness: 0.45, roughness: 0.34 });
  const flange = new THREE.MeshStandardMaterial({ transparent: true, color: 0x0b1840, metalness: 0.4, roughness: 0.45, side: THREE.DoubleSide });
  const lume = new THREE.MeshStandardMaterial({ transparent: true, color: 0xe9f2ec, metalness: 0, roughness: 0.55 });
  const glass = new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0.14, roughness: 0, metalness: 0, clearcoat: 1, clearcoatRoughness: 0, ior: 1.77, envMapIntensity: 2.4, depthWrite: false });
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

  let wide = false, visible = true, w = 1, h = 1;
  const size = () => {
    w = canvas.clientWidth; h = canvas.clientHeight;
    renderer.setSize(w, h, false);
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
      s.tx = mix(-0.3, 0.25, t) - (W ? 0.95 : 0); s.ty = mix(0.4, 0, t) - (W ? 0 : 0.6); s.env = mix(1.7, 2.1, t); s.exp = 1.12;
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
    glass.opacity = 0.14 * (1 - s.iso);
    rotor.rotation.z = progress * 18;
    gears.forEach((g, i) => { g.rotation.z = progress * (i % 2 ? -26 : 17); });
    balance.rotation.z = Math.sin(progress * 160) * 1.1;
    scene.environmentRotation.y = s.env;
    key.position.set(Math.sin(s.env) * 6, 4 + Math.cos(s.env * 1.3) * 2, Math.cos(s.env) * 6);
    renderer.toneMappingExposure = s.exp * (0.35 + 0.65 * ent);
    camera.position.set(s.cx, s.cy, s.cz + 5 * (1 - ent));
    camera.lookAt(s.tx, s.ty, 0);
    renderer.render(scene, camera);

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

- No issues found by the automatic checks.

## Keep building

Paste this line into your next request to keep the same palette, type and stack:

```text
druve-project {"v":1,"title":"Oktav","palette":"obsidian-steel","fonts":"precision","stack":"html","accent":null}
```

Nothing was run or previewed. Open the page and look at it in both themes before shipping.
