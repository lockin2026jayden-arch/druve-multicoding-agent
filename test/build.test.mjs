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
    classList: { add: (c) => el.classes.add(c), remove: (c) => el.classes.delete(c), toggle: (c, on) => (on ? el.classes.add(c) : el.classes.delete(c)) },
    getAttribute: (k) => el.attrs[k] ?? null, setAttribute: (k, v) => { el.attrs[k] = v; }, hasAttribute: (k) => k in el.attrs,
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

test('data-scrub publishes scroll progress to section code, only on heavy pages', () => {
  const heavy = plan('a cinematic landing page for a watch brand');
  const hero = heavy.sections.find((s) => s.id === 'hero');
  assert.match(B.buildSectionPrompt(heavy, hero), /data-scrub/);
  assert.match(B.buildSectionPrompt(heavy, hero), /data-feel="heavy"/);
  assert.match(B.buildSectionPrompt(heavy, hero), /data-slide/);
  const native = plan('a landing page for a bakery called Crumb');
  assert.doesNotMatch(B.buildSectionPrompt(native, native.sections[0]), /data-scrub|data-feel|data-slide/);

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

test('hover effects drive CSS variables and classes, and do nothing on touch or reduced motion', () => {
  const p = plan('a landing page for a bakery called Crumb');
  assert.ok(p.interactive);
  const { scripts } = pageScripts(p);
  const src = scripts.find((s) => s.includes('function initHover')).match(/function initHover\(\) \{[\s\S]*?\n\}/)[0];

  const world = (media) => {
    const handlers = {};
    const body = fakeEl();
    const ctx = {
      window: { matchMedia: (q) => ({ matches: media(q) }) },
      document: { body, documentElement: fakeEl(), createElement: () => fakeEl(), addEventListener: (t, fn) => { handlers[t] = fn; }, removeEventListener(t) { delete handlers[t]; } },
      CustomEvent: FakeEvent, requestAnimationFrame: () => 1, cancelAnimationFrame() {},
    };
    vm.runInNewContext(`${src}\nvar stop = initHover();`, ctx);
    return { ctx, handlers, body };
  };

  const touch = world((q) => !q.includes('hover: hover'));
  assert.deepEqual(Object.keys(touch.handlers), [], 'a touch device gets no listeners');
  assert.equal(touch.body.children.length, 0, 'and no cursor ring');
  const still = world((q) => q.includes('reduce'));
  assert.deepEqual(Object.keys(still.handlers), [], 'reduced motion gets no listeners');

  const { handlers, body, ctx } = world((q) => q.includes('hover: hover') || q.includes('pointer: fine'));
  assert.equal(body.children[0].className, 'cursor-ring', 'a fine pointer gets the ring');
  const tilt = fakeEl({ 'data-hover': 'tilt' });
  const magnet = fakeEl({ 'data-hover': 'magnet' });
  const trail = fakeEl({ 'data-hover': 'trail' });
  const other = fakeEl();
  const move = (target, x = 150, y = 75, t = 100) => handlers.pointermove({ clientX: x, clientY: y, timeStamp: t, target });

  move(tilt);
  assert.ok(tilt.classes.has('is-hover'));
  assert.equal(tilt.style.props['--px'], '-0.500');
  assert.equal(tilt.style.props['--py'], '-0.500');
  assert.equal(tilt.style.props['--mx'], '50px');
  move(magnet, 250, 125);
  assert.ok(!tilt.classes.has('is-hover'), 'leaving an element clears it');
  assert.equal(tilt.style.props['--px'], undefined);
  assert.deepEqual(tilt.events.map((e) => e.detail), [true, false]);
  assert.equal(magnet.style.translate, '5.0px 4.0px', 'a magnet leans toward the pointer through the translate property');
  move(trail, 150, 75, 200);
  move(trail, 160, 80, 240);
  const layer = trail.children.find((c) => c.className === 'hover-trail');
  assert.ok(layer, 'a trail layer is created on first hover');
  assert.equal(layer.children.length, 2, 'dots are spawned, throttled by time');
  move(trail, 170, 85, 245);
  assert.equal(layer.children.length, 2, 'a move within 30ms adds nothing');
  move(other);
  assert.ok(!trail.classes.has('is-hover'));
  ctx.stop();
  assert.equal(body.children.length, 0, 'cleanup removes the ring');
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
  assert.ok(bare.issues.some((i) => i.rule === 'portal' && /data-portal="doors-x"/.test(i.detail)));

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
  const metrics = { 'Syncopate': 0.671, 'Cinzel Decorative': 0.831, 'Fraunces': 0.7, 'Newsreader': 0.676, 'Bricolage Grotesque': 0.66, 'Instrument Serif': 0.72 };
  const accent = { 'Monsieur La Doulaise': [0.172, 0.59], 'Oooh Baby': [0.381, 0.783], 'Shadows Into Light': [0.604, 0.899], 'Gloria Hallelujah': [0.525, 0.893] };
  for (const [id, f] of Object.entries(B.FONT_PAIRS)) {
    const cap = metrics[f.display], [x, asc] = accent[f.accent];
    assert.ok(f.accentScale >= 0.8 && f.accentScale <= 1.9, `${id}: scale ${f.accentScale} out of range`);
    assert.ok((x * f.accentScale) / cap >= 0.3, `${id}: accent x-height is unreadably small beside ${f.display}`);
    assert.ok((asc * f.accentScale) / cap <= 1.7, `${id}: accent ascenders tower over ${f.display}`);
  }
  const wide = plan('a cinematic landing page for a watch brand');
  const html = pageScripts(wide).html;
  assert.match(html, /--accent-scale: 1\.65;/);
  assert.match(html, /--display-case: uppercase;/, 'a wide display face is set in capitals with open tracking');
  assert.match(html, /--step-5: clamp\(2\.2rem/, 'and its largest sizes are brought down');
  const narrow = pageScripts(plan('a landing page for a bakery called Crumb')).html;
  assert.match(narrow, /--display-case: none;/);
  assert.match(narrow, /--step-5: clamp\(2\.9rem/);
  assert.match(narrow, /font-size: calc\(1em \* var\(--accent-scale, 1\.2\)\); line-height: 0; white-space: nowrap/, 'one baseline, no stretched lines, no split words');
});

test('3D pages carry the portal, exploded-view and interaction standards, chosen to fit the subject', () => {
  assert.equal(B.portalFor('a compact 3D city'), 'doors-x');
  assert.equal(B.portalFor('a camera lens showcase'), 'iris');
  assert.equal(B.portalFor('a rocket launch'), 'wipe-y');
  assert.equal(B.portalFor('a road trip'), 'wipe-x');
  assert.equal(B.portalFor('a watch'), 'doors-y');
  assert.equal(B.portalFor('a city with an iris opening'), 'iris', 'an explicit word wins over the subject');

  const city = plan('a cinematic 3D landing page for a compact city planner');
  assert.equal(city.portal, 'doors-x');
  const scene = city.sections.find((s) => s.threeD);
  const prompt = B.buildSectionPrompt(city, scene);
  assert.match(prompt, /data-portal="doors-x"/);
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
  assert.doesNotMatch(pageScripts(off).html, /initHover|cursor-ring"/);
  const html = pageScripts(landing).html;
  assert.match(html, /function initHover\(\)/);
  assert.match(html, /\ninitHover\(\);/);
  assert.match(html, /\.cursor-ring \{/);
  assert.match(html, /@media \(hover: hover\) and \(pointer: fine\) and \(prefers-reduced-motion: no-preference\)/, 'hover-only hiding is gated, so touch visitors see everything');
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
    assert.match(layout, /import \{ Syncopate, Manrope, Monsieur_La_Doulaise \} from 'next\/font\/google'/);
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
