// Assembles the offline web app into www/: app shell + content bundled as one JS file.
import { cpSync, rmSync, mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'app'), out, { recursive: true });

// Bundle every content/*.json into a single script so the app needs no fetch() at runtime.
const contentDir = join(root, 'content');
const bundle = {};
if (existsSync(contentDir)) {
  for (const f of readdirSync(contentDir).filter((f) => f.endsWith('.json')).sort()) {
    bundle[f.replace(/\.json$/, '')] = JSON.parse(readFileSync(join(contentDir, f), 'utf8'));
  }
}
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const build = process.env.GITHUB_RUN_NUMBER || 'dev';
writeFileSync(
  join(out, 'content.js'),
  `window.APP_VERSION=${JSON.stringify(pkg.version + ' (build ' + build + ')')};\nwindow.CONTENT=${JSON.stringify(bundle)};\n`
);
console.log(`Built www/ with ${Object.keys(bundle).length} content files`);
