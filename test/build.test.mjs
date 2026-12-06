// Build mode: plain-language request -> finished frontend code. Everything
// except section writing is deterministic, so most of this needs no model.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';

import { handleMessage, __internals } from '../index.mjs';
import { startMockProvider } from './mock-provider.mjs';

const B = __internals.build;
const plan = (text) => {
  const r = B.buildPlan(text);
  assert.ok(r.ok, `expected a plan for: ${text}`);
  return r.plan;
};

// ------------------------------------------------------------ taste library

test('every palette is legible in both themes', () => {
  for (const [id, p] of Object.entries(B.PALETTES)) {
    for (const theme of ['light', 'dark']) {
      const t = p[theme];
      const check = (fg, bg, min, what) => {
        const r = B.contrastRatio(t[fg], t[bg]);
        assert.ok(r >= min, `${id}/${theme}: ${what} is ${r.toFixed(2)}:1, needs ${min}:1`);
      };
      check('ink', 'bg', 7, 'ink on bg');
      check('ink', 'surface', 7, 'ink on surface');
      check('muted', 'bg', 4.5, 'muted on bg');
      check('muted', 'surface', 4.5, 'muted on surface');
      check('accentInk', 'accent', 4.5, 'accent-ink on accent');
      check('accent', 'bg', 3, 'accent on bg');
    }
  }
});

test('no palette is purple on white, and no font pair uses a banned font', () => {
  for (const [id, p] of Object.entries(B.PALETTES)) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(p.light.accent.slice(i, i + 2), 16));
    const purple = b > g + 40 && r > g + 20;
    assert.ok(!purple, `${id} has a purple accent on a light background`);
  }
  for (const [id, f] of Object.entries(B.FONT_PAIRS)) {
    for (const face of [f.display, f.body, f.accent]) {
      assert.ok(!B.BANNED_FONTS.includes(face), `${id} uses banned font ${face}`);
    }
  }
});

