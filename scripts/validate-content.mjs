// Automated content checks (brief section 9A). Exits 1 on any error. Prints counts.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'content');
const read = (f) => JSON.parse(readFileSync(join(dir, f), 'utf8'));
const files = readdirSync(dir);
const rules = read('rules.json');
const ruleIds = new Set(rules.map((r) => r.id));
const modules = files.filter((f) => /^module_.*\.json$/.test(f)).map(read).sort((a, b) => a.order - b.order);
const qs = files.filter((f) => /^questions.*\.json$/.test(f)).flatMap(read);
const errors = [], warns = [];
const err = (m) => errors.push(m), warn = (m) => warns.push(m);
const TASKS = { People: 8, Process: 10, 'Business Environment': 8 };
const words = (s) => String(s || '').split(/\s+/).filter(Boolean).length;

const ids = new Set();
for (const q of qs) {
  const w = (m) => err(`${q.id}: ${m}`);
  if (ids.has(q.id)) w('duplicate id'); ids.add(q.id);
  if (!['module', 'final', 'review'].includes(q.pool)) w('bad pool');
  if (!['single', 'multi'].includes(q.type)) w('bad type');
  if (!q.stem || !/\?(\s*\(Choose (two|three)\))?$/.test(q.stem.trim())) w('stem must end with a question mark');
  const n = (q.options || []).length, c = (q.options || []).filter((o) => o.correct).length;
  if (q.type === 'single' && (n !== 4 || c !== 1)) w(`single needs 4 options/1 correct (has ${n}/${c})`);
  if (q.type === 'multi' && (n !== 5 || c !== 2)) w(`multi needs 5 options/2 correct (has ${n}/${c})`);
  if (q.type === 'multi' && !/\(Choose two\)$/.test(q.stem.trim())) w('multi stem must end with (Choose two)');
  for (const o of q.options || []) { if (!o.text) w('option without text'); if (!o.why || words(o.why) < 5) w('option without explanation'); if (typeof o.correct !== 'boolean') w('option.correct must be boolean'); }
  if (!q.rules || !q.rules.length) w('no rules'); for (const r of q.rules || []) if (!ruleIds.has(r)) w(`unknown rule ${r}`);
  if (!['predictive', 'agile', 'hybrid', 'none'].includes(q.approach)) w('bad approach');
  if (!(q.domain in TASKS)) w('bad domain'); else if (!(Number.isInteger(q.task) && q.task >= 1 && q.task <= TASKS[q.domain])) w('bad ECO task number');
  if (!q.pmbok8) w('pmbok8 missing (use "CHECK" if unverified)');
  if (![1, 2, 3].includes(q.difficulty)) w('bad difficulty');
  if (!('pair' in q)) w('pair field missing (null if none)');
  if (!q.trap) w('trap missing');
  if (/\*\*/.test(q.stem) || (q.options || []).some((o) => /\*\*/.test(o.text))) w('no bold in stems/options (it hints)');
  // option length must not give the answer away
  if (q.type === 'single') {
    const L = q.options.map((o) => o.text.length); const ci = q.options.findIndex((o) => o.correct);
    const others = L.filter((_, i) => i !== ci); const maxO = Math.max(...others), minO = Math.min(...others);
    if (L[ci] > maxO * 1.35 + 8) warn(`${q.id}: correct option clearly longest (${L[ci]} vs max ${maxO})`);
    if (L[ci] < minO * 0.6 - 8) warn(`${q.id}: correct option clearly shortest`);
  }
  if (words(q.stem) + words(q.case && q.case.text) > 120) warn(`${q.id}: long stem (${words(q.stem) + words(q.case && q.case.text)} words)`);
}
// pairs: each pair id has >= 2 members
const pairs = {}; qs.forEach((q) => { if (q.pair) (pairs[q.pair] = pairs[q.pair] || []).push(q.id); });
for (const p in pairs) if (pairs[p].length < 2) err(`pair ${p} has a single member (${pairs[p]})`);
// modules
const usedInModules = new Set();
for (const m of modules) {
  const w = (x) => err(`${m.id}: ${x}`);
  if (!m.objectives || m.objectives.length < 2 || m.objectives.length > 3) w('needs 2-3 objectives');
  for (const c of m.cards || []) if (c.rule && !ruleIds.has(c.rule)) w(`card references unknown rule ${c.rule}`);
  for (const wk of m.worked || []) { if ((wk.options || []).filter((o) => o.correct).length !== 1) w('worked example needs exactly one correct option'); if ((wk.steps || []).length < 4) w('worked example needs the method steps'); }
  for (const id of [...(m.practice || []), ...(m.interleaved || [])]) { if (!ids.has(id)) w(`unknown question ${id}`); if (usedInModules.has(id)) w(`question ${id} used twice`); usedInModules.add(id); }
  if (m.order >= 1) {
    if (!(m.worked || []).length) w('no worked example');
    const pq = (m.practice || []).map((id) => qs.find((q) => q.id === id)).filter(Boolean);
    if (pq.length < 10 || pq.length > 14) w(`practice count ${pq.length} outside 10-14`);
    if (!pq.some((q) => q.pair)) w('no contrasting pair'); if (!pq.some((q) => q.case)) w('no case study'); if (!pq.some((q) => q.hints)) w('no faded example (hints)');
    if (m.order >= 3 && (m.interleaved || []).length !== 3) w('needs 3 interleaved questions');
    for (const id of m.interleaved || []) { const q = qs.find((x) => x.id === id); if (q && q.rules.every((r) => { const rr = rules.find((x) => x.id === r); const rm = modules.find((x) => x.id === rr.module); return rm && rm.order >= m.order; })) w(`interleaved ${id} does not test an earlier module's rule`); }
  }
}
for (const q of qs) if (q.pool === 'module' && !usedInModules.has(q.id)) err(`${q.id}: module-pool question not placed in a module`);
for (const r of rules) { if (!modules.find((m) => m.id === r.module)) warn(`rule ${r.id}: module ${r.module} not written yet`); }

