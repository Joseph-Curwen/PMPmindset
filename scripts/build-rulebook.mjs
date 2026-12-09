// Generates content/RULEBOOK.md from content/rules.json + content/rulebook_preamble.md
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rules = JSON.parse(readFileSync(join(root, 'content/rules.json'), 'utf8'));
let modules = [];
for (const f of readdirSync(join(root, 'content'))) if (/^module_.*\.json$/.test(f)) modules.push(JSON.parse(readFileSync(join(root, 'content', f), 'utf8')));
const mt = Object.fromEntries(modules.map((m) => [m.id, `Module ${m.order}: ${m.title}`]));
let out = readFileSync(join(root, 'content/rulebook_preamble.md'), 'utf8') + '\n';
for (const r of rules) {
  out += `### ${r.id} — ${r.title}\n\n`;
  out += `**Rule.** ${r.rule}\n\n`;
  out += `**Trigger words.** ${r.triggers.join(' · ')}\n\n`;
  out += `**Exceptions (when it does NOT apply).**\n${r.exceptions.map((e) => `- ${e}`).join('\n')}\n\n`;
  out += `**ECO 2026.** ${r.eco}\n\n`;
  out += `**PMBOK 8 concept.** ${r.pmbok8 || 'n/a'}\n\n`;
  out += `**Instructor sources.** ${r.sources}\n\n`;
  out += `**PMI material ${r.pmi.status}.** ${r.pmi.note}\n\n`;
  if (r.conflict) out += `**Conflict resolved.** ${r.conflict}\n\n`;
  out += `**Taught in.** ${mt[r.module] || r.module}\n\n`;
}
writeFileSync(join(root, 'content/RULEBOOK.md'), out);
console.log('RULEBOOK.md written with', rules.length, 'rules');
