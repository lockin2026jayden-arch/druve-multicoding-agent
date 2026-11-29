# Ninefold Atelier

Built 5 of 5 section(s) in 5 model call(s).

## Design decisions

- **What:** landing page, bold register, single HTML file
- **Palette:** noir and antique gold (light and dark)
- **Type:** Cormorant Garamond for headings, Manrope for text
- **Scroll:** smooth scrolling with Lenis and GSAP ScrollTrigger (reveals, parallax, pinning)
- **Depth:** flat 2D
- **Sections:** hero → features → showcase → how → cta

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
<title>Ninefold Atelier</title>
<script>(function(){try{var k="site-theme",s=localStorage.getItem(k),d=window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",s||(d?"dark":"light"))}catch(e){document.documentElement.setAttribute("data-theme","light")}})();</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;700&family=Manrope:wght@400;700&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lenis@1.3.28/dist/lenis.css">
<style>
:root, [data-theme="light"] { --bg: #F6F2EA; --surface: #FFFDF8; --ink: #141210; --muted: #5C5548; --line: #E2D9C6; --accent: #7D5E17; --accent-ink: #FFFDF8; }
[data-theme="dark"] { --bg: #0C0B09; --surface: #16140F; --ink: #EFE7D6; --muted: #A89F8C; --line: #2C281F; --accent: #C9A24B; --accent-ink: #0C0B09; }
:root {
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body: 'Manrope', ui-sans-serif, sans-serif;
  --display-weight: 400;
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
.motion [data-reveal] { transition: opacity var(--dur-3) var(--ease), transform var(--dur-3) var(--ease); }
.motion [data-reveal]:not(.is-in) { opacity: 0; transform: translateY(24px); }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }

.s-hero { min-height: 100svh; display: grid; grid-template-rows: auto 1fr; overflow: clip; }
.s-hero__nav { display: flex; justify-content: space-between; align-items: baseline; padding-block: var(--space-5); }
.s-hero__mark { font-family: var(--font-display); font-size: var(--step-2); text-decoration: none; letter-spacing: 0.02em; }
.s-hero__mark em { color: var(--accent); }
.s-hero ul { display: none; gap: var(--space-5); margin: 0; padding: 0; list-style: none; font-size: var(--step--1); letter-spacing: 0.14em; text-transform: uppercase; }
.s-hero ul a { text-decoration: none; color: var(--muted); transition: color var(--dur-1) var(--ease); }
.s-hero ul a:hover { color: var(--ink); }
.s-hero__stage { position: relative; display: grid; align-content: end; gap: var(--space-4); padding-block: var(--space-7); }
.s-hero__kicker { margin: 0; color: var(--accent); font-size: var(--step--1); letter-spacing: 0.22em; text-transform: uppercase; }
.s-hero h1 { position: relative; z-index: 1; margin: 0; max-width: 11ch; font-size: var(--step-5); }
.s-hero h1 span { display: block; padding-left: 1.2em; font-style: italic; color: var(--accent); }
.s-hero__lede { position: relative; z-index: 1; max-width: 36ch; color: var(--muted); }
.s-hero__actions { position: relative; z-index: 1; display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-5); }
.s-hero__cta { padding: var(--space-3) var(--space-5); border-radius: var(--radius-pill); background: var(--ink); color: var(--bg); text-decoration: none; transition: background var(--dur-2) var(--ease), color var(--dur-2) var(--ease); }
.s-hero__cta:hover { background: var(--accent); color: var(--accent-ink); }
.s-hero__link { text-decoration-color: var(--accent); }
.s-hero__wheel { position: absolute; top: 0; right: -18%; width: 64vw; color: var(--accent); opacity: 0.4; pointer-events: none; }
.s-hero__balance { transform-box: view-box; transform-origin: 160px 160px; animation: s-hero-swing 1.4s ease-in-out 2.4s infinite alternate; }
.s-hero__wheel .draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: s-hero-draw 2.6s var(--ease) 0.2s forwards; }
@keyframes s-hero-draw { to { stroke-dashoffset: 0; } }
@keyframes s-hero-swing { from { rotate: -12deg; } to { rotate: 12deg; } }
@media (min-width: 48rem) {
  .s-hero ul { display: flex; }
  .s-hero__stage { align-content: center; }
  .s-hero__wheel { top: 50%; right: -6%; width: 40rem; translate: 0 -50%; opacity: 0.75; }
}
@media (prefers-reduced-motion: reduce) {
  .s-hero__wheel .draw { animation: none; stroke-dashoffset: 0; }
  .s-hero__balance { animation: none; }
}

.s-features { padding-block: var(--space-8); border-top: 1px solid var(--line); }
.s-features__grid { display: grid; gap: var(--space-6); }
.s-features__kicker { margin: 0 0 var(--space-3); color: var(--accent); font-size: var(--step--1); letter-spacing: 0.22em; text-transform: uppercase; }
.s-features h2 { max-width: 12ch; font-size: var(--step-4); }
.s-features h2 em { color: var(--accent); }
.s-features__list { display: grid; margin: 0; padding: 0; list-style: none; }
.s-features li { display: grid; grid-template-columns: 4rem 1fr; gap: var(--space-4); padding-block: var(--space-5); border-bottom: 1px solid var(--line); }
.s-features li:first-child { border-top: 1px solid var(--line); }
.s-features__num { font-family: var(--font-display); font-size: var(--step-3); font-style: italic; line-height: 1; color: var(--accent); }
.s-features h3 { margin-bottom: var(--space-2); font-size: var(--step-2); }
.s-features li p { margin: 0; color: var(--muted); }
@media (min-width: 48rem) {
  .s-features__grid { grid-template-columns: 5fr 7fr; gap: var(--space-7); }
  .s-features__head { position: sticky; top: var(--space-7); align-self: start; }
}

.s-showcase { padding-block: var(--space-8); }
.s-showcase h2 { max-width: 14ch; margin-bottom: var(--space-6); font-size: var(--step-4); }
.s-showcase h2 em { color: var(--accent); }
.s-showcase__grid { display: grid; gap: var(--space-5); }
.s-showcase__panel { display: grid; gap: var(--space-4); margin: 0; padding: var(--space-5); border: 1px solid var(--line); background: var(--surface); color: var(--accent); }
.s-showcase__panel--a { border-radius: var(--radius-l); }
.s-showcase__panel--b { border-radius: var(--radius-s); }
.s-showcase__panel--c { border-radius: var(--radius-m) var(--radius-s) var(--radius-l) var(--radius-s); }
.s-showcase svg { width: 100%; height: auto; }
.s-showcase figcaption { color: var(--muted); font-size: var(--step--1); }
.s-showcase strong { display: block; margin-bottom: var(--space-1); font-family: var(--font-display); font-size: var(--step-2); font-weight: var(--display-weight); color: var(--ink); }
.s-showcase .draw { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 2.4s var(--ease); }
.s-showcase.is-drawn .draw { stroke-dashoffset: 0; }
@media (min-width: 48rem) {
  .s-showcase__grid { grid-template-columns: 7fr 5fr; grid-template-areas: "a b" "a c"; }
  .s-showcase__panel--a { grid-area: a; grid-template-rows: 1fr auto; }
  .s-showcase__panel--a svg { height: 100%; }
  .s-showcase__panel--b { grid-area: b; margin-top: var(--space-7); }
  .s-showcase__panel--c { grid-area: c; }
}
@media (prefers-reduced-motion: reduce) {
  .s-showcase .draw { stroke-dashoffset: 0; transition: none; }
}

.s-how { padding-block: var(--space-8); border-block: 1px solid var(--line); background: var(--surface); }
.s-how h2 { max-width: 14ch; font-size: var(--step-4); }
.s-how h2 em { color: var(--accent); }
.s-how__thread { display: none; width: 100%; height: 2.5rem; margin-block: var(--space-5); color: var(--accent); }
.s-how__thread path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 2.4s var(--ease); }
.s-how.is-drawn .s-how__thread path { stroke-dashoffset: 0; }
.s-how__steps { display: grid; gap: var(--space-6); margin: var(--space-6) 0 0; padding: 0; list-style: none; }
.s-how li span { font-family: var(--font-display); font-size: var(--step-2); font-style: italic; color: var(--accent); }
.s-how h3 { margin-block: var(--space-2); font-size: var(--step-2); }
.s-how li p { margin: 0; color: var(--muted); font-size: var(--step--1); }
@media (min-width: 48rem) {
  .s-how__thread { display: block; }
  .s-how__steps { grid-template-columns: repeat(4, 1fr); margin-top: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .s-how__thread path { stroke-dashoffset: 0; transition: none; }
}

.s-cta { padding-top: var(--space-8); }
.s-cta__inner { display: grid; justify-items: center; gap: var(--space-4); padding-bottom: var(--space-8); text-align: center; }
.s-cta__crown { width: 3.5rem; color: var(--accent); }
.s-cta h2 { max-width: 16ch; margin: 0; font-size: var(--step-5); }
.s-cta h2 em { color: var(--accent); }
.s-cta__inner p { margin: 0 auto; color: var(--muted); }
.s-cta__button { margin-top: var(--space-4); padding: var(--space-4) var(--space-6); border-radius: var(--radius-pill); background: var(--accent); color: var(--accent-ink); text-decoration: none; letter-spacing: 0.04em; transition: background var(--dur-2) var(--ease), color var(--dur-2) var(--ease); }
.s-cta__button:hover { background: var(--ink); color: var(--bg); }
.s-cta__foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-4); padding-block: var(--space-5); border-top: 1px solid var(--line); color: var(--muted); font-size: var(--step--1); }
.s-cta__foot nav { display: flex; gap: var(--space-5); }
.s-cta__foot a { color: inherit; text-decoration: none; }
.s-cta__foot a:hover { color: var(--ink); }
</style>
</head>
<body>
<main>
<header class="s-hero">
  <nav class="wrap s-hero__nav" aria-label="Primary">
    <a class="s-hero__mark" href="#top">Ninefold <em>Atelier</em></a>
    <ul>
      <li><a href="#craft">Craft</a></li>
      <li><a href="#movements">Movements</a></li>
      <li><a href="#commission">Commission</a></li>
    </ul>
  </nav>
  <div class="wrap s-hero__stage" id="top">
    <p class="s-hero__kicker" data-reveal>Independent watchmaking</p>
    <h1 data-reveal>Time, <span>finished by hand.</span></h1>
    <p class="s-hero__lede" data-reveal>Ninefold Atelier makes a small number of mechanical watches. Each movement is decorated, assembled and regulated at a single bench.</p>
    <div class="s-hero__actions" data-reveal>
      <a class="s-hero__cta" href="#commission">Begin a commission</a>
      <a class="s-hero__link" href="#movements">See the movements</a>
    </div>
    <svg class="s-hero__wheel" data-parallax="0.25" viewBox="0 0 320 320" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="A hand-drawn balance wheel and hairspring">
      <g class="s-hero__balance">
        <path class="draw" pathLength="1" stroke-width="1.6" d="M160 22c78 1 137 61 138 137s-62 140-139 139S21 236 22 159 84 21 160 22Z"/>
        <path class="draw" pathLength="1" stroke-width="1" d="M160 58c56 0 101 45 102 101s-46 103-103 102-101-47-100-103S104 58 160 58Z"/>
        <path class="draw" pathLength="1" stroke-width="1.2" d="M160 60c-2 34 1 66 0 98s2 66 0 97M63 161c33-2 64 1 97-1s65 2 96 0"/>
        <path class="draw" pathLength="1" stroke-width="1" d="M160 160c5-1 9 3 8 8s-7 10-14 9-12-8-11-16 9-15 19-15 19 9 19 20-9 22-22 23-25-9-26-22 7-28 24-30 32 7 33 25-9 34-29 36"/>
        <circle cx="160" cy="160" r="6" stroke-width="1.4"/>
        <circle cx="160" cy="40" r="4"/><circle cx="280" cy="160" r="4"/><circle cx="160" cy="280" r="4"/><circle cx="40" cy="160" r="4"/>
      </g>
    </svg>
  </div>
</header>

<section class="s-features" id="craft" aria-labelledby="s-features-title">
  <div class="wrap s-features__grid">
    <div class="s-features__head" data-reveal>
      <p class="s-features__kicker">The craft</p>
      <h2 id="s-features-title">Slow work, visible <em>under the glass.</em></h2>
    </div>
    <ol class="s-features__list">
      <li data-reveal>
        <span class="s-features__num" aria-hidden="true">I</span>
        <div><h3>Decorated by hand</h3><p>Bridges are bevelled and polished with wood and paste, then striped with Geneva waves, so every edge catches the light on its own terms.</p></div>
      </li>
      <li data-reveal>
        <span class="s-features__num" aria-hidden="true">II</span>
        <div><h3>One bench, one watchmaker</h3><p>Whoever finishes a movement also assembles and regulates it, and signs the bridge when the work is done.</p></div>
      </li>
      <li data-reveal>
        <span class="s-features__num" aria-hidden="true">III</span>
        <div><h3>Made to be opened</h3><p>A sapphire caseback shows the movement at work, and every part is made to be serviced rather than replaced.</p></div>
      </li>
    </ol>
  </div>
</section>

<section class="s-showcase" id="movements" aria-labelledby="s-showcase-title">
  <div class="wrap">
    <h2 id="s-showcase-title" data-reveal>Three calibres, <em>one pair of hands.</em></h2>
    <div class="s-showcase__grid">
      <figure class="s-showcase__panel s-showcase__panel--a" data-parallax="0.1">
        <svg viewBox="0 0 240 200" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path class="draw" pathLength="1" stroke-width="1.4" d="M84 28c38-1 66 28 66 66s-29 67-67 67-66-30-66-68 29-64 67-65Z"/>
          <path class="draw" pathLength="1" d="M84 58c20 0 35 16 35 36s-16 36-36 36-35-17-35-37 16-35 36-35Z"/>
          <path class="draw" pathLength="1" stroke-width="1.2" d="M172 96c22 0 40 17 40 39s-18 40-40 40-40-18-40-40 18-39 40-39Z"/>
          <path class="draw" pathLength="1" d="M84 94c30 10 58 22 88 41M150 60c20-14 40-16 58-6"/>
          <circle cx="84" cy="94" r="4"/><circle cx="172" cy="135" r="4"/><circle cx="208" cy="54" r="3"/>
        </svg>
        <figcaption><strong>Calibre N.1</strong>Manual winding, hours and minutes. The plainest dial, and the most finishing on the bridges beneath it.</figcaption>
      </figure>
      <figure class="s-showcase__panel s-showcase__panel--b" data-parallax="0.2">
        <svg viewBox="0 0 240 160" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path class="draw" pathLength="1" stroke-width="1.4" d="M120 18c34 0 62 28 62 62s-28 62-62 62-62-28-62-62 28-62 62-62Z"/>
          <path class="draw" pathLength="1" d="M120 96c11 0 20 9 20 20s-9 20-20 20-20-9-20-20 9-20 20-20Z"/>
          <path class="draw" pathLength="1" d="M120 80c0-20 1-38 0-52M120 116c6-5 10-11 13-17"/>
        </svg>
        <figcaption><strong>Calibre N.2</strong>Small seconds at six o'clock, driven by a wheel of its own.</figcaption>
      </figure>
      <figure class="s-showcase__panel s-showcase__panel--c" data-parallax="0.15">
        <svg viewBox="0 0 240 160" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path class="draw" pathLength="1" stroke-width="1.4" d="M40 112c18-56 142-58 160 0"/>
          <path class="draw" pathLength="1" d="M96 98c-12-26 10-50 34-44-16 6-22 26-12 42 6 8 16 12 26 10-14 12-38 6-48-8Z"/>
          <path class="draw" pathLength="1" d="M40 112c52 8 108 8 160 0"/>
        </svg>
        <figcaption><strong>Calibre N.3</strong>A hand-engraved moon disc, set once and left to follow the sky.</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="s-how" aria-labelledby="s-how-title">
  <div class="wrap">
    <h2 id="s-how-title" data-reveal>From a letter <em>to your wrist.</em></h2>
    <svg class="s-how__thread" viewBox="0 0 1000 40" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
      <path pathLength="1" stroke-width="1.4" d="M4 22c80-10 150 8 240-2s170 9 260 0 170-11 250 1 160 6 242-4"/>
    </svg>
    <ol class="s-how__steps">
      <li data-reveal><span aria-hidden="true">I</span><h3>Conversation</h3><p>You tell us how you will wear it. We listen for weight, size and the dial you keep picturing.</p></li>
      <li data-reveal><span aria-hidden="true">II</span><h3>Drawing</h3><p>Pencil sketches first, then a final drawing you approve before any metal is cut.</p></li>
      <li data-reveal><span aria-hidden="true">III</span><h3>Making</h3><p>The movement is decorated, assembled and regulated at the bench, and we write as it takes shape.</p></li>
      <li data-reveal><span aria-hidden="true">IV</span><h3>Handover</h3><p>A final regulation, then it is placed in your hands or sent to you insured.</p></li>
    </ol>
  </div>
</section>

<footer class="s-cta" id="commission" aria-labelledby="s-cta-title">
  <div class="wrap s-cta__inner">
    <svg class="s-cta__crown" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
      <path d="M14 24c11-2 25-2 36 0 2 6 2 12 0 18-11 2-25 2-36 0-2-6-2-12 0-18Z"/>
      <path d="M22 24c-1 6-1 12 0 18M30 23c-1 7 0 13 0 19M38 24c0 6 0 12-1 18M46 24c1 6 1 12 0 18"/>
      <path d="M25 42c0 5 1 9 7 11 6-2 7-6 7-11"/>
    </svg>
    <h2 id="s-cta-title" data-reveal>Every commission begins <em>with a letter.</em></h2>
    <p data-reveal>Tell us about the watch you have in mind. We read every letter at the bench, and we answer them ourselves.</p>
    <a class="s-cta__button" href="mailto:atelier@ninefold.example" data-reveal>Write to the atelier</a>
  </div>
  <div class="wrap s-cta__foot">
    <span>Ninefold Atelier</span>
    <nav aria-label="Footer"><a href="#craft">Craft</a><a href="#movements">Movements</a><a href="#top">Back to top</a></nav>
  </div>
</footer>
</main>
<button class="theme-toggle" type="button" aria-label="Switch light or dark theme" onclick="toggleTheme()"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 1 0 0 17z" fill="currentColor"/><circle cx="12" cy="12" r="8.5"/></svg></button>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.3.28/dist/lenis.min.js"></script>
<script>
function toggleTheme(){var r=document.documentElement,n=r.getAttribute("data-theme")==="dark"?"light":"dark";r.setAttribute("data-theme",n);try{localStorage.setItem("site-theme",n)}catch(e){}}
function initMotion(libs) {
  var els = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var show = function () { els.forEach(function (el) { el.classList.add("is-in"); }); return function () {}; };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return show();
  if (!libs || !libs.gsap || !libs.ScrollTrigger || !libs.Lenis) return show();
  var gsap = libs.gsap, ST = libs.ScrollTrigger;
  gsap.registerPlugin(ST);
  var lenis = new libs.Lenis();
  lenis.on("scroll", ST.update);
  var tick = function (t) { lenis.raf(t * 1000); };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  els.forEach(function (el) { var onScreen = el.getBoundingClientRect().top < window.innerHeight; gsap.fromTo(el, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: onScreen ? "top bottom" : "top 85%", once: true } }); });
  document.querySelectorAll("[data-parallax]").forEach(function (el) { var s = parseFloat(el.getAttribute("data-parallax")) || 0.2; gsap.to(el, { yPercent: -s * 100, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }); });
  document.querySelectorAll("[data-pin]").forEach(function (el) { ST.create({ trigger: el, start: "top top", end: "+=100%", pin: true }); });
  var atEnd = function () { if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) { gsap.to(els, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", overwrite: "auto" }); window.removeEventListener("scroll", atEnd); } };
  window.addEventListener("scroll", atEnd, { passive: true });
  atEnd();
  return function () { window.removeEventListener("scroll", atEnd); gsap.ticker.remove(tick); ST.getAll().forEach(function (t) { t.kill(); }); lenis.destroy(); };
}
initMotion({ gsap: window.gsap, ScrollTrigger: window.ScrollTrigger, Lenis: window.Lenis });
</script>
<script>
(function () {
const section = document.querySelector('.s-showcase');
const io = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) { section.classList.add('is-drawn'); io.disconnect(); }
}, { threshold: 0.15 });
io.observe(section);
})();
</script>
<script>
(function () {
const section = document.querySelector('.s-how');
const io = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) { section.classList.add('is-drawn'); io.disconnect(); }
}, { threshold: 0.2 });
io.observe(section);
})();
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
druve-project {"v":1,"title":"Ninefold Atelier","palette":"noir-gold","fonts":"luxury","stack":"html","accent":null}
```

Nothing was run or previewed. Open the page and look at it in both themes before shipping.