// ---- report ----
const count = (arr, f) => arr.reduce((o, x) => { const k = f(x); o[k] = (o[k] || 0) + 1; return o; }, {});
const pc = (o) => { const t = Object.values(o).reduce((a, b) => a + b, 0); return Object.entries(o).sort().map(([k, v]) => `${k} ${v} (${Math.round((100 * v) / t)}%)`).join(', '); };
const singles = qs.filter((q) => q.type === 'single');
const pos = count(singles, (q) => 'ABCD'[q.options.findIndex((o) => o.correct)]);
const lines = [];
lines.push(`Questions: ${qs.length} — ${pc(count(qs, (q) => q.pool))}`);
lines.push(`Types: ${pc(count(qs, (q) => q.type))}; case-study questions: ${qs.filter((q) => q.case).length}; contrasting-pair questions: ${qs.filter((q) => q.pair).length} in ${Object.keys(pairs).length} pairs`);
lines.push(`Approach: ${pc(count(qs.filter((q) => q.approach !== 'none'), (q) => q.approach))}${qs.some((q) => q.approach === 'none') ? `; approach-neutral: ${qs.filter((q) => q.approach === 'none').length}` : ''}`);
lines.push(`ECO domain: ${pc(count(qs, (q) => q.domain))}  (target People 33%, Process 41%, Business Environment 26%)`);
lines.push(`Correct-answer position (single-answer): ${pc(pos)}`);
lines.push(`Difficulty: ${pc(count(qs, (q) => 'level ' + q.difficulty))}`);
const perRule = {}; qs.forEach((q) => q.rules.forEach((r) => { perRule[r] = (perRule[r] || 0) + 1; }));
lines.push(`Questions per rule: ${rules.map((r) => `${r.id}:${perRule[r.id] || 0}`).join(' ')}`);
const revPerRule = {}; qs.filter((q) => q.pool === 'review').forEach((q) => q.rules.forEach((r) => { revPerRule[r] = (revPerRule[r] || 0) + 1; }));
// time budget: 200 wpm reading + 25 s deciding per question; feedback reading 60 words
const mins = (m) => {
  let w = words(m.intro) + m.objectives.reduce((s, o) => s + words(o.text), 0);
  for (const c of m.cards || []) { if (c.rule) { const r = rules.find((x) => x.id === c.rule); w += words(r.rule) + r.exceptions.reduce((s, e) => s + words(e), 0) + 10; } w += words(c.body) + (c.list || []).reduce((s, e) => s + words(e), 0); }
  for (const wk of m.worked || []) w += words(wk.stem) + wk.options.reduce((s, o) => s + words(o.text), 0) + wk.steps.reduce((s, o) => s + words(o.text), 0);
  let t = w / 200; const list = [...(m.practice || []), ...(m.interleaved || [])].map((id) => qs.find((q) => q.id === id)).filter(Boolean);
  for (const q of list) t += (words(q.stem) + words(q.case && q.case.text) / 2 + q.options.reduce((s, o) => s + words(o.text), 0) + 70) / 200 + 25 / 60;
  return t;
};
let total = 0; const tl = modules.map((m) => { const t = mins(m); total += t; return `${m.id} ${t.toFixed(0)} min`; });
lines.push(`Estimated study time: ${tl.join(', ')} — course total ${Math.round(total)} min (${(total / 60).toFixed(1)} h), final exam extra`);
if (process.argv.includes('--strict')) {
  const final = qs.filter((q) => q.pool === 'final').length; if (final !== 40) err(`final exam has ${final} questions, needs 40`);
  for (const r of rules) { if ((perRule[r.id] || 0) < 4) err(`rule ${r.id} has only ${perRule[r.id] || 0} questions`); if ((revPerRule[r.id] || 0) < 2) err(`rule ${r.id} has only ${revPerRule[r.id] || 0} review-pool questions (remediation needs 2)`); }
  const t = singles.length; for (const k of 'ABCD') { const p = (pos[k] || 0) / t; if (p < 0.2 || p > 0.3) err(`answer position ${k} is ${(p * 100).toFixed(0)}% (needs 20-30%)`); }
  const d = count(qs, (q) => q.domain); const tgt = { People: 0.33, Process: 0.41, 'Business Environment': 0.26 };
  for (const k in tgt) { const p = (d[k] || 0) / qs.length; if (Math.abs(p - tgt[k]) > 0.05) err(`ECO domain ${k} is ${(p * 100).toFixed(0)}% (target ${tgt[k] * 100}% ±5)`); }
  const a = count(qs.filter((q) => q.approach !== 'none'), (q) => q.approach); const at = Object.values(a).reduce((x, y) => x + y, 0); const pp = (a.predictive || 0) / at; if (pp < 0.34 || pp > 0.46) err(`predictive share ${(pp * 100).toFixed(0)}% (target 40% ±6)`);
  if (total > 180) err(`course time ${Math.round(total)} min exceeds 3 h`);
}
console.log(lines.join('\n'));
if (warns.length) console.log(`\nWarnings (${warns.length}):\n` + warns.join('\n'));
if (errors.length) { console.log(`\nERRORS (${errors.length}):\n` + errors.join('\n')); process.exit(1); }
console.log('\nContent checks passed.');
if (process.argv.includes('--report')) writeFileSync(join(root, 'audit/CONTENT_CHECKS.md'), '# Automated content checks\n\n```\n' + lines.join('\n') + '\n```\n' + (warns.length ? '\nWarnings:\n\n' + warns.map((w) => '- ' + w).join('\n') + '\n' : ''));