test('every font pair carries one of the preferred faces, and mixes a script or handwritten accent', () => {
  const preferred = ['Syncopate', 'Cinzel Decorative', 'Monsieur La Doulaise', 'Oooh Baby', 'Shadows Into Light', 'Gloria Hallelujah'];
  const scripts = ['Monsieur La Doulaise', 'Oooh Baby', 'Shadows Into Light', 'Gloria Hallelujah'];
  for (const [id, f] of Object.entries(B.FONT_PAIRS)) {
    assert.ok([f.display, f.accent].some((x) => preferred.includes(x)), `${id} uses none of the preferred faces`);
    assert.ok(scripts.includes(f.accent), `${id} accent ${f.accent} is not a script or handwritten face`);
    assert.ok(!preferred.includes(f.body), `${id} sets body text in a display face`);
  }
  const p = plan('a landing page for a bakery called Crumb');
  const prompt = B.buildSectionPrompt(p, p.sections[0]);
  assert.match(prompt, /<span data-accent>/);
  assert.match(prompt, /--font-accent/);
  const html = B.assemble(p, p.sections.map((def) => ({ def, section: { html: `<section class="s-${def.id}"></section>`, css: '', js: '' } })))[0].content;
  assert.match(html, /family=Oooh\+Baby:wght@400/, 'the accent face is loaded');
  assert.match(html, /--font-accent: 'Oooh Baby', cursive;/);
  assert.match(html, /\[data-accent\] \{ font-family: var\(--font-accent\)/);
});

test('the intro screen comes with cinematic and 3D pages, or on request, and only the drawing costs a call', () => {
  assert.equal(plan('a cinematic landing page for a watch brand').sections[0].id, 'intro');
  assert.equal(plan('a landing page for a bakery with a loading screen').sections[0].id, 'intro');
  assert.notEqual(plan('a landing page for a bakery').sections[0].id, 'intro');
  assert.notEqual(plan('a cinematic landing page for a watch brand, no intro').sections[0].id, 'intro');
  const p = plan('a cinematic landing page for a watch brand');
  const prompt = B.buildSectionPrompt(p, p.sections[0]);
  assert.match(prompt, /blueprint/);
  assert.match(prompt, /pathLength="1"/);
  assert.doesNotMatch(prompt, /data-scrub/, 'the intro prompt stays short');
  const html = B.assemble(p, p.sections.map((def) => ({ def, section: { html: `<div class="s-${def.id}"></div>`, css: '', js: '' } })))[0].content;
  assert.match(html, /function initIntro\(\)/);
  assert.match(html, /"intro:done"/);
  assert.match(html, /scene:ready/);
});

test('a studio-lit 3D section gets the realism and shot rules and room to finish', () => {
  const p = plan('a cinematic 3D landing page for a camera brand');
  const scene = p.sections.find((s) => s.threeD);
  const prompt = B.buildSectionPrompt(p, scene);
  for (const re of [/scene kit/, /studio\(st\)/, /bevel every hard edge/, /hard cuts/, /ready\(st\)/, /follow\(\)\.enter/, /Do not re-implement/]) assert.match(prompt, re);
  assert.ok(B.BUILD_LIMITS.maxSceneContinuations > B.BUILD_LIMITS.maxContinuations);
  assert.equal(p.paletteId, 'obsidian-steel');
  assert.ok(p.darkFirst);
});

// ------------------------------------------------------- reading the request

test('a plain landing request picks the subject palette, the default stack and native scroll', () => {
  const p = plan('a landing page for a small-batch coffee roaster called Ember & Oak, with pricing');
  assert.equal(p.kind, 'landing');
  assert.equal(p.register, 'bold');
  assert.equal(p.stack, 'html');
  assert.equal(p.scrollTier, 'native');
  assert.equal(p.depthTier, 'none');
  assert.equal(p.paletteId, 'paper-terracotta');
  assert.equal(p.title, 'Ember & Oak');
  assert.deepEqual(p.sections.map((s) => s.id), ['hero', 'features', 'how', 'pricing', 'cta']);
});

test('"heavy" scrolling is separated from ordinary scrolling', () => {
  assert.equal(plan('a cinematic landing page for a watch brand').scrollTier, 'heavy');
  assert.equal(plan('a landing page with parallax and pinned sections').scrollTier, 'heavy');
  assert.equal(plan('a landing page for a bakery').scrollTier, 'native');
  assert.equal(plan('a landing page that scrolls normally for a law firm').scrollTier, 'native');
});

test('3D is tiered: WebGL, CSS depth, or none, and 3D printing is a subject, not a scene', () => {
  const webgl = plan('a 3D landing page for a sneaker configurator in Next.js');
  assert.equal(webgl.depthTier, 'webgl');
  assert.equal(webgl.stack, 'next');
  assert.equal(webgl.sections[0].id, 'intro', 'a 3D page opens on an intro screen');
  assert.ok(webgl.sections[1].threeD, 'the first content section owns the scene');
  assert.equal(webgl.sections.filter((s) => s.threeD).length, 1, 'and only that one');
  assert.equal(plan('a landing page with tilt cards for a studio').depthTier, 'css3d');
  assert.equal(plan('a landing page for a 3D printing service').depthTier, 'none');
});

test('app screens and components are restrained; non-UI work is declined honestly', () => {
  const app = plan('an admin dashboard for a dental clinic');
  assert.equal(app.kind, 'app');
  assert.equal(app.register, 'restrained');
  assert.deepEqual(app.sections.map((s) => s.id), ['shell', 'main', 'detail']);
  assert.equal(app.paletteId, 'ink-navy');

  const comp = plan('a pricing table component in React');
  assert.equal(comp.kind, 'component');
  assert.equal(comp.stack, 'vite');

  assert.equal(B.buildPlan('write a python script that renames files').reason, 'not-ui');
  assert.equal(B.buildPlan('   ').reason, 'empty');
});

test('unmatched subjects get a stable but varied palette', () => {
  const a = plan('a landing page for Zorbly');
  assert.equal(plan('a landing page for Zorbly').paletteId, a.paletteId, 'same request, same palette');
  const picks = new Set(['Zorbly', 'Quill', 'Mopsy', 'Trellis', 'Vantor', 'Ploof'].map((n) => plan(`a landing page for ${n}`).paletteId));
  assert.ok(picks.size >= 3, `unrelated projects should not share one look (got ${[...picks]})`);
});

test('a brand colour becomes the accent, adjusted only as far as legibility needs', () => {
  const p = plan('a landing page for my app, brand colour #F5C518');
  assert.equal(p.accent, '#F5C518');
  for (const theme of ['light', 'dark']) {
    assert.ok(B.contrastRatio(p.tokens[theme].accent, p.tokens[theme].bg) >= 3, `${theme} accent legible`);
    assert.ok(B.contrastRatio(p.tokens[theme].accentInk, p.tokens[theme].accent) >= 4.5, `${theme} accent-ink legible`);
  }
  assert.ok(p.notes.some((n) => /adjusted/.test(n)), 'a yellow on a light background must be darkened, and say so');
});

test('the project line from a previous build keeps palette, fonts and stack', () => {
  const first = plan('a landing page for a forest school, in Next.js');
  const line = `druve-project ${JSON.stringify({ v: 1, title: first.title, palette: first.paletteId, fonts: first.fontsId, stack: first.stack, accent: null })}`;
  const next = plan(`add a pricing section to the landing page\n${line}`);
  assert.equal(next.paletteId, first.paletteId);
  assert.equal(next.fontsId, first.fontsId);
  assert.equal(next.stack, 'next');
  assert.ok(!next.request.includes('druve-project'), 'the summary line is not sent to the model as part of the request');
});

// ------------------------------------------------------------ parsing replies

test('a section reply is parsed by markers, with fences stripped and truncation noticed', () => {
  const ok = B.parseSection('```text\n=====HTML=====\n<section class="s-hero"></section>\n=====CSS=====\n.s-hero{}\n=====JS=====\n\n=====END=====\n```', 'html');
  assert.equal(ok.ok, true);
  assert.equal(ok.complete, true);
  assert.equal(ok.html, '<section class="s-hero"></section>');
  assert.equal(ok.js, '');

  const cut = B.parseSection('=====HTML=====\n<section class="s-hero"></section>\n=====CSS=====\n.s-hero{', 'html');
  assert.equal(cut.ok, true);
  assert.equal(cut.complete, false);

  assert.equal(B.parseSection('sorry, here is some prose', 'html').ok, false);
  assert.equal(B.parseSection('=====JSX=====\nconst x = 1;\n=====END=====', 'next').ok, false, 'a component needs a default export');
});

test('a continuation is joined without duplicating the overlap', () => {
  const soFar = 'abcdefghijklmnopqrstuvwxyz0123456789';
  assert.equal(B.stitch(soFar, 'uvwxyz0123456789-rest'), `${soFar}-rest`);
  assert.equal(B.stitch(soFar, '-rest'), `${soFar}-rest`);
});

// ------------------------------------------------------------ quality pass

test('the quality pass fixes slop mechanically instead of paying for a retry', () => {
  const p = plan('a landing page for a bakery');
  const def = p.sections[0];
  const { section, issues } = B.lintSection(p, def, {
    html: '<!-- c --><link rel="stylesheet" href="x.css"><section class="s-hero"><h2 style="font-family: Inter; color: #000">Hi 🚀 ©</h2><a href="#cafe">x</a></section>',
    css: '/* c */ h2 { font-family: Inter, sans-serif; color: #1F1B16; background: rgba(0,0,0,.5); border-color: white; } #cafe { fill: url(#cafe); } @keyframes spin { from { opacity: 0 } to { opacity: 1 } }',
    js: '',
  });
  assert.doesNotMatch(section.css, /Inter/);
  assert.match(section.css, /font-family: var\(--font-body\)/);
  assert.match(section.css, /color: var\(--ink\)/, '#1F1B16 is the ink token');
  assert.match(section.css, /color-mix\(in srgb, var\(--ink\) 50%, transparent\)/, 'alpha survives as color-mix');
  assert.match(section.css, /url\(#cafe\)/, 'a url reference is not a colour');
  assert.match(section.css, /\.s-hero #cafe/, 'an id selector is scoped, not treated as a colour');
  assert.match(section.css, /from \{ opacity: 0 \}/, 'keyframe steps are not scoped');
  assert.match(section.css, /\.s-hero h2/, 'top-level selectors are scoped');
  assert.doesNotMatch(section.html, /<link|<!--/);
  assert.match(section.html, /style="font-family: var\(--font-body\); color: var\(--ink\)"/);
  assert.match(section.html, /href="#cafe"/, 'an anchor link is left alone');

  const flagged = issues.filter((i) => !i.fixed).map((i) => i.rule);
  assert.ok(flagged.includes('emoji'), 'emoji is flagged');
  const emojiIssue = issues.find((i) => i.rule === 'emoji');
  assert.match(emojiIssue.detail, /1 emoji/, '© is not counted as emoji');
  for (const rule of ['comments', 'external-resources', 'fonts', 'colours', 'scope']) {
    assert.ok(issues.some((i) => i.rule === rule && i.fixed), `${rule} should be fixed`);
  }
});

test('scoping leaves selectors that already carry the scope, and media queries are scoped inside', () => {
  const { css } = B.scopeCss('[data-theme="dark"] .s-hero .x { a: b } @media (min-width: 48rem) { .y { c: d } } .s-hero:hover { e: f } body { g: h }', '.s-hero');
  assert.match(css, /\[data-theme="dark"\] \.s-hero \.x/);
  assert.match(css, /@media \(min-width: 48rem\) \{ \.s-hero \.y/);
  assert.match(css, /\.s-hero:hover/);
  assert.doesNotMatch(css, /\.s-hero \.s-hero/);
  assert.match(css, /\.s-hero \{ g: h \}/, 'a body rule collapses onto the section root');
});

test('generated page scripts are valid JavaScript', () => {
  const p = plan('a cinematic landing page for a watch brand');
  const html = B.assemble(p, p.sections.map((def) => ({ def, section: { html: `<section class="s-${def.id}"></section>`, css: '', js: 'const btn = 1;' } })))[0].content;
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  assert.ok(scripts.length >= 3);
  for (const s of scripts) assert.doesNotThrow(() => new vm.Script(s), `script failed to compile:\n${s.slice(0, 200)}`);
  assert.equal((html.match(/const btn = 1;/g) ?? []).length, p.sections.length);
  assert.equal((html.match(/<script>\n\(function \(\) \{/g) ?? []).length, p.sections.length, 'each section runs in its own scope');
});

// A just-enough DOM for running the page's own motion and hover scripts.
function fakeEl(attrs = {}) {
  const el = {
    attrs: { ...attrs }, children: [], childNodes: [], classes: new Set(), events: [], parentNode: null, className: '',
    style: { props: {}, setProperty(k, v) { this.props[k] = v; }, removeProperty(k) { delete this.props[k]; delete this[k]; } },
    classList: { add: (c) => el.classes.add(c), remove: (c) => el.classes.delete(c), contains: (c) => el.classes.has(c), toggle: (c, on) => (on ? el.classes.add(c) : el.classes.delete(c)) },
    getAttribute: (k) => el.attrs[k] ?? null, setAttribute: (k, v) => { el.attrs[k] = v; }, removeAttribute: (k) => { delete el.attrs[k]; }, hasAttribute: (k) => k in el.attrs,
    appendChild: (c) => { c.parentNode = el; el.children.push(c); el.childNodes = el.children; return c; },
    removeChild: (c) => { el.children = el.children.filter((x) => x !== c); el.childNodes = el.children; c.parentNode = null; },
    get firstChild() { return el.children[0]; },
    querySelector: (sel) => el.children.find((c) => sel.startsWith('.') && c.className === sel.slice(1)) ?? null,
    addEventListener() {}, removeEventListener() {}, dispatchEvent: (e) => { el.events.push(e); },
    getBoundingClientRect: () => ({ left: 100, top: 50, width: 200, height: 100 }),
    closest: (sel) => (sel === '[data-hover]' && 'data-hover' in el.attrs ? el : null),
    offsetHeight: 0,
  };
  return el;
}
class FakeEvent { constructor(type, init) { this.type = type; this.detail = init?.detail; } }
const pageScripts = (plan) => {
  const html = B.assemble(plan, plan.sections.map((def) => ({ def, section: { html: `<section class="s-${def.id}"></section>`, css: '', js: '' } })))[0].content;
  return { html, scripts: [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]) };
};

const city = () => plan('a cinematic 3D landing page for a compact city planner');
function pageKit() {
  const p = plan('a cinematic 3D landing page for a camera brand');
  const html = B.assemble(p, p.sections.map((def) => ({ def, section: { html: `<section class="s-${def.id}"></section>`, css: '', js: def.threeD ? 'import { ready } from "druve/scene-kit"; ready(null);' : '' } })))[0].content;
  return html.match(/"druve\/scene-kit": "data:text\/javascript,([^"]+)"/)[1];
}

test('data-scrub publishes scroll progress to section code, only on heavy pages', () => {
  const heavy = plan('a cinematic landing page for a watch brand');
  const hero = heavy.sections.find((s) => s.id === 'hero');
  assert.match(B.buildSectionPrompt(heavy, hero), /data-scrub/);
  assert.match(B.buildSectionPrompt(heavy, hero), /data-feel="heavy"/);
  assert.match(B.buildSectionPrompt(heavy, hero), /data-slide/);
  const native = plan('a landing page for a bakery called Crumb');
  assert.doesNotMatch(B.buildSectionPrompt(native, native.sections[0]), /data-scrub|data-feel|data-slide(?![rs])/);

  const motion = pageScripts(heavy).scripts.find((s) => s.includes('function initMotion'));
  const triggers = [];
  const scrub = fakeEl();
  const gsap = { registerPlugin() {}, ticker: { add() {}, remove() {}, lagSmoothing() {} }, fromTo() {}, to() {} };
  const ST = { update() {}, getAll: () => [], create(cfg) { const t = { cfg, progress: 0.25 }; triggers.push(t); return t; } };
  function Lenis() { this.on = () => {}; this.raf = () => {}; this.destroy = () => {}; this.stop = () => {}; this.start = () => {}; this.options = {}; }
  const ctx = {
    window: { matchMedia: () => ({ matches: false }), addEventListener() {}, removeEventListener() {}, innerHeight: 800, scrollY: 0, gsap, ScrollTrigger: ST, Lenis },
    document: { documentElement: fakeEl(), querySelector: () => null, querySelectorAll: (sel) => (sel.includes('[data-scrub]') ? [scrub] : []), addEventListener() {}, dispatchEvent() {}, fonts: null },
    CustomEvent: FakeEvent, Event: FakeEvent, getComputedStyle: () => ({}), setTimeout, requestAnimationFrame: () => 0,
  };
  ctx.document.documentElement.scrollHeight = 9000;
  vm.runInNewContext(motion, ctx);
  const t = triggers.find((x) => x.cfg.trigger === scrub);
  assert.ok(t, 'a ScrollTrigger is created for the data-scrub wrapper');
  assert.equal(t.cfg.start, 'top top');
  assert.equal(t.cfg.end, 'bottom bottom');
  assert.equal(scrub.style.props['--progress'], '0.2500', 'starting progress is set before any scroll');
  t.cfg.onUpdate({ progress: 0.6 });
  assert.equal(scrub.style.props['--progress'], '0.6000');
  assert.deepEqual(scrub.events.map((e) => e.detail), [0.25, 0.6]);
  assert.ok(!('--open' in scrub.style.props), 'a plain scrub wrapper gets no portal variable');
});

test('a portal opens the screen onto the next section and hands the scroll over without a jump', () => {
  const p = plan('a cinematic 3D landing page for a compact city planner');
  const motion = pageScripts(p).scripts.find((s) => s.includes('function initMotion'));
  const stage = fakeEl({ 'data-stage': '' });
  const next = fakeEl();
  const root = fakeEl({ 'data-portal': 'doors-x' });
  root.querySelector = (sel) => (sel === '[data-stage]' ? stage : null);
  root.nextElementSibling = next;
  root.offsetHeight = 4000;
  const triggers = [];
  const ST = { update() {}, getAll: () => [], create(cfg) { const t = { cfg, progress: 0 }; triggers.push(t); return t; } };
  const gsap = { registerPlugin() {}, ticker: { add() {}, remove() {}, lagSmoothing() {} }, fromTo() {}, to() {} };
  function Lenis() { this.on = () => {}; this.raf = () => {}; this.destroy = () => {}; this.stop = () => {}; this.start = () => {}; this.options = {}; }
  const ctx = {
    window: { matchMedia: () => ({ matches: false }), addEventListener() {}, removeEventListener() {}, innerHeight: 800, scrollY: 0, gsap, ScrollTrigger: ST, Lenis },
    document: { documentElement: fakeEl(), querySelector: () => null, querySelectorAll: (sel) => (/data-portal|data-scrub/.test(sel) ? [root] : []), addEventListener() {}, dispatchEvent() {}, fonts: null },
    CustomEvent: FakeEvent, Event: FakeEvent, getComputedStyle: () => ({}), setTimeout, requestAnimationFrame: () => 0,
  };
  ctx.document.documentElement.scrollHeight = 9000;
  vm.runInNewContext(motion, ctx);
  assert.equal(next.style.marginTop, '-800px', 'the next section is pulled up under the stage by one screen');
  assert.equal(next.style.zIndex, 1);
  assert.equal(stage.style.zIndex, 3);
  const put = triggers.find((t) => t.cfg.trigger === root).cfg.onUpdate;

  put({ progress: 0.5 });
  assert.equal(root.style.props['--open'], '0.0000');
  assert.ok(!root.classes.has('is-opening'), 'closed until the last stretch');
  put({ progress: 0.86 });
  assert.equal(root.style.props['--open'], '0.5000');
  assert.ok(root.classes.has('is-opening'));
  assert.equal(stage.style.pointerEvents, 'none', 'a half-open stage no longer catches the pointer');
  assert.equal(next.style.translate, '0 -448.0px', 'the next section is held still against the scroll');
  put({ progress: 1 });
  assert.equal(root.style.props['--open'], '1.0000');
  assert.equal(stage.style.visibility, 'hidden');
  assert.equal(next.style.translate, '0 0.0px', 'released with no jump at the end');
  put({ progress: 0.3 });
  assert.equal(next.style.translate, '', 'scrolling back restores the layout');
  assert.equal(stage.style.visibility, '');
  assert.deepEqual(root.events.filter((e) => e.type === 'portal').map((e) => e.detail), [0, 0, 0.5, 1, 0], 'the scene hears every opening value, starting with the initial one');
});

test('the liquid-glass drop refracts through a lens, stretches as it moves, settles round and sleeps, on the landing screen only', () => {
  const p = plan('a landing page for a bakery called Crumb');
  assert.ok(p.interactive);
  const { scripts, html } = pageScripts(p);
  const script = scripts.find((s) => s.includes('function initHover'));
  const src = ['initHover', 'initUi', 'initAccordions', 'initSliders', 'initSplits', 'initDisclosures', 'initCounts', 'initType', 'initFloat'].map((f) => script.match(new RegExp(`function ${f}\\((?:opts)?\\) \\{[\\s\\S]*?\\n\\}`))[0]).join('\n');
  assert.match(html, /\.liquid-lens \{[^}]*backdrop-filter: url\(#liquid-glass\)/, 'the drop refracts the page through an SVG backdrop filter');
  assert.match(html, /\.liquid-lens \{[^}]*inset 2px 3px 6px rgba\(255,255,255/, 'with a glossy rim');
  assert.match(html, /\.liquid-lens::before \{[^}]*radial-gradient/, 'and a specular highlight');
  assert.match(html, /\.liquid-lens\.is-frost \{[^}]*blur\(6px\)/, 'frosted glass where SVG backdrop filters are unsupported');
  assert.match(src, /feImage href=/, 'the refraction comes from a lens map, not noise');
  assert.doesNotMatch(src + html, /cursor-marquee|data-cursor-icon/, 'no play-button label cursor');
  assert.match(html, /\[data-zoom\] \{ scale: var\(--zoom, 1\); \}/, 'scroll zoom uses the scale property, so it composes with tilt');

  const world = (media, { svgBackdrop = true } = {}) => {
    const handlers = {}, frames = [], calls = [];
    const body = fakeEl(), zone = fakeEl();
    zone.contains = (el) => el.outside !== true;
    const make = () => { const el = fakeEl(); el.getContext = () => new Proxy({}, { get: (t, k) => (k in t ? t[k] : (...a) => (calls.push(k), { addColorStop() {} })), set: (t, k, v) => ((t[k] = v), true) }); return el; };
    const win = { matchMedia: (q) => ({ matches: media(q) }), devicePixelRatio: 2, innerWidth: 1440, innerHeight: 900, addEventListener(type, fn) { if (type === 'scroll') win.scroll = fn; }, removeEventListener() {}, CSS: { supports: () => svgBackdrop } };
    const ctx = {
      window: win, CSS: win.CSS,
      document: { body, documentElement: fakeEl(), querySelector: (sel) => (sel === '[data-liquid]' ? zone : null), createElement: make, createElementNS: () => fakeEl(), addEventListener: (t, fn) => { handlers[t] = fn; }, removeEventListener(t) { delete handlers[t]; } },
      CustomEvent: FakeEvent, requestAnimationFrame: (fn) => { frames.push(fn); return frames.length; }, cancelAnimationFrame() {},
    };
    vm.runInNewContext(`${src}\nvar stop = initHover({ glass: true });`, ctx);
    const step = (n = 1) => { for (let i = 0; i < n; i++) { const fn = frames.shift(); if (fn) fn(); } };
    const parts = (cls) => body.children.filter((c) => (c.getAttribute('class') || '').split(' ')[0] === cls);
    return { ctx, handlers, body, frames, calls, step, part: (cls) => parts(cls)[0], parts };
  };
  const fine = (q) => q.includes('hover: hover') || q.includes('pointer: fine');
  const stretch = (el) => { const m = el.style.transform.match(/scale\(([\d.]+),([\d.]+)\)/); return m ? [Number(m[1]), Number(m[2])] : [0, 0]; };

  const touch = world((q) => !q.includes('hover: hover'));
  assert.deepEqual(Object.keys(touch.handlers), [], 'a touch device gets no listeners');
  assert.equal(touch.body.children.length, 0, 'and nothing on the page');
  assert.deepEqual(Object.keys(world((q) => q.includes('reduce')).handlers), [], 'reduced motion gets nothing');

  const w = world(fine);
  const [drop, bead] = w.parts('liquid-lens');
  assert.ok(drop && bead && bead.getAttribute('class').includes('is-bead'), 'a fine pointer gets a drop and a trailing bead');
  assert.ok(!drop.classes.has('is-frost'));
  assert.ok(world(fine, { svgBackdrop: false }).part('liquid-lens').classes.has('is-frost'), 'frosted fallback without SVG backdrop filters');

  const plainEl = fakeEl();
  const sweep = (wd, target, n = 16, x0 = 300) => { for (let i = 0; i < n; i++) { wd.handlers.pointermove({ clientX: x0 + i * 30, clientY: 450, target }); wd.step(); } };
  sweep(w, plainEl);
  assert.equal(drop.style.visibility, 'visible');
  const [along, across] = stretch(drop);
  assert.ok(along > across * 1.15, `moving, the drop stretches along its path (${along} by ${across})`);
  assert.ok(Math.abs(stretch(bead)[0]) > 0.05, 'and the bead trails behind it');
  w.step(400);
  const [sx, sy] = stretch(drop);
  assert.ok(Math.abs(sx - sy) < 0.01 && sx > 0.9, `at rest it settles into a round drop (${sx} by ${sy})`);
  assert.ok(stretch(bead)[0] < 0.05, 'the bead merges back in');
  assert.equal(w.frames.length, 0, 'and the loop sleeps until the next move');

  const off = world(fine), below = fakeEl();
  below.outside = true;
  sweep(off, below);
  assert.notEqual(off.part('liquid-lens').style.visibility, 'visible', 'outside the landing screen there is no glass');
  sweep(off, plainEl, 4);
  sweep(off, below, 4);
  off.step(400);
  assert.equal(off.part('liquid-lens').style.visibility, 'hidden', 'leaving the landing screen shrinks it away');

  const sc = world(fine), gone = fakeEl();
  gone.outside = true;
  sweep(sc, plainEl); sc.step(400);
  sc.ctx.document.elementFromPoint = () => gone;
  sc.ctx.window.scroll();
  sc.step(400);
  assert.equal(sc.part('liquid-lens').style.visibility, 'hidden', 'scrolling the landing screen away under a still pointer shrinks it too');

  const t = world(fine), link = fakeEl();
  link.closest = (sel) => (sel.includes('a,') ? link : null);
  sweep(t, link); t.step(400);
  sweep(w, plainEl); w.step(400);
  assert.ok(stretch(t.part('liquid-lens'))[0] > stretch(drop)[0] * 1.2, 'over something clickable the drop swells');

  const tilt = fakeEl({ 'data-hover': 'tilt' }), magnet = fakeEl({ 'data-hover': 'magnet' });
  const move = (target, x = 150, y = 75) => w.handlers.pointermove({ clientX: x, clientY: y, target });
  move(tilt);
  assert.ok(tilt.classes.has('is-hover'));
  assert.equal(tilt.style.props['--px'], '-0.500');
  assert.equal(tilt.style.props['--py'], '-0.500');
  move(magnet, 250, 125);
  assert.ok(!tilt.classes.has('is-hover'), 'leaving an element clears it');
  assert.equal(tilt.style.props['--px'], undefined);
  assert.deepEqual(tilt.events.map((e) => e.detail), [true, false]);
  assert.equal(magnet.style.translate, '5.0px 4.0px', 'a magnet leans toward the pointer');
  w.ctx.stop();
  assert.equal(w.body.children.length, 0, 'cleanup removes everything it added');
});

test('data-choose is a real radio group: it writes attributes onto its targets and shows the matching panel', () => {
  const script = pageScripts(plan('a landing page for a bakery called Crumb')).scripts.find((s) => s.includes('function initUi'));
  const src = ['initUi', 'initAccordions', 'initSliders', 'initSplits', 'initDisclosures', 'initCounts', 'initType', 'initFloat'].map((f) => script.match(new RegExp(`function ${f}\\(\\) \\{[\\s\\S]*?\\n\\}`))[0]).join('\n');
  const opt = (v) => { const el = fakeEl({ 'data-value': v }); el.focus = () => { focused = el; }; el.closest = (sel) => (sel === '[data-value]' ? el : null); return el; };
  let focused = null;
  const opts = ['', 'light', 'accent'].map(opt);
  const handlers = {};
  const group = fakeEl({ 'data-choose': 'colourway', 'data-for': 'canvas[data-screen]' });
  group.querySelectorAll = () => opts;
  group.addEventListener = (type, fn) => { handlers[type] = fn; };
  group.closest = () => section;
  const panels = ['colourway:', 'colourway:light', 'colourway:accent'].map((w) => fakeEl({ 'data-when': w }));
  const section = { querySelectorAll: () => panels };
  const screens = [fakeEl({ 'data-screen': 'top' }), fakeEl({ 'data-screen': 'detail' })];
  const doc = { activeElement: null, querySelectorAll: (sel) => (sel === '[data-choose]' ? [group] : sel === 'canvas[data-screen]' ? screens : []) };
  const ctx = { document: doc, CustomEvent: FakeEvent };
  vm.runInNewContext(`${src}\nvar stop = initUi();`, ctx);
  assert.equal(group.attrs.role, 'radiogroup');
  assert.deepEqual(opts.map((o) => o.attrs['aria-checked']), ['true', 'false', 'false'], 'the first option starts chosen');
  assert.deepEqual(opts.map((o) => o.tabIndex), [0, -1, -1], 'roving focus');
  assert.deepEqual(panels.map((x) => x.hidden), [false, true, true]);
  handlers.click({ target: opts[1] });
  assert.deepEqual(screens.map((c) => c.attrs['data-colourway']), ['light', 'light'], 'a click writes the value onto every target');
  assert.deepEqual(panels.map((x) => x.hidden), [true, false, true], 'and shows only the matching panel');
  doc.activeElement = opts[1];
  let prevented = false;
  handlers.keydown({ key: 'ArrowRight', preventDefault: () => { prevented = true; } });
  assert.ok(prevented && focused === opts[2], 'arrow keys move the choice and the focus');
  assert.equal(screens[0].attrs['data-colourway'], 'accent');
  assert.equal(group.events.at(-1).detail.value, 'accent', 'and announce it with a "choose" event');
});

test('accordions open and close with an animated height, and buttons roll their label', () => {
  const { scripts, html } = pageScripts(plan('a landing page for a bakery called Crumb'));
  const src = scripts.find((s) => s.includes('function initAccordions')).match(/function initAccordions\(\) \{[\s\S]*?\n\}/)[0];
  const anims = [];
  const body = { scrollHeight: 120, animate: (frames) => { const a = { frames, cancel() {} }; anims.push(a); return a; } };
  let click = null;
  const sum = { nextElementSibling: body, addEventListener: (t, fn) => { click = fn; }, removeEventListener() {} };
  const d = fakeEl(); d.open = false; d.querySelector = () => sum;
  vm.runInNewContext(`${src}\nvar stop = initAccordions();`, { document: { querySelectorAll: () => [d] } });
  click({ preventDefault() {} });
  assert.ok(d.open && d.classes.has('is-open'), 'a click opens it at once');
  assert.equal(JSON.stringify(anims[0].frames.height), '["0px","120px"]', 'and grows the answer from nothing to its height');
  click({ preventDefault() {} });
  assert.equal(JSON.stringify(anims[1].frames.height), '["120px","0px"]', 'a second click shrinks it');
  assert.ok(d.open, 'and keeps it open until the animation ends');
  anims[1].onfinish();
  assert.ok(!d.open);
  assert.match(html, /\.btn > span \{[^}]*text-shadow: 0 2\.4em currentColor/, 'a button label rolls up to a fresh copy');
  assert.match(html, /\.btn:active \{ scale: 0\.96; \}/, 'and presses in');
  assert.match(html, /\[data-slides\] > \* \{[^}]*scale: calc\(1 - var\(--d, 0\) \* 0\.08\)/, 'slides ease down as they leave the centre');
});

test('a trail below the landing screen becomes a tilt, because the glass only runs on the landing screen', () => {
  const p = plan('a landing page for a bakery called Crumb');
  const landing = p.sections.find((d) => d.id !== 'intro'), later = p.sections.filter((d) => d.id !== 'intro')[1];
  const html = '<section><div data-hover="trail">x</div></section>';
  const below = B.lintSection(p, later, { html, css: '', js: '' });
  assert.match(below.section.html, /data-hover="tilt"/);
  assert.ok(below.issues.some((i) => i.rule === 'hover-landing'));
  const hero = B.lintSection(p, landing, { html, css: '', js: '' });
  assert.match(hero.section.html, /data-hover="trail"/, 'the landing screen keeps its trail');
});

test('the build lint strips what makes mixed type sit badly, and flags what it cannot fix', () => {
  const p = plan('a landing page for a bakery called Crumb');
  const sec = p.sections[0];
  const run = (html, css = '', extra = {}) => B.lintSection(p, sec, { html, css, js: '', ...extra });
  const css = '.s-hero h1 [data-accent] { color: var(--accent); font-size: 2em; vertical-align: -0.2em; line-height: 1; margin-left: 4px; } .s-hero h1 { font-size: 3rem; }';
  const out = run('<section class="s-hero"><h1>Warm <span data-accent style="font-size:3em">bread</span></h1></section>', css);
  assert.match(out.section.css, /color: var\(--accent\);/);
  assert.doesNotMatch(out.section.css.split('[data-accent]')[1].split('}')[0], /font-size|vertical-align|line-height|margin/);
  assert.match(out.section.css, /\.s-hero h1 \{ font-size: 3rem; \}/, 'the heading itself is left alone');
  assert.doesNotMatch(out.section.html, /style=/);
  assert.ok(out.issues.filter((i) => i.rule === 'accent-type').every((i) => i.fixed));

  const weak = run('<section class="s-hero"><h2>Made <span data-accent>by</span> hand</h2></section>');
  assert.ok(weak.issues.some((i) => i.rule === 'accent-placement' && /carries no meaning/.test(i.detail)));
  const long = run('<section class="s-hero"><h2>Made <span data-accent>entirely by hand today</span></h2></section>');
  assert.ok(long.issues.some((i) => i.rule === 'accent-placement' && /one word, two at most/.test(i.detail)));
  const caps = run('<section class="s-hero"><h2>Made <span data-accent>Bread</span></h2></section>');
  assert.ok(caps.issues.some((i) => i.rule === 'accent-placement' && /lowercase/.test(i.detail)));
  const good = run('<section class="s-hero"><h2>Slow <span data-accent>bread</span></h2></section>');
  assert.ok(!good.issues.some((i) => i.rule === 'accent-placement'));

  const clash = run('<section class="s-hero"><div data-reveal="mask" data-hover="tilt">A</div><div data-hover="lift" data-reveal>B</div><div data-reveal data-hover="magnet" class="x">C</div></section>');
  assert.doesNotMatch(clash.section.html, /data-hover="tilt"[^>]*data-reveal|data-reveal[^>]*data-hover="(tilt|magnet)"/, 'tilt and magnet never share an element with data-reveal');
  assert.match(clash.section.html, /data-hover="lift" data-reveal/, 'lift can coexist with a reveal');
  assert.ok(clash.issues.some((i) => i.rule === 'hover-clash' && i.fixed));
});

test('a 3D section is checked for unfinished parts, a missing ready signal and an unwired portal', () => {
  const p = plan('a cinematic 3D landing page for a compact city planner');
  const scene = p.sections.find((s) => s.threeD);
  const prim = Array.from({ length: 7 }, (_, i) => `const m${i} = new THREE.BoxGeometry(1, 1, 1);`).join('\n');
  const bare = B.lintSection(p, scene, { html: '<section class="s-hero"></section>', css: '', js: prim });
  const rules = bare.issues.map((i) => i.rule);
  assert.ok(rules.includes('scene-detail'));
  assert.ok(bare.issues.some((i) => /only from plain primitives/.test(i.detail)));
  assert.ok(bare.issues.some((i) => /no textures/.test(i.detail)));
  assert.ok(rules.includes('scene-ready'));
  assert.ok(bare.issues.some((i) => i.rule === 'portal' && /data-portal="frame"/.test(i.detail)));

  const wired = B.lintSection(p, scene, {
    html: '<section class="s-hero" data-portal="doors-x"><div data-stage></div></section>', css: '',
    js: `${prim}\nnew THREE.ExtrudeGeometry(shape, { bevelEnabled: true });\nconst map = new THREE.CanvasTexture(c);\nroot.addEventListener("portal", on);\ndocument.dispatchEvent(new Event("scene:ready"));`,
  });
  assert.deepEqual(wired.issues.filter((i) => ['scene-detail', 'scene-ready', 'portal'].includes(i.rule)), []);
  const deaf = B.lintSection(p, scene, { html: '<section class="s-hero" data-portal="doors-x"><div data-stage></div></section>', css: '', js: 'const map = new THREE.CanvasTexture(c); new THREE.ExtrudeGeometry(s); document.dispatchEvent(new Event("scene:ready"));' });
  assert.ok(deaf.issues.some((i) => i.rule === 'portal' && /never listens/.test(i.detail)));
});

test('accent faces are sized from measured metrics so they sit on the heading naturally', () => {
  assert.equal(B.accentScale('Syncopate', 'Monsieur La Doulaise'), 1.65, 'a tiny-x-height script is scaled up');
  assert.equal(B.accentScale('Syncopate', 'Shadows Into Light'), 0.8, 'a large-x-height hand is scaled down to its floor');
  assert.equal(B.accentScale('Unknown', 'Oooh Baby'), 1.2, 'unknown faces get a safe default');
  const metrics = { 'Anton': 0.859, 'Syncopate': 0.671, 'Cinzel Decorative': 0.831, 'Fraunces': 0.7, 'Newsreader': 0.676, 'Bricolage Grotesque': 0.66, 'Instrument Serif': 0.72 };
  const accent = { 'Monsieur La Doulaise': [0.172, 0.59], 'Oooh Baby': [0.381, 0.783], 'Shadows Into Light': [0.604, 0.899], 'Gloria Hallelujah': [0.525, 0.893] };
  for (const [id, f] of Object.entries(B.FONT_PAIRS)) {
    const cap = metrics[f.display], [x, asc] = accent[f.accent];
    assert.ok(f.accentScale >= 0.8 && f.accentScale <= 1.9, `${id}: scale ${f.accentScale} out of range`);
    assert.ok((x * f.accentScale) / cap >= 0.3, `${id}: accent x-height is unreadably small beside ${f.display}`);
    assert.ok((asc * f.accentScale) / cap <= 1.7, `${id}: accent ascenders tower over ${f.display}`);
  }
  const wide = plan('a cinematic landing page for a watch brand');
  const html = pageScripts(wide).html;
  assert.match(html, /--accent-scale: 0\.8;/, 'the watch pair is Syncopate with a casual hand, at its floor size');
  assert.match(html, /--display-case: uppercase;/, 'a wide display face is set in capitals with open tracking');
  assert.match(html, /--step-5: clamp\(2\.2rem/, 'and its largest sizes are brought down');
  const narrow = pageScripts(plan('a landing page for a bakery called Crumb')).html;
  assert.match(narrow, /--display-case: none;/);
  assert.match(narrow, /--step-5: clamp\(2\.9rem/);
  assert.match(narrow, /font-size: calc\(1em \* var\(--accent-scale, 1\.2\)\); line-height: 0; white-space: nowrap/, 'one baseline, no stretched lines, no split words');
});

test('3D pages carry the portal, exploded-view and interaction standards, chosen to fit the subject', () => {
  for (const subject of ['a compact 3D city', 'a camera lens showcase', 'a rocket launch', 'a road trip', 'a watch']) assert.equal(B.portalFor(subject), 'frame', `${subject}: the hand-over is a calm framed card unless the brief asks for more`);
  assert.equal(B.portalFor('a city with an iris opening'), 'iris', 'a named style is honoured');
  assert.equal(B.portalFor('a city that opens like doors'), 'doors-x');

  const city = plan('a cinematic 3D landing page for a compact city planner');
  assert.equal(city.portal, 'frame');
  const scene = city.sections.find((s) => s.threeD);
  const prompt = B.buildSectionPrompt(city, scene);
  assert.match(prompt, /data-portal="frame"/);
  assert.match(prompt, /data-stage/);
  assert.match(prompt, /buildings slide radially apart/);
  assert.match(prompt, /Exploded view: if the subject is a product/);
  assert.doesNotMatch(prompt, /must include an exploded view/);
  assert.match(prompt, /never a bare primitive/);
  assert.match(prompt, /Write the parts list first/);
  const after = city.sections[city.sections.indexOf(scene) + 1];
  assert.match(B.buildSectionPrompt(city, after), /opens onto this one as a portal/);
  assert.doesNotMatch(B.buildSectionPrompt(city, after), /data-portal=/);
  const last = city.sections[city.sections.length - 1];
  assert.doesNotMatch(B.buildSectionPrompt(city, last), /opens onto this one/);

  const burst = plan('an exploded view landing page for a camera');
  assert.equal(burst.depthTier, 'webgl', 'an exploded product is a 3D scene');
  assert.equal(burst.scrollTier, 'heavy');
  assert.ok(burst.explode);
  assert.match(B.buildSectionPrompt(burst, burst.sections.find((s) => s.threeD)), /This page must include an exploded view/);

  const bakery = plan('a landing page for a bakery called Crumb');
  assert.equal(bakery.portal, null, 'plain pages get no portal');
  assert.equal(plan('a cinematic 3D landing page for a city, no portal').portal, null);
  assert.doesNotMatch(B.buildSectionPrompt(bakery, bakery.sections[0]), /Exploded view|Opening transition/);
});

test('interaction is the default for landing pages, optional elsewhere, and can be switched off', () => {
  const landing = plan('a landing page for a bakery called Crumb');
  assert.ok(landing.interactive);
  assert.match(B.buildSectionPrompt(landing, landing.sections[0]), /Interaction is the default/);
  assert.match(B.buildSectionPrompt(landing, landing.sections[0]), /data-hover=|"trail"/);
  assert.ok(!plan('a dashboard for tracking invoices').interactive, 'apps stay restrained');
  assert.ok(plan('a dashboard with hover effects').interactive, 'but can ask for it');
  const off = plan('a landing page for a bakery, no cursor effects');
  assert.ok(!off.interactive);
  assert.doesNotMatch(B.buildSectionPrompt(off, off.sections[0]), /Interaction is the default/);
  assert.doesNotMatch(pageScripts(off).html, /initHover/);
  const html = pageScripts(landing).html;
  assert.match(html, /function initHover\(opts\)/);
  assert.match(html, /\ninitHover\(\{ glass: false \}\);/, 'the glass cursor is opt-in');
  assert.match(pageScripts(plan('a landing page for a bakery with a liquid glass cursor')).html, /\ninitHover\(\{ glass: true \}\);/, 'and on when the brief asks for it');
  assert.match(html, /\.liquid-lens \{/);
  assert.match(html, /@media \(hover: hover\) and \(pointer: fine\) and \(prefers-reduced-motion: no-preference\)/, 'hover-only hiding is gated, so touch visitors see everything');
});

test('a 3D page with a showcase gets product screens rendered from the real model', () => {
  const p = plan('a cinematic 3D landing page for a mechanical keyboard called Keyform, with an exploded view and a showcase of featured builds');
  assert.equal(p.screens, true);
  assert.equal(plan('a cinematic 3D landing page for a camera brand').screens, false, 'no showcase, no screens');
  const hero = p.sections.find((d) => d.threeD), show = p.sections.find((d) => d.id === 'showcase');
  assert.match(B.buildSectionPrompt(p, hero), /screens\(st, object, \{ materials, colourways, light \}\)/);
  assert.match(B.buildSectionPrompt(p, show), /data-screen="three-quarter" data-colourway="" data-orbit/);
  assert.match(B.buildSectionPrompt(p, show), /data-choose="colourway" data-for="#colourways canvas\[data-screen\]"/);
  assert.match(B.buildSectionPrompt(p, p.sections.find((d) => d.id === "features")), /one natural thing to click/);
  assert.doesNotMatch(B.buildSectionPrompt(p, show), /CSS drawings?\b[^.]*allowed/);
  assert.match(B.renderPlan(p), /Product configurator/);
  const lint = B.lintSection(p, hero, { html: '<header class="s-hero" data-portal="mirror"><div data-stage></div></header>', css: '', js: 'import { ready, follow } from "druve/scene-kit"; follow(); ready(null);' });
  assert.ok(lint.issues.some((i) => i.rule === 'screens'), 'a scene that never renders the screens is flagged');

  const html = B.assemble(p, p.sections.map((def) => ({ def, section: { html: `<section class="s-${def.id}"></section>`, css: '', js: def.threeD ? 'import { ready } from "druve/scene-kit"; ready(null);' : '' } })))[0].content;
  const src = decodeURIComponent(html.match(/"druve\/scene-kit": "data:text\/javascript,([^"]+)"/)[1]);
  const body = src.replace(/^import .*$/gm, '').replace(/^export /gm, '');
  const v3 = () => ({ x: 0, y: 0, z: 0, set(a, b, c) { Object.assign(this, { x: a, y: b, z: c }); return this; }, copy(o) { return this.set(o.x, o.y, o.z); }, clone() { return v3().copy(this); }, setScalar(k) { return this.set(k, k, k); } });
  const drawn = [], canvases = ['three-quarter', 'detail'].map((angle, i) => ({ dataset: { screen: angle, colourway: i ? 'light' : '' }, clientWidth: 400, clientHeight: 300, classes: new Set(), classList: { add(c) { this.owner.classes.add(c); } }, getContext: () => ({ drawImage: (...a) => drawn.push(a) }) }));
  canvases.forEach((c) => { c.classList.owner = c; });
  const caps = { color: { hex: 0x111111, getHex() { return this.hex; }, setHex(h) { this.hex = h; } } };
  const renders = [];
  const ctx = {
    devicePixelRatio: 2, document: { querySelectorAll: () => canvases },
    THREE: { Box3: class { setFromObject() { return this; } getCenter(v) { return v.set(0, 0, 0); } getSize(v) { return v.set(16, 6, 2); } }, Vector3: class { set(x, y, z) { Object.assign(this, { x, y, z }); return this; } }, MathUtils: { degToRad: (d) => (d * Math.PI) / 180 } },
    RoundedBoxGeometry() {}, out: null,
  };
  vm.runInNewContext(`${body}\nout = { screens };`, ctx);
  const obj = { position: v3(), rotation: v3(), scale: v3().setScalar(1), updateMatrixWorld() {}, traverse(fn) { fn(this); } };
  obj.position.set(4, -1, 0);
  const cam = { fov: 24, aspect: 2, position: v3(), quaternion: v3(), updateProjectionMatrix() {}, lookAt() {}, updateMatrixWorld() {} };
  let size = null;
  const zs = [];
  const st = { width: 1440, height: 900, camera: cam, scene: { traverse() {} }, request() { this.asked = true; }, renderer: { domElement: 'gl', toneMappingExposure: 0.7, getPixelRatio: () => 2, setPixelRatio() {}, setSize(w, h) { size = [w, h]; }, render: () => { renders.push(caps.color.hex); zs.push(cam.position.z); } } };
  ctx.out.screens(st, obj, { materials: { caps }, colourways: { light: { caps: 0xeeeeee } } });
  assert.equal(drawn.length, 2, 'one still per canvas');
  assert.ok(zs[0] > 8 / Math.tan((12 * Math.PI) / 180) / (4 / 3), `the three-quarter camera backs off far enough to frame the whole object (${zs[0]})`);
  assert.ok(zs[1] < zs[0], 'and the detail shot moves in');
  assert.deepEqual(canvases.map((c) => [c.width, c.height]), [[800, 600], [800, 600]], 'at device resolution');
  assert.deepEqual(renders, [0x111111, 0xeeeeee], 'the light colourway is applied for its screen only');
  assert.equal(caps.color.hex, 0x111111, 'and the original finish comes back');
  assert.ok(canvases.every((c) => c.classes.has('is-live')));
  assert.deepEqual([obj.position.x, obj.position.y, st.renderer.toneMappingExposure, ...size], [4, -1, 0.7, 1440, 900], 'the hero gets its pose, exposure and size back');
  assert.ok(st.asked, 'and is redrawn');
  assert.match(src, /rainbow: \(span = 1\)/, 'the underglow takes the object span, so one wide band runs across it');
  assert.match(src, /bevelSegments: bevel >= 0\.05 \? 6 : 2/, 'large bevels are rounded fillets');
});

test('the scene kit ships with 3D pages only, in every stack, and its sequencing maths holds', () => {
  const p = plan('a cinematic 3D landing page for a camera brand');
  const html = B.assemble(p, p.sections.map((def) => ({ def, section: { html: `<section class="s-${def.id}"></section>`, css: '', js: def.threeD ? 'import { ready } from "druve/scene-kit"; ready(null);' : '' } })))[0].content;
  const src = decodeURIComponent(html.match(/"druve\/scene-kit": "data:text\/javascript,([^"]+)"/)[1]);
  assert.match(src, /^\/\/ Druve scene kit/);
  assert.match(src, /^import \* as THREE from "three";$/m, 'the kit imports three once the page is built');
  assert.doesNotMatch(pageScripts(plan('a landing page for a bakery')).html, /druve\/scene-kit/, 'flat pages do not carry it');
  const next = B.assemble(plan('a cinematic 3D landing page for a camera brand in Next.js'), []);
  assert.ok(next.some((f) => f.path === 'lib/scene-kit.js' && f.content.includes('export function exploder')), 'React stacks get it as a file');

  const vec = (x = 0, y = 0, z = 0) => ({ x, y, z, set(a, b, c) { this.x = a; this.y = b; this.z = c; return this; }, clone() { return vec(this.x, this.y, this.z); } });
  const obj = () => ({ position: vec(), rotation: vec() });
  const body = src.replace(/^import .*$/gm, '').replace(/^export \{ THREE \};$/m, '').replace(/^export /gm, '');
  const ctx = { THREE: {}, RoundedBoxGeometry() {}, out: null };
  vm.runInNewContext(`${body}\nout = { ease, exploder, shots, fade };`, ctx);
  const { exploder, shots, fade, ease } = ctx.out;

  const a = obj(), b = obj();
  b.position.set(1, 0, 0);
  const explode = exploder([{ obj: a, to: [0, 0, 4], spin: [0, 0, 2] }, { obj: b, to: [0, 0, 2] }]);
  explode(0);
  assert.deepEqual([a.position.z, b.position.x, b.position.z], [0, 1, 0], 'assembled at 0');
  explode(0.5);
  assert.ok(a.position.z / 4 > b.position.z / 2, 'outer parts lead, so the burst reads as a sequence');
  explode(1);
  assert.deepEqual([a.position.z, a.rotation.z, b.position.x, b.position.z], [4, 2, 1, 2], 'fully apart at 1, home offsets kept');
  const many = Array.from({ length: 20 }, obj);
  const crowd = exploder(many.map((o) => ({ obj: o, to: [0, 1, 0] })), { stagger: 0.2 });
  crowd(1);
  assert.ok(many.every((o) => o.position.y === 1), 'a long parts list still finishes by 1 (stagger is capped)');

  const seen = [];
  const play = shots([{ at: 0, pose: (t) => seen.push(['a', t]) }, { at: 0.5, cut: true, pose: (t) => seen.push(['b', t]) }], null);
  assert.equal(play(0.25), 0);
  assert.equal(play(0.75), 1);
  assert.deepEqual(seen, [['a', 0.5], ['b', 0.5]], 'each shot gets its own local 0..1');

  const glass = { opacity: 0.14, userData: {} }, steel = { opacity: 1, userData: {} };
  fade([glass, steel], 0.5);
  assert.equal(glass.opacity, 0.07);
  assert.equal(steel.opacity, 0.5);
  assert.equal(steel.depthWrite, false, 'half-faded parts stop hiding what is behind them');
  fade([glass, steel], 0);
  assert.equal(glass.opacity, 0.14, 'fading back restores each material to its own opacity');
  assert.equal(ease.smooth(0, 1, 0.5), 0.5);
});

test('type pairing follows the rule: geometric caps with a casual hand, serifs with a formal script', () => {
  const formal = ['Monsieur La Doulaise', 'Oooh Baby'];
  for (const [id, f] of Object.entries(B.FONT_PAIRS)) {
    if (f.display === 'Syncopate' && !f.pinned) assert.ok(!formal.includes(f.accent), `${id}: Syncopate beside a formal script looked wrong`);
  }
  const html = pageScripts(plan('a landing page for a bakery called Crumb')).html;
  assert.match(html, /\[data-accent="note"\] \{ display: block;/, 'the note variant puts the accent on its own line');
  assert.match(html, /color: var\(--accent\); \}/, 'accent words carry the accent colour by default');
  assert.doesNotMatch(html, /\.kicker \{/, 'no eyebrow label class: the heading carries its own weight');
  assert.match(html, /scrollbar-color:/, 'browser surfaces are themed');
  assert.match(html, /\.lede \{ max-width: 34ch/);
  const p = plan('a landing page for a bakery called Crumb');
  const prompt = B.buildSectionPrompt(p, p.sections[0]);
  assert.match(prompt, /five words or fewer take that inline accent/);
  assert.match(prompt, /Never put a kicker or eyebrow label above a heading/);
  assert.match(prompt, /never gradient text/);
  assert.match(prompt, /Media layout: give product imagery room/);
  const slop = B.lintSection(p, p.sections[0], { html: '<section class="s-hero"><p class="kicker">Hello</p><p class="s-hero__kicker">[ 01 ]</p><h1>Hi</h1></section>', css: '.s-hero h1 { background: var(--accent); -webkit-background-clip: text; background-clip: text; } .s-hero div { border-left: 4px solid var(--accent); box-shadow: 4px 4px 0 var(--ink); }', js: '' });
  assert.doesNotMatch(slop.section.html, /kicker/, 'kickers are removed');
  assert.doesNotMatch(slop.section.css, /background-clip/, 'gradient text is removed');
  assert.equal(slop.issues.filter((i) => i.rule === 'slop' && !i.fixed).length, 2, 'side stripes and hard shadows are flagged');
  const typed = B.lintSection(p, p.sections[0], { html: '<section class="s-hero"><h1>Hi</h1><p>x</p></section>', css: '.s-hero h1 { letter-spacing: -0.08em; } .s-hero p { letter-spacing: 0.08em; color: var(--muted); } .s-hero__bar { position: fixed; bottom: 0; } .s-hero__nav { position: fixed; top: 0; }', js: '' });
  assert.match(typed.section.css, /h1 \{ letter-spacing: -0\.04em; \}/, 'display tracking is clamped');
  assert.doesNotMatch(typed.section.css, /p \{[^}]*letter-spacing/, 'body text is untracked');
  assert.ok(typed.issues.some((i) => i.rule === 'clarity'), 'a floating bar is flagged, the nav is not');
  const out = B.lintSection(p, p.sections[0], { html: '<section class="s-hero"></section>', css: '.s-hero [data-accent="note"] { rotate: 0deg; scale: 2; color: var(--ink); }', js: '' });
  assert.doesNotMatch(out.section.css, /rotate|scale/, 'sections cannot undo the tilt or size of a note');
});

test('callouts sit outside the silhouette and leader lines start on the outer edge of their part', () => {
  const kctx = { THREE: {}, out: null };
  vm.runInNewContext(`${decodeURIComponent(pageKit()).replace(/^import .*$/gm, '').replace(/^export \{ THREE \};$/m, '').replace(/^export /gm, '')}\nout = { placeCallouts };`, kctx);
  const placeCallouts = kctx.out.placeCallouts;
  const box = (minX, maxX, minY, maxY) => ({ minX, maxX, minY, maxY });
  // Five stacked layers of the same footprint, as in an exploded keyboard.
  const layers = [0, 1, 2, 3, 4].map((i) => box(400, 1000, 120 + i * 110, 200 + i * 110));
  const spots = placeCallouts(layers, 1440, 900);
  const left = spots.filter((o) => o.side === 'left'), right = spots.filter((o) => o.side === 'right');
  assert.ok(left.length >= 2 && right.length >= 2, 'stacked parts alternate sides');
  for (const o of left) { assert.ok(o.lx < 400, 'a left label sits left of the whole object'); assert.equal(o.ax, 400, 'its line leaves from the left edge of its part'); }
  for (const o of right) { assert.ok(o.lx > 1000, 'a right label sits right of the whole object'); assert.equal(o.ax, 1000); }
  for (const col of [left, right]) {
    const ys = col.map((o) => o.ly).sort((a, b) => a - b);
    ys.slice(1).forEach((y, i) => assert.ok(y - ys[i] >= 48, 'labels in a column never overlap'));
    assert.ok(Math.max(...ys) <= 900 - 24 && Math.min(...ys) >= 24 - 0.001, 'and stay on screen');
  }
  // Off-centre parts choose the near side, whatever their index.
  const mixed = placeCallouts([box(400, 600, 100, 200), box(840, 1040, 300, 400), box(600, 800, 500, 600)], 1440, 900);
  assert.equal(mixed[0].side, 'left');
  assert.equal(mixed[1].side, 'right');
  // An object pressed against the right edge leaves no room there: every label goes left, on screen.
  const edge = placeCallouts(layers.map((b) => ({ ...b, minX: 800, maxX: 1400 })), 1440, 900);
  assert.ok(edge.every((o) => o.side === 'left' && o.lx < 800 && o.lx > 0), 'labels move to the side that has room');
  const crowded = placeCallouts(layers.map((b) => ({ ...b, minX: 80, maxX: 1400 })), 1440, 900);
  assert.ok(crowded.every((o) => o.lx >= 24 && o.lx <= 1416), 'with no room anywhere they still stay on screen');
  // A column too low on the screen is shifted up, not off the page.
  const low = placeCallouts([0, 1, 2, 3].map((i) => box(500, 700, 800 + i * 20, 850 + i * 20)), 1440, 900);
  assert.ok(Math.max(...low.map((o) => o.ly)) <= 876);
});

test('physics: bodies stay in the box, collide without overlapping, and settle', () => {
  const body = (x, y, z = 0, r = 0.5) => ({ obj: { position: { x, y, z }, rotation: { x: 0, y: 0, z: 0 } }, r });
  const ctx = { THREE: {}, out: null };
  const kit = decodeURIComponent(pageKit());
  vm.runInNewContext(`${kit.replace(/^import .*$/gm, '').replace(/^export \{ THREE \};$/m, '').replace(/^export /gm, '')}\nout = { physics };`, ctx);
  const { physics } = ctx.out;
  const bodies = [body(-1, 2), body(1, 2), body(0, 3), body(0.2, 0)];
  const sim = physics(bodies, { bounds: [4, 3, 3], gravity: -9, bounce: 0.5, damp: 0.6 });
  let energy = 1;
  for (let i = 0; i < 900 && energy > 0.0005; i++) energy = sim.step(1 / 60, null);
  assert.ok(energy < 0.01, 'a closed box with drag comes to rest');
  for (const b of bodies) {
    const p = b.obj.position;
    assert.ok(Math.abs(p.x) <= 3.5 + 1e-6 && p.y >= -2.5 - 1e-6 && Math.abs(p.z) <= 2.5 + 1e-6, 'every body stays inside the bounds');
    assert.ok(Math.abs(p.y + 2.5) < 0.6 || bodies.some((o) => o !== b && Math.hypot(o.obj.position.x - p.x, o.obj.position.y - p.y) < 1.1), 'gravity put it on the floor or on another body');
  }
  for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
    const a = bodies[i].obj.position, c = bodies[j].obj.position;
    assert.ok(Math.hypot(c.x - a.x, c.y - a.y, c.z - a.z) >= 0.98, 'bodies do not interpenetrate');
  }
  const still = [body(0, -2.5)];
  physics(still, { bounds: [4, 3, 3], gravity: 0, push: 30 }).step(1 / 60, { x: 0.3, y: -2.5, z: 0, active: true });
  const pushed = physics([body(0, 0)], { gravity: 0, push: 30 });
  pushed.step(1 / 60, { x: -0.3, y: 0, z: 0, active: true });
  assert.ok(pushed.bodies[0].v.x > 0, 'a pointer on the left pushes a nearby body to the right');
  const far = physics([body(0, 0)], { gravity: 0 });
  far.step(1 / 60, { x: 9, y: 0, z: 0, active: true });
  assert.equal(far.bodies[0].v.x, 0, 'a distant pointer does nothing');
});

test('mirror portal, zoom, ribbons and physics are in the engine', () => {
  assert.equal(B.portalFor('an astronaut falling into a mirror'), 'mirror');
  assert.equal(B.portalFor('a camera lens'), 'frame');
  const p = plan('a cinematic 3D landing page about an astronaut falling into a mirror, with a showcase of the mission');
  assert.equal(p.portal, 'mirror');
  assert.match(B.buildSectionPrompt(p, p.sections.find((s) => s.threeD)), /falling into the glass/);
  const { html } = pageScripts(p);
  assert.doesNotMatch(html, /\[data-portal="mirror"\][^{]*\{[^}]*mask-image/, 'the mirror no longer repaints a full-screen mask every frame');
  assert.match(html, /\.portal-ring \{[^}]*will-change: transform, opacity/, 'its glint is a ring that only moves by transform');
  assert.match(html, /\[data-zoom\]/);
  const later = p.sections.find((x) => x.id !== 'intro' && !x.threeD) ?? p.sections[2];
  assert.match(B.buildSectionPrompt(p, later), /data-zoom="0\.85,1,0\.85"/);
  assert.match(B.buildSectionPrompt(p, later), /no data-draw-camera/);
  assert.deepEqual(p.ribbons, [], 'no ribbon unless the brief asks for one (the owner found the default read as a stray stroke)');
  const asked = plan('a cinematic 3D landing page about an astronaut falling into a mirror, with a showcase of the mission and a flowing line between sections');
  assert.deepEqual(asked.ribbons, ['s-features'], 'one ribbon, across the gap after the section that follows the landing screen');
  assert.match(B.renderPlan(asked), /Ribbon:/);
  assert.deepEqual(plan('a landing page for a bakery called Crumb').ribbons, [], 'calm pages do not get one');
  assert.doesNotMatch(html, /vector-effect/, 'drawn in real pixel units, not a squashed viewBox, so the dashes stay whole');
  assert.match(html, /\.ribbon-bridge \{[^}]*margin-block: -8vh -20vh/, 'and sits in the gap between two sections');
  const ph = plan('a landing page with bouncing 3D objects and physics for a toy brand');
  assert.ok(ph.physics);
  assert.equal(ph.depthTier, 'webgl');
  assert.match(B.buildSectionPrompt(ph, ph.sections.find((s) => s.threeD)), /physics\(bodies/);
  assert.doesNotMatch(B.buildSectionPrompt(city(), city().sections.find((s) => s.threeD)), /Give the 3D objects physics/);

  // Run the engine: the mirror opens through a circle clip with a settling zoom,
  // and the bridge draws its line while pushing in only during the draw.
  const motion = pageScripts(asked).scripts.find((x) => x.includes('function initMotion'));
  const stage = fakeEl(), next = fakeEl(), root = fakeEl({ 'data-portal': 'mirror' }), feat = fakeEl(), body = fakeEl();
  root.querySelector = (sel) => (sel === '[data-stage]' ? stage : null);
  root.nextElementSibling = next; root.offsetHeight = 4000;
  const inserted = [], made = [];
  feat.parentNode = { insertBefore: (el) => inserted.push(el) };
  const svgNode = (ns, tag) => { const el = fakeEl(); el.tag = tag; made.push(el); return el; };
  const make = () => fakeEl();
  const triggers = [];
  const ST = { update() {}, getAll: () => [], create(cfg) { triggers.push(cfg); return { progress: 0 }; } };
  const gsap = { registerPlugin() {}, ticker: { add() {}, remove() {}, lagSmoothing() {} }, fromTo() {}, to() {}, timeline() { return { fromTo() { return this; }, to() { return this; } }; } };
  function Lenis() { this.on = () => {}; this.raf = () => {}; this.destroy = () => {}; this.stop = () => {}; this.start = () => {}; this.options = {}; }
  vm.runInNewContext(motion, {
    window: { matchMedia: () => ({ matches: false }), addEventListener() {}, removeEventListener() {}, innerHeight: 800, innerWidth: 1280, scrollY: 0, gsap, ScrollTrigger: ST, Lenis },
    document: { body, documentElement: fakeEl(), createElement: make, createElementNS: svgNode, querySelector: (sel) => (sel === '.s-features' ? feat : null), querySelectorAll: (sel) => (/data-portal|data-scrub/.test(sel) ? [root] : []), addEventListener() {}, dispatchEvent() {}, fonts: null },
    CustomEvent: FakeEvent, Event: FakeEvent, getComputedStyle: () => ({ position: 'static' }), setTimeout, requestAnimationFrame: () => 0,
  });
  const ring = body.children.find((c) => c.className === 'portal-ring');
  assert.ok(ring, 'the mirror adds its glint ring');
  const update = triggers.find((t) => t.trigger === root).onUpdate;
  update({ progress: 0.86 });
  assert.match(next.style.clipPath, /^circle\([\d.]+px at 50% 400px\)$/, 'the next section opens through a circle at the middle of the screen');
  assert.equal(next.style.zIndex, 4, 'above the scene while it opens');
  assert.equal(next.style.scale, '1.0400', 'halfway through the opening the next section is 4% large');
  assert.ok(Number(ring.style.opacity) > 0);
  update({ progress: 1 });
  assert.equal(next.style.scale, '1.0000', 'and has settled by the end');
  assert.equal(next.style.clipPath, '', 'with no clip left');
  update({ progress: 0.3 });
  assert.equal(next.style.scale, '', 'scrolling back clears it');

  assert.equal(inserted.length, 1, 'one ribbon, inserted after the features section');
  assert.equal(inserted[0].className, 'ribbon-bridge');
  const paths = made.filter((e) => e.tag === 'path');
  assert.equal(paths.length, 2, 'a body and a highlight');
  assert.match(paths[0].attrs.d, /^M -?[\d.]+ [\d.]+ C [\d., -]+ S [\d., -]+$/, 'one smooth S-curve');
  const draw = triggers.find((t) => t.trigger === inserted[0]).onUpdate;
  draw({ progress: 0.5 });
  assert.equal(paths[0].style.strokeDasharray, '1000 1000');
  assert.equal(paths[0].style.strokeDashoffset, '500.0', 'half drawn halfway through the gap');
  draw({ progress: 1 });
  assert.equal(paths[1].style.strokeDashoffset, '0.0', 'fully drawn at the end');
  assert.equal(inserted[0].style.scale, undefined, 'no zoom, no pinning');
});

test('data-reel: the next screen arrives whole and smaller while the last one shrinks, then it zooms up and slides slowly', () => {
  const p = plan('a cinematic 3D landing page for a watch brand with a showcase of colourways');
  const motion = pageScripts(p).scripts.find((x) => x.includes('function initMotion'));
  const mk = (left, width) => { const it = fakeEl(); it.getBoundingClientRect = () => ({ left, width, top: 0, height: 400 }); return it; };
  const row1 = fakeEl(), row2 = fakeEl(), stage = fakeEl(), wrap = fakeEl(), prev = fakeEl(), reel = fakeEl();
  row1.scrollWidth = 3200; row2.scrollWidth = 3200; row1.parentNode = wrap; prev.tagName = 'SECTION';
  row1.children = [mk(100, 800), mk(1100, 800)]; row2.children = [mk(100, 800)];
  reel.querySelectorAll = () => [row1, row2]; reel.querySelector = () => stage; reel.previousElementSibling = prev;
  const sets = [], tos = [], triggers = [];
  const ST = { update() {}, getAll: () => [], create(cfg) { triggers.push(cfg); return { progress: 0 }; } };
  let cfg = null;
  const tl = { to(target, vars, at) { tos.push([target, vars, at]); return tl; }, progress: () => 0.5 };
  const gsap = { registerPlugin() {}, ticker: { add() {}, remove() {}, lagSmoothing() {} }, fromTo() {}, set: (...a) => sets.push(a), to() {}, timeline(c) { cfg = c; return tl; } };
  function Lenis(o) { Lenis.opts = o; this.on = () => {}; this.raf = () => {}; this.destroy = () => {}; this.stop = () => {}; this.start = () => {}; this.options = {}; }
  vm.runInNewContext(motion, {
    window: { matchMedia: () => ({ matches: false }), addEventListener() {}, removeEventListener() {}, innerHeight: 800, innerWidth: 1280, scrollY: 0, gsap, ScrollTrigger: ST, Lenis },
    document: { body: fakeEl(), documentElement: fakeEl(), createElement: () => fakeEl(), createElementNS: () => fakeEl(), querySelector: () => null, querySelectorAll: (sel) => (sel === '[data-reel]' ? [reel] : []), addEventListener() {}, dispatchEvent() {}, fonts: null },
    CustomEvent: FakeEvent, Event: FakeEvent, getComputedStyle: () => ({}), setTimeout, requestAnimationFrame: () => 0,
  });
  assert.ok(Lenis.opts.wheelMultiplier < 0.8 && Lenis.opts.lerp < 0.1, 'the whole page scrolls slower than the default');
  const first = sets.find(([t]) => t === stage)[1];
  assert.equal(first.scale, 0.9, 'the next screen starts as a whole, slightly smaller picture (not a cropped window)');
  assert.equal(first.transformOrigin, '50% 50%', 'centred, so it has an even margin all round');
  assert.match(first.clipPath, /^inset\(0px round 24px\)$/, 'with rounded corners and nothing cut off');
  const pre = triggers.find((c) => c.start === 'top bottom');
  pre.onUpdate({ progress: 1 });
  assert.equal(prev.style.scale, '0.9500', 'the previous screen eases back at the same time');
  assert.equal(prev.style.opacity, '0.700');
  pre.onUpdate({ progress: 0 });
  assert.equal(prev.style.scale, '1.0000', 'and is restored when scrolling back');
  assert.equal(cfg.scrollTrigger.pin, true);
  assert.ok(cfg.scrollTrigger.scrub >= 1, 'with smoothing so the camera glides');
  const length = Number(cfg.scrollTrigger.end.replace('+=', ''));
  assert.ok(length > 2 * 1920 * 1.6, `a slow sequence (${length}px of scrolling for two rows)`);
  const zoom = tos.find(([t]) => t === stage)[1];
  assert.equal(zoom.scale, 1, 'then the new screen zooms up to fill the window');
  const slides = tos.filter(([t, v]) => (t === row1 || t === row2) && 'x' in v);
  assert.equal(slides.length, 2, 'each row slides, the second the other way');
  assert.ok(slides[0][1].x < 0 && slides[1][1].x === 0);
  assert.ok(tos.some(([, v]) => Array.isArray(v.keyframes) && v.keyframes[0].scale > 1), 'with a gentle push on the whole row');
  cfg.onUpdate();
  assert.ok(Number(row1.children[0].style.props['--s']) < 0 && Number(row1.children[0].style.props['--d']) > 0, 'items know how far they are from the centre');
  assert.equal(reel.style.props['--reel'], '0.500');
});

test('a menu button opens its panel and closes it on Escape, an outside click or a chosen link', () => {
  const script = pageScripts(plan('a landing page for a bakery called Crumb')).scripts.find((s) => s.includes('function initDisclosures'));
  const src = script.match(/function initDisclosures\(\) \{[\s\S]*?\n\}/)[0];
  const panel = fakeEl(); panel.hidden = true; panel.contains = (n) => n.inPanel === true;
  const btn = fakeEl({ 'aria-controls': 'p', 'aria-expanded': 'false' }); btn.contains = (n) => n === btn; btn.focus = () => { btn.focused = true; };
  const doc = { handlers: {}, getElementById: () => panel, querySelectorAll: () => [btn], addEventListener(type, fn) { doc.handlers[type] = fn; }, removeEventListener() {} };
  const panelHandlers = {};
  panel.addEventListener = (type, fn) => { panelHandlers[type] = fn; };
  let click = null; btn.addEventListener = (type, fn) => { click = fn; };
  vm.runInNewContext(`${src}\nvar stop = initDisclosures();`, { document: doc });
  click(); assert.equal(btn.attrs['aria-expanded'], 'true'); assert.equal(panel.hidden, false, 'a click opens the panel');
  doc.handlers.keydown({ key: 'Escape' });
  assert.equal(panel.hidden, true, 'Escape closes it'); assert.ok(btn.focused, 'and returns focus to the button');
  click(); doc.handlers.click({ target: { inPanel: false } });
  assert.equal(panel.hidden, true, 'a click outside closes it');
  click(); doc.handlers.click({ target: { inPanel: true } });
  assert.equal(panel.hidden, false, 'a click inside leaves it open');
  panelHandlers.click({ target: { closest: (sel) => (sel === 'a' ? {} : null) } });
  assert.equal(panel.hidden, true, 'choosing a link closes it');
});

test('anchor links glide with Lenis, a reel is entered after its zoom, and the section in view is marked', () => {
  const p = plan('a cinematic 3D landing page for a watch brand with a showcase of colourways');
  const motion = pageScripts(p).scripts.find((x) => x.includes('function initMotion'));
  const link = (href) => fakeEl({ href }), links = [link('#craft'), link('#colourways'), link('#top'), link('https://example.com/')];
  const order = ['craft', 'colourways', 'top'];
  const target = (top, id) => { const el = fakeEl(); el.id2 = id; el.getBoundingClientRect = () => ({ top, left: 0, width: 100, height: 100 }); el.focus = () => {}; el.compareDocumentPosition = (o) => (order.indexOf(id) < order.indexOf(o.id2) ? 4 : 2); return el; };
  const els = { craft: target(-300, 'craft'), colourways: target(900, 'colourways'), top: target(-2000, 'top') };
  els.colourways.reelAnchor = () => 4321;
  const doc = { handlers: {}, body: fakeEl(), documentElement: fakeEl(), createElement: () => fakeEl(), createElementNS: () => fakeEl(), getElementById: (id) => els[id] ?? null, querySelector: () => null, querySelectorAll: (sel) => { if (/=#|\^=#/.test(sel)) throw new SyntaxError(`invalid selector ${sel}`); return sel === 'nav' ? [navEl] : sel.startsWith('nav a') ? links : []; }, elementsFromPoint: () => [navEl, under], addEventListener(type, fn) { doc.handlers[type] = fn; }, dispatchEvent() {}, fonts: null };
  const calls = [], scrollers = [];
  function Lenis() { this.on = (type, fn) => { if (type === 'scroll') scrollers.push(fn); }; this.raf = () => {}; this.destroy = () => {}; this.stop = () => {}; this.start = () => {}; this.options = {}; this.scrollTo = (...a) => calls.push(a); }
  const cover = fakeEl();
  const navEl = fakeEl(); navEl.contains = (n) => n === navEl;
  const host = fakeEl({ 'data-theme': 'light' }); const under = fakeEl(); under.closest = () => host;
  const ST = { update() {}, getAll: () => [{ trigger: cover, start: 777 }], create() { return { progress: 0 }; } };
  const gsap = { registerPlugin() {}, ticker: { add() {}, remove() {}, lagSmoothing() {} }, fromTo() {}, set() {}, to() {}, timeline() { return { to() { return this; }, progress: () => 0 }; } };
  const states = [];
  vm.runInNewContext(motion, {
    window: { matchMedia: () => ({ matches: false }), addEventListener() {}, removeEventListener() {}, innerHeight: 800, innerWidth: 1280, scrollY: 0, gsap, ScrollTrigger: ST, Lenis, MutationObserver: class { constructor(fn) { this.fn = fn; } observe() {} } },
    document: doc, history: { replaceState: (...a) => states.push(a) }, MutationObserver: class { constructor(fn) { this.fn = fn; } observe() {} },
    CustomEvent: FakeEvent, Event: FakeEvent, getComputedStyle: () => ({ position: 'fixed' }), setTimeout, requestAnimationFrame: () => 0,
  });
  assert.equal(navEl.attrs['data-theme'], 'light', 'a fixed nav takes the palette of the section beneath it');
  assert.equal(links[0].attrs['aria-current'], 'true', 'the section in view is marked');
  assert.equal(links[1].attrs['aria-current'], undefined);
  const click = (a) => { let stopped = false; doc.handlers.click({ target: { closest: () => a }, defaultPrevented: false, button: 0, preventDefault: () => { stopped = true; } }); return stopped; };
  assert.ok(click(links[0]), 'a link does not jump');
  assert.equal(calls[0][0], -300, 'it glides to where the section really starts (its slide-up offset removed)');
  assert.ok(calls[0][1].duration >= 1.5, 'slowly and smoothly');
  click(links[1]);
  assert.equal(calls[1][0], 4321, 'a reel is entered where its zoom has finished');
  assert.equal(states[0][2], '#craft', 'and the address follows');
  els.craft.classes.add('is-under'); els.craft.nextElementSibling = cover;
  click(links[0]);
  assert.equal(calls[2][0], 777, 'a section that a later page slides over is entered just before that page arrives');
  cover.offsetTop = 900; cover.offsetParent = null; els.craft.offsetHeight = 2400;
  click(links[0]);
  assert.equal(calls[3][0], 0, 'a section taller than the screen is entered at its own top, not at its bottom');
  delete cover.offsetTop;
  els.craft.getBoundingClientRect = () => ({ top: -1200 }); els.colourways.getBoundingClientRect = () => ({ top: 100 });
  scrollers.forEach((fn) => fn());
  assert.equal(links[1].attrs['aria-current'], 'true', 'the marked link follows the scroll');
  assert.equal(links[0].attrs['aria-current'], undefined);
  // Slide-up pages stack: the later section can sit above an earlier one, and still wins.
  els.craft.getBoundingClientRect = () => ({ top: 295 }); els.colourways.getBoundingClientRect = () => ({ top: 37 });
  scrollers.forEach((fn) => fn());
  assert.equal(links[1].attrs['aria-current'], 'true', 'the later section in page order is current, even when an earlier one sits lower');
});

test('the glass finish adds only reflections, so it cannot veil what is behind it, and a section can flip palette', () => {
  const p = plan('a cinematic 3D landing page for a watch brand with a showcase of colourways');
  const html = B.assemble(p, p.sections.map((def) => ({ def, section: { html: `<section class="s-${def.id}"></section>`, css: '', js: def.threeD ? 'import { ready } from "druve/scene-kit"; ready(null);' : '' } })))[0].content;
  const src = decodeURIComponent(html.match(/"druve\/scene-kit": "data:text\/javascript,([^"]+)"/)[1]);
  assert.match(src, /glass: \(opacity = 0\.35\) => phys\(\{ color: 0x000000, blending: THREE\.AdditiveBlending/, 'a black body with additive blending: no white film over the dial');
  assert.match(B.buildSectionPrompt(p, p.sections.find((d) => d.id === 'features')), /set data-theme="light" or "dark" on that section/);
  assert.match(B.buildSectionPrompt(p, p.sections.find((d) => d.id === 'features')), /Write no scroll or menu JavaScript of your own/);
});

test('one giant scene function is flagged, short named functions are not', () => {
  const p = plan('a cinematic 3D landing page for a camera brand');
  const scene = p.sections.find((x) => x.threeD);
  const body = Array.from({ length: 70 }, (_, i) => `  const v${i} = texture.print(draw${i});`).join('\n');
  const wiring = 'callouts(st, parts, labels, lines); ready(st); shape.extrude(s); const m = texture.grid();';
  const big = B.lintSection(p, scene, { html: '<section class="s-hero" data-portal="x"><div data-stage></div></section>', css: '', js: `function build(st) {\n${body}\n}\n${wiring}` });
  assert.ok(big.issues.some((i) => i.rule === 'scene-structure' && /function build is 7\d lines/.test(i.detail)));
  const small = B.lintSection(p, scene, { html: '<section class="s-hero" data-portal="x"><div data-stage></div></section>', css: '', js: `function a() {\n${body.split('\n').slice(0, 20).join('\n')}\n}\nconst b = () => {\n  return "}}} {{{";\n};\n// function huge() {\n${wiring}` });
  assert.ok(!small.issues.some((i) => i.rule === 'scene-structure'), 'braces in strings and comments do not confuse it');
  assert.match(B.buildSectionPrompt(p, scene), /small named functions of 30 lines or fewer/);
});

test('a scene that places its own labels is told to use callouts', () => {
  const p = plan('a cinematic 3D landing page for a camera brand');
  const scene = p.sections.find((x) => x.threeD);
  const own = B.lintSection(p, scene, { html: '<section class="s-hero" data-portal="x"><div data-stage></div></section>', css: '', js: 'v.project(camera); label.style.transform = "translate(1px, 2px)"; ready(st);' });
  assert.ok(own.issues.some((i) => i.rule === 'labels'));
  const good = B.lintSection(p, scene, { html: '<section class="s-hero" data-portal="x"><div data-stage></div></section>', css: '', js: 'const place = callouts(st, parts, labels, lines); ready(st);' });
  assert.ok(!good.issues.some((i) => i.rule === 'labels'));
});

// ------------------------------------------------------------ cost discipline

test('/plan and the echo provider spend no model calls', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const planned = await handleMessage('/plan a landing page for a bakery called Crumb', mock.providerConfig);
    assert.match(planned, /# Plan: Crumb/);
    assert.match(planned, /No model calls were made/);
    assert.equal(mock.calls.length, 0);

    const echoed = await handleMessage('a landing page for a bakery called Crumb', { provider: 'echo' });
    assert.match(echoed, /echo/);
    assert.match(echoed, /## Design decisions/);
  } finally { await mock.close(); }
});

// ---------------------------------------------- end to end through the shim

function filesOf(report) {
  return [...report.matchAll(/### `([^`]+)`\n\n(`{3,})\w*\n([\s\S]*?)\n\2/g)].map((m) => ({ path: m[1], content: m[3] }));
}

test('a healthy build costs one call per section and produces one working HTML file', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const report = await handleMessage('a landing page for a bakery called Crumb', mock.providerConfig);
    const p = plan('a landing page for a bakery called Crumb');
    assert.equal(mock.calls.length, p.sections.length, 'no planner, art director or retry calls');
    assert.ok(mock.calls.every((c) => c.role === 'builder'));

    const files = filesOf(report);
    assert.deepEqual(files.map((f) => f.path), ['index.html']);
    const html = files[0].content;
    for (const s of p.sections) assert.match(html, new RegExp(`class="s-${s.id}"`));
    assert.match(html, /--accent: #A84A27/, 'tokens come from the chosen palette');
    assert.match(html, /family=Fraunces:wght@400;700&family=Instrument\+Sans:wght@400;700/);
    assert.match(html, /localStorage\.getItem\(k\)/, 'theme is set before first paint');
    assert.doesNotMatch(html, /lenis|gsap/i, 'ordinary scrolling loads no scroll library');
    assert.match(report, /No issues found by the automatic checks/);
    assert.match(report, /druve-project \{/);
    assert.match(report, /Nothing was run or previewed/);
  } finally { await mock.close(); }
});

test('a heavy-scroll Next.js build wires Lenis and GSAP and the right install step', async () => {
  const mock = await startMockProvider({ scenario: 'healthy' });
  try {
    const report = await handleMessage('a cinematic scrollytelling landing page for a luxury watch brand, in Next.js', mock.providerConfig);
    const paths = filesOf(report).map((f) => f.path);
    for (const f of ['app/layout.js', 'app/page.js', 'app/globals.css', 'components/Hero.jsx', 'components/MotionRoot.jsx', 'components/ThemeToggle.jsx']) {
      assert.ok(paths.includes(f), `missing ${f}`);
    }
    const layout = filesOf(report).find((f) => f.path === 'app/layout.js').content;
    assert.match(layout, /import \{ Syncopate, Manrope, Shadows_Into_Light \} from 'next\/font\/google'/);
    assert.match(layout, /variable: '--font-accent-face'/);
    assert.match(layout, /d=true/, 'a watch page opens dark first');
    assert.match(layout, /import 'lenis\/dist\/lenis\.css'/);
    assert.match(report, /npm install lenis gsap/);
    const motion = filesOf(report).find((f) => f.path === 'components/MotionRoot.jsx').content;
    assert.match(motion, /^'use client';/);
    assert.match(motion, /import\('gsap\/ScrollTrigger'\)/);
  } finally { await mock.close(); }
});

test('a reply cut off by the output limit is continued, not lost', async () => {
  const mock = await startMockProvider({ scenario: 'build-truncated' });
  try {
    const report = await handleMessage('a landing page for a bakery called Crumb', mock.providerConfig);
    const p = plan('a landing page for a bakery called Crumb');
    assert.equal(mock.calls.filter((c) => c.role === 'continuation').length, 1);
    assert.equal(mock.calls.length, p.sections.length + 1);
    const html = filesOf(report)[0].content;
    assert.match(html, /\.s-hero \{ padding-block: var\(--space-7\); \}/, 'the continued CSS arrived intact');
    assert.doesNotMatch(html, /=====/, 'no protocol markers leak into the page');
  } finally { await mock.close(); }
});

test('slop from the model is fixed or flagged in the report', async () => {
  const mock = await startMockProvider({ scenario: 'build-slop' });
  try {
    const report = await handleMessage('a landing page for a bakery called Crumb', mock.providerConfig);
    const html = filesOf(report)[0].content;
    assert.doesNotMatch(html, /family=Inter|font-family: Inter/);
    assert.doesNotMatch(html, /#6D28D9/i, 'a literal purple is mapped to a token');
    assert.match(report, /## Quality checks/);
    assert.match(report, /\*\*Check\*\* \(hero\): uses 1 emoji/);
    assert.match(report, /Fixed \(hero\): mapped \d+ hard-coded colour/);
  } finally { await mock.close(); }
});

test('a rejected key stops the whole build instead of spending a call per section', async () => {
  const mock = await startMockProvider({ scenario: 'build-401' });
  try {
    const report = await handleMessage('a landing page for a bakery with pricing and faq', mock.providerConfig);
    const sections = plan('a landing page for a bakery with pricing and faq').sections.length;
    assert.ok(mock.calls.length <= 4, `at most one concurrent wave may fail, got ${mock.calls.length} of ${sections}`);
    assert.match(report, /could not be built/);
    assert.match(report, /rejected the request \(401\)/);
    assert.doesNotMatch(report, /## Files/, 'no page is presented when nothing was built');
  } finally { await mock.close(); }
});

test('review and repair envelopes still take the review path', async () => {
  const report = await handleMessage(JSON.stringify({
    mode: 'review', scope: 's', repo: {}, files: [{ path: 'a.mjs', content: 'x' }], checks: [],
    authorization: { repair: false, allowedTargets: [] },
  }), { provider: 'echo' });
  assert.match(report, /Review not run/);
  assert.ok(B.looksLikeEnvelope('{"mode":"review"}'));
  assert.ok(!B.looksLikeEnvelope('a landing page {with braces}'));
});

test('a brand name with an ampersand survives into the page title', () => {
  const p = plan('a landing page for a coffee roaster called Ember & Oak');
  for (const stack of ['html', 'vite']) {
    const files = B.assemble({ ...p, stack }, p.sections.map((def) => ({ def, section: { html: '<section></section>', jsx: 'export default function X() {}', css: '', js: '' } })));
    assert.match(files.find((f) => f.path === 'index.html').content, /<title>Ember &amp; Oak<\/title>/, `${stack} title`);
  }
});

// ------------------------------------------------- briefs with their own lists

const ATHLETE = [
  'A luxury, cinematic 3D portfolio site for a footballer called Vela, with a leather loading screen and a tough, dramatic font for the name.',
  'Sections:',
  '- clubs: each club he played for, one chapter each, turning like a prism',
  '- trophies (3d): a lit cabinet of trophies built in 3D',
  '- archive (3d): an old television that plays his early photos',
  '- 2bad: not a valid line',
  'Media:',
  '- assets/vela.png: cutout of the player, a dashboard of muscles in his shirt',
  '- assets/clip.mp4: his first press conference',
  '- /etc/passwd.png: not relative',
].join('\n');

test('a brief can name its own sections and supply its own media', () => {
  const p = plan(ATHLETE);
  assert.deepEqual(p.sections.map((s) => s.id), ['intro', 'hero', 'clubs', 'trophies', 'archive', 'cta']);
  assert.deepEqual(p.sections.filter((s) => s.threeD).map((s) => s.id), ['hero', 'trophies', 'archive'], 'the landing scene plus every section marked (3d)');
  assert.equal(B.mainScene(p), 'hero');
  assert.equal(p.sections.find((s) => s.id === 'clubs').guide, 'each club he played for, one chapter each, turning like a prism');
  assert.deepEqual(p.media.map((m) => [m.src, m.kind]), [['assets/vela.png', 'image'], ['assets/clip.mp4', 'video']]);
  assert.ok(p.notes.some((n) => /2bad/.test(n)) && p.notes.some((n) => /passwd/.test(n)), 'bad lines are reported, not used');
  assert.equal(p.kind, 'landing', 'a caption that mentions a dashboard does not turn the page into an app');
  assert.equal(p.fontsId, 'dramatic', 'a tough, dramatic font asks for the condensed pair');
  assert.equal(p.surface, 'leather');
  assert.ok(p.darkFirst, 'a leather page opens dark');
  assert.match(p.request, /Media:\n- assets\/vela\.png/, 'the prompts still get the whole brief');
});

test('section prompts list the supplied media and keep the portal on the main scene', () => {
  const p = plan(ATHLETE);
  const hero = B.buildSectionPrompt(p, p.sections.find((s) => s.id === 'hero'));
  const trophies = B.buildSectionPrompt(p, p.sections.find((s) => s.id === 'trophies'));
  const clubs = B.buildSectionPrompt(p, p.sections.find((s) => s.id === 'clubs'));
  assert.match(hero, /SUPPLIED MEDIA[\s\S]*assets\/vela\.png \(image\): cutout of the player/);
  assert.match(hero, /data-portal="frame"/);
  assert.doesNotMatch(trophies, /data-portal=/, 'only the main scene opens as a portal');
  assert.match(trophies, /owns a 3D scene of its own/);
  assert.match(trophies, /build it with soon\(canvas, build\)/, 'scenes further down build ahead of time, one at a time');
  assert.match(trophies, /crt\(\{ width, cabinet, antenna \}\)/, 'the kit offers the television');
  assert.match(clubs, /THIS SECTION: each club he played for/);
  assert.match(clubs, /data-turn/);
  assert.match(clubs, /--brand-<name>/, 'named team colours have a home');
  assert.match(clubs, /data-surface="leather"/);
  const intro = B.buildSectionPrompt(p, p.sections[0]);
  assert.match(intro, /intro-line/);
  assert.match(intro, /stitched leather/);
});

test('lint flags files the brief did not supply', () => {
  const p = plan(ATHLETE);
  const s = p.sections.find((x) => x.id === 'clubs');
  const ok = B.lintSection(p, s, { html: '<section class="s-clubs"><img src="assets/vela.png" alt="Vela"><video src="assets/clip.mp4" muted></video></section>', css: '', js: '' });
  assert.ok(!ok.issues.some((i) => i.rule === 'media'));
  const bad = B.lintSection(p, s, { html: '<section class="s-clubs"><img src="assets/made-up.png" alt=""></section>', css: '.s-clubs { --brand-red: #DA291C; background: var(--brand-red); }', js: '' });
  assert.ok(bad.issues.some((i) => i.rule === 'media' && /made-up\.png/.test(i.detail)));
  assert.match(bad.section.css, /--brand-red: #DA291C/, 'brand colours in custom properties are kept');
  const joined = B.lintSection(p, s, { html: '<section class="s-clubs"></section>', css: '', js: 'texture.image("assets/" + name);' });
  assert.ok(!joined.issues.some((i) => i.rule === 'media'), 'a path built from parts is not a missing file');
});

test('each 3D section gets its own module; leather, turning and counting ship with the page', () => {
  const p = plan(ATHLETE);
  const built = p.sections.map((def) => ({ def, section: { html: `<section class="s-${def.id}"></section>`, css: '', js: def.threeD ? `import { ready } from "druve/scene-kit"; const ${def.id}Scene = 1; ready(null);` : '' } }));
  const html = B.assemble(p, built)[0].content;
  assert.equal((html.match(/<script type="module">/g) ?? []).length, 3, 'three scenes, three modules: no clashing imports or names');
  assert.match(html, /\[data-surface="leather"\]/);
  assert.match(html, /el\.setAttribute\("data-surface", "leather"\)/, 'the intro is pressed into leather');
  assert.match(html, /\[data-turn\]/);
  assert.match(html, /function initCounts/);
  assert.match(html, /family=Anton/);
  const plain = pageScripts(plan('a cinematic landing page for a watch brand')).html;
  assert.doesNotMatch(plain, /data-surface="leather"\] \{/, 'pages without leather do not ship it');
});

test('the scene kit compiles with the card, television, leather and wood additions', () => {
  const kit = decodeURIComponent(pageKit());
  for (const name of ['card', 'crt']) assert.match(kit, new RegExp(`export function ${name}\\(`));
  assert.match(kit, /image: \(src, onLoad\)/);
  assert.match(kit, /leather: \(color = /);
  const body = kit.replace(/^import[^\n]*\n/gm, '').replace(/^export \{[^}]*\};?\n/gm, '').replace(/^export /gm, '');
  assert.doesNotThrow(() => new vm.Script(`(function () {\n${body}\n})`), 'the kit is valid JavaScript');
});

test('data-count counts a figure up once, keeping its separators', () => {
  const script = pageScripts(plan(ATHLETE)).scripts.find((s) => s.includes('function initCounts'));
  const src = script.match(/function initCounts\(\) \{[\s\S]*?\n\}/)[0];
  const el = fakeEl({ value: '1300' });
  el.textContent = '1,300+';
  el.style = { fontVariantNumeric: '' };
  let observer = null;
  const frames = [];
  let now = 0;
  const ctx = {
    document: { querySelectorAll: () => [el] },
    window: { IntersectionObserver: true, matchMedia: () => ({ matches: false }) },
    IntersectionObserver: function (cb) { observer = cb; this.observe = () => {}; this.unobserve = () => {}; this.disconnect = () => {}; },
    performance: { now: () => now }, requestAnimationFrame: (fn) => frames.push(fn),
  };
  vm.runInNewContext(`${src}\ninitCounts();`, ctx);
  assert.equal(el.textContent, '0+', 'it starts from zero');
  observer([{ isIntersecting: true, target: el }]);
  now = 600; frames.shift()(600);
  assert.match(el.textContent, /^\d{1,3}(,\d{3})?\+$/, `mid-count keeps the format (${el.textContent})`);
  now = 9999; while (frames.length) frames.shift()(9999);
  assert.equal(el.textContent, '1,300+', 'and lands on the written figure');
});

test('mood words match whole stems: a "team" is not "tea"', () => {
  assert.equal(plan('a luxury landing page for a football team').paletteId, 'noir-gold');
  assert.equal(plan('a landing page for a tea shop').paletteId, 'paper-terracotta');
});

// ------------------------------------------------- round 2 of the athlete page

test('leather is generated in the page as a seamless pebble tile, in two grains', () => {
  const p = plan(ATHLETE);
  const html = pageScripts(p).html;
  assert.match(html, /function leatherTiles\(/);
  assert.match(html, /initLeather\(\);/);
  assert.match(html, /background-blend-mode: soft-light, multiply, screen, multiply/, 'lit rims in screen, crevices in multiply, like a photographed tile');
  assert.match(html, /data-grain="fine"/);
  assert.doesNotMatch(html, /feTurbulence/, 'no more noise filters standing in for leather');
  const src = html.match(/function blurWrap[\s\S]*?\nfunction initLeather/)[0].replace(/\nfunction initLeather$/, '');
  class ImageData { constructor(w, h) { this.width = w; this.height = h; this.data = new Uint8ClampedArray(w * h * 4); } }
  const out = vm.runInNewContext(`${src}\nleatherTiles(64, 8, 0.55)`, { ImageData, Math });
  const lo = out[1].data, vals = new Set();
  for (let i = 0; i < lo.length; i += 4) vals.add(lo[i]);
  assert.ok(vals.size > 40, 'the crevice tile has real tonal range');
  const edge = (img, x, y) => img.data[(y * 64 + x) * 4];
  let diff = 0;
  for (let y = 0; y < 64; y++) diff += Math.abs(edge(out[1], 0, y) - edge(out[1], 63, y));
  assert.ok(diff / 64 < 40, 'it tiles without a visible seam');
  assert.doesNotMatch(pageScripts(plan('a landing page for a bakery called Crumb')).html, /leatherTiles/);
});

test('dotted type types in, holds dotted, then fills along a diagonal', () => {
  const html = pageScripts(plan(ATHLETE)).html;
  const src = html.match(/function typeAt\(el, chars, p\) \{[\s\S]*?\n\}/)[0];
  const chars = [0, 0.1, 0.3, 0.5].map((d) => { const c = fakeEl(); c._d = d; return c; });
  const el = fakeEl();
  const run = (p) => vm.runInNewContext(`${src}\ntypeAt(el, chars, ${p});`, { el, chars });
  run(0.2);
  assert.deepEqual(chars.map((c) => c.classes.has('is-typed')), [true, true, false, false], 'letters appear in order');
  assert.deepEqual(chars.map((c) => c.classes.has('is-caret')), [false, true, false, false], 'one caret, after the last letter typed');
  assert.ok(el.classes.has('is-typing'));
  run(0.5);
  assert.ok(chars.every((c) => c.classes.has('is-typed') && !c.classes.has('is-filled')), 'then the whole line holds as dots');
  run(0.62);
  assert.deepEqual(chars.map((c) => c.classes.has('is-filled')), [true, true, false, false], 'the fill sweeps from the leading edge');
  run(1);
  assert.ok(chars.every((c) => c.classes.has('is-filled')));
  assert.match(html, /-webkit-text-fill-color: transparent; background-image: radial-gradient\(circle, currentColor/, 'the dots are a halftone of the text colour');
});

test('transitions and objects that carry the eye are in the engine and the prompts', () => {
  const p = plan(ATHLETE);
  const html = pageScripts(p).html;
  assert.match(html, /\[data-slide="tilt"\] \{[^}]*clip-path: polygon\(0 calc\(var\(--tilt, 0\) \* 22vh\)/);
  assert.match(html, /data-carry-to/);
  assert.match(html, /function initFloat\(\)/);
  assert.match(html, /e\.deltaX/, 'objects turn with a two-finger horizontal swipe');
  assert.match(html, /\[data-sway\] \{ translate: calc\(var\(--px, 0\)/);
  assert.match(html, /\.menu-bars::before, \.menu-bars::after/);
  const hero = B.buildSectionPrompt(p, p.sections.find((s) => s.id === 'hero'));
  assert.match(hero, /class="menu-bars"/);
  assert.match(hero, /no frame, box, card or drop shadow/, 'cutouts are never given drop shadows');
  assert.match(hero, /data-type/);
  assert.match(hero, /data-float/);
  const kit = decodeURIComponent(pageKit());
  assert.match(kit, /export function turntable\(/);
  assert.match(kit, /HDRLoader/);
  assert.match(kit, /skin \} = \{\}/);
});

// ------------------------------------------------- round 3 of the athlete page

test('pages flow in like liquid, products dissolve one at a time, and the slant carries a gold band', () => {
  const p = plan(ATHLETE);
  const html = pageScripts(p).html;
  assert.match(html, /var flowIn = function \(el\)/, 'data-slide="flow" brings pages in behind a wave of their own surface');
  assert.doesNotMatch(html, /wheelIn|\.is-wheel/, 'the page wheel is gone');
  assert.match(html, /var fade = el\.getAttribute\("data-turn"\) === "fade"/);
  assert.match(html, /\.slide-edge \{[^}]*repeating-linear-gradient\(-58deg/, 'the slanted edge is a striped gold band');
  assert.match(html, /ease: tilt \? "power3\.out" : "none"/, 'the landing slide-up starts fast and lands slowly');
  assert.match(html, /var pinsSelf = el\.matches\("\[data-turn\], \[data-track\], \[data-reel\], \[data-pin\]"\); if \(pinsSelf\)/, 'a page that pins is never moved by its slide, only its edge');
  assert.match(html, /\.slide-edge \{[^}]*opacity: min\(1, calc\(var\(--tilt, 0\) \* 6\)\)/, 'the outline fades as the slant lands, so it never sits on a pinned page');
  assert.match(html, /wheelMultiplier: 0\.44/, 'every page scrolls slower by default');
  assert.match(html, /window\.innerHeight \* 2\.2/, 'turning chapters take longer per face');
  const hero = B.buildSectionPrompt(p, p.sections.find((s) => s.id === 'hero'));
  assert.match(hero, /data-slide="flow"/);
  assert.match(hero, /never rotate or hide whole pages/);
  assert.match(hero, /data-turn="fade"/);
});

test('the pouring edge starts and lands flat and never leaves its band', () => {
  const html = pageScripts(plan(ATHLETE)).html;
  const src = html.match(/var flowEdge = function \(p, h\) \{[\s\S]*?\n  \};/)[0];
  const flowEdge = new Function(src + ' return flowEdge;')();
  const ys = (p) => flowEdge(p, 300).map((y) => +y.toFixed(1));
  assert.ok(ys(0).every((y) => y === 300) && ys(1).every((y) => y === 300), 'flat before it arrives and once it lands');
  const mid = ys(0.25);
  assert.ok(Math.min(...mid) < 120 && Math.max(...mid) <= 300 && Math.min(...mid) >= 0, 'a tall wave mid-way that stays inside the lip');
  assert.notDeepEqual(ys(0.25), ys(0.4), 'the crest travels');
  assert.match(html, /\.flow-rim \{[^}]*var\(--flow-edge/, 'a lit rim follows the wave so the edge always reads');
  assert.match(html, /el\.style\.transform = "translate3d\(0, " \+ \(-\(1 - e\) \* V - \(1 - p\) \* V\)/, 'the next page pours down from above instead of rising');
  assert.match(html, /\.flow-backing \{ position: fixed; inset: 0; z-index: -1;/, 'the page before\'s own surface fills any gap, never the empty ground');
  assert.match(html, /new ResizeObserver\(function \(\) \{ var h = document\.documentElement\.scrollHeight;[^']*ST\.refresh\(\)/, 'triggers are re-measured when late content changes the page height');
  assert.match(html, /var pins = prev && \(prev\.classList\.contains\("pin-spacer"\)/, 'a page never moves the pinned page before it (that blacked out the clubs on the way back up)');
  assert.match(html, /if \(prev && !pins\) gsap\.fromTo\(prev/);
  assert.match(html, /shade\.style\.opacity = \(p \* 0\.28\)/, 'the page behind dims a little, never to a dark band');
  assert.match(html, /\.is-type\[data-type="scroll"\] \.type-c \{ opacity: 0\.3; \}/, 'a scroll-typed quote is visible as faint dots before it types');
  assert.match(html, /to\.style\.visibility = p >= \(grow \? 0\.55 : 0\.999\)/, 'a grown surface hands over without holding an empty frame');
});

test('leather has depth, lower scenes are ready before they are reached, and the TV lights its room', () => {
  const html = pageScripts(plan(ATHLETE)).html;
  assert.match(html, /function leatherLight\(\)/, 'a raking light follows the cursor across the grain');
  assert.match(html, /\.leather-light \{[^}]*mix-blend-mode: screen/);
  assert.match(html, /inset 0 -0\.9rem 1\.6rem -0\.8rem/, 'leather edges roll away into shadow');
  const kit = decodeURIComponent(pageKit());
  assert.match(kit, /export function soon\(canvas, build\)/);
  assert.match(kit, /requestIdleCallback/, 'built while the browser is idle');
  assert.match(kit, /renderer\.compile\(st\.scene, st\.camera\)/, 'shaders compile before the first frame, not mid-scroll');
  assert.match(kit, /rootMargin: "60% 0px"/, 'a scene draws before it is on screen');
  assert.match(kit, /new THREE\.PointLight\(0xc4d6ff/, 'the picture lights the room');
  assert.match(kit, /float corner = length/, 'the tube face has round corners');
  assert.match(html, /var grow = to\.hasAttribute\("data-carry-grow"\)/, 'a card can open into the next page');
  assert.match(html, /ghost\.style\.borderRadius = mix\(r0, 0\)/);
});

test('supplied 3D scans load as models, and a scanned TV keeps the picture tube on its own glass', () => {
  const kit = decodeURIComponent(pageKit());
  assert.match(kit, /GLTFLoader/);
  assert.match(kit, /export function model\(src, \{ width, height \} = \{\}\)/);
  assert.match(kit, /if \(scan && screen\) return scannedCrt/);
  const p = plan(ATHLETE + '\n- assets/scans/tv/tv.gltf: a scanned television');
  const scene = B.buildSectionPrompt(p, p.sections.find((s) => s.id === 'trophies'));
  assert.match(scene, /A \(model\) file is a scanned 3D object/);
  assert.match(scene, /assets\/scans\/tv\/tv\.gltf \(model\)/);
});

test('every page ships a monogram favicon in its own colours', () => {
  const html = pageScripts(plan(ATHLETE)).html;
  assert.match(html, /<link rel="icon" href="data:image\/svg\+xml,[^"]*%3Crect/, 'no request for a missing /favicon.ico');
});

test('chapters can pour down like a waterfall instead of turning sideways', () => {
  const p = plan(ATHLETE);
  const html = pageScripts(p).html;
  assert.match(html, /fall = el\.getAttribute\("data-turn"\) === "fall"/);
  assert.match(html, /var pour = function \(f, i, off\)/, 'the next face pours in from above');
  assert.match(html, /into \? -off \* SH : a \* 30 \* vh/, 'the incoming face drops from above, the old one sinks below');
  assert.match(html, /\.is-falling \[data-turn-face\] \{ filter: none;/, 'no per-frame filter on full-screen faces');
  assert.match(html, /\.fall-edge \{[^}]*var\(--fall-edge, var\(--accent\)\)/, 'the leading edge carries an outline in the face accent');
  assert.match(html, /lift = Math\.max\(lift, 7 \* vh - \(y \+ tops\[i\]\[k\] \+ c\)\)/, 'the cascade moves down as one group so its top block stays on screen and nothing overlaps');
  const clubs = B.buildSectionPrompt(p, p.sections.find((s) => s.id === 'clubs'));
  assert.match(clubs, /data-turn="fall"/);
});

test('aged leather is a crackled, mottled hide and 3D scenes get the R3F craft rules', () => {
  const p = plan(ATHLETE);
  const html = pageScripts(p).html;
  assert.match(html, /function crackleTiles\(n\)/);
  assert.match(html, /\[data-grain="aged"\]/);
  const scene = B.buildSectionPrompt(p, p.sections.find((s) => s.id === 'trophies'));
  assert.match(scene, /Scene craft:/);
  assert.match(scene, /scaled by the frame delta/);
  assert.match(scene, /ambient occlusion/);
  assert.match(scene, /never contain a backtick/);
  const react = plan('a cinematic 3D landing page for a sneaker brand in React');
  assert.match(B.buildSectionPrompt(react, react.sections.find((s) => s.threeD)), /frameloop="demand"/);
  const kit = decodeURIComponent(pageKit());
  for (const name of ['ball', 'frame', 'crt']) assert.match(kit, new RegExp(`export function ${name}\\(`));
  assert.match(kit, /GTAOPass/);
  assert.match(kit, /SMAAPass/);
  assert.match(kit, /texture\.panels = once/);
});
