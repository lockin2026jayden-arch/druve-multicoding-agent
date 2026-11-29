// Code metrics a reviewer can trust more than impressions: function length,
// parameter count, nesting depth and long lines. A brace counter, not a
// parser: strings and comments are blanked first, which is accurate enough
// for plain JavaScript. Usage: node metrics.mjs <file>...
import { readFileSync } from 'node:fs';

const blank = (src) => src
  .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
  .replace(/\/\/[^\n]*/g, (m) => ' '.repeat(m.length))
  .replace(/(['"`])(?:\\.|(?!\1)[^\\\n])*\1/g, (m) => `"${' '.repeat(Math.max(0, m.length - 2))}"`);

const HEADS = [
  /function\s*\*?\s*([\w$]*)\s*\(([^)]*)\)\s*\{/g,
  /([\w$]+)\s*[:=]\s*(?:async\s*)?\(([^)]*)\)\s*=>\s*\{/g,
  /^\s*(?:async\s+)?([\w$]+)\s*\(([^)]*)\)\s*\{/gm,
];
const KEYWORDS = new Set(['if', 'for', 'while', 'switch', 'catch', 'function']);

// Top-level commas only: a destructured { a, b, c } is one parameter.
function countParams(list) {
  if (!list.trim()) return 0;
  let depth = 0, n = 1;
  for (const ch of list) { if ('{[('.includes(ch)) depth++; else if ('}])'.includes(ch)) depth--; else if (ch === ',' && depth === 0) n++; }
  return n;
}

export function measure(src) {
  const code = blank(src);
  const lineAt = (i) => code.slice(0, i).split('\n').length;
  const seen = new Set();
  const fns = [];
  for (const re of HEADS) {
    for (const m of code.matchAll(re)) {
      const open = m.index + m[0].length - 1;
      if (seen.has(open) || KEYWORDS.has(m[1])) continue;
      seen.add(open);
      let depth = 0, deepest = 0, i = open;
      for (; i < code.length; i++) {
        if (code[i] === '{') deepest = Math.max(deepest, ++depth);
        else if (code[i] === '}' && --depth === 0) break;
      }
      const params = countParams(m[2]);
      fns.push({ name: m[1] || '(anonymous)', lines: lineAt(i) - lineAt(open) + 1, params, nesting: deepest - 1 });
    }
  }
  const lines = src.split('\n');
  return {
    lines: lines.length,
    functions: fns.length,
    longest: fns.reduce((a, f) => (f.lines > a.lines ? f : a), { name: '-', lines: 0 }),
    mostParams: fns.reduce((a, f) => (f.params > a.params ? f : a), { name: '-', params: 0 }),
    deepest: fns.reduce((a, f) => (f.nesting > a.nesting ? f : a), { name: '-', nesting: 0 }),
    over30Lines: fns.filter((f) => f.lines > 30).map((f) => f.name),
    over3Params: fns.filter((f) => f.params > 3).map((f) => f.name),
    longLines: lines.filter((l) => l.length > 120).length,
  };
}

if (process.argv[1]?.endsWith('metrics.mjs')) {
  for (const file of process.argv.slice(2)) {
    const m = measure(readFileSync(file, 'utf8'));
    console.log(`${file}\n  ${m.lines} lines, ${m.functions} functions; longest ${m.longest.name} ${m.longest.lines} lines; most params ${m.mostParams.name} ${m.mostParams.params}; deepest nesting ${m.deepest.name} ${m.deepest.nesting}; >30 lines: ${m.over30Lines.join(', ') || 'none'}; >3 params: ${m.over3Params.join(', ') || 'none'}; lines over 120 chars: ${m.longLines}`);
  }
}
