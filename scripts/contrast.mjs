// WCAG AA contrast check for the colour tokens in app/style.css (text pairs need >= 4.5:1).
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../app/style.css', import.meta.url), 'utf8');
const block = (re) => Object.fromEntries([...css.match(re)[1].matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2]]));
const themes = { light: block(/:root\s*\{([^}]*)\}/), dark: block(/:root\[data-theme="dark"\]\s*\{([^}]*)\}/) };
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = [['text', 'bg'], ['text', 'surface'], ['text', 'surface2'], ['muted', 'bg'], ['muted', 'surface'], ['muted', 'surface2'], ['accent', 'bg'], ['accent', 'surface'], ['accent', 'accent-bg'], ['on-accent', 'accent'],
  ['ok', 'ok-bg'], ['ok', 'surface'], ['bad', 'bad-bg'], ['bad', 'surface'], ['warn', 'bg'], ['warn', 'surface'], ['text', 'ok-bg'], ['text', 'bad-bg'], ['text', 'accent-bg'], ['surface', 'ok'], ['surface', 'bad']];
let fail = 0;
for (const [name, t] of Object.entries(themes)) for (const [f, b] of pairs) { const r = ratio(t[f], t[b]); const ok = r >= 4.5; if (!ok) fail++; console.log(`${name.padEnd(5)} ${f.padEnd(10)} on ${b.padEnd(10)} ${r.toFixed(2)} ${ok ? 'AA' : 'FAIL'}`); }
if (fail) { console.error(fail + ' pairs below 4.5:1'); process.exit(1); }
console.log('All text pairs meet WCAG AA.');
