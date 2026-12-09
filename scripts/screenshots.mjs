// Renders every screen at 360x800 in light and dark mode: node scripts/screenshots.mjs [outDir] [scale]
// Also acts as a click-through functional test: it fails if any page error occurs.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
const out = process.argv[2] || 'design/screenshots';
const scale = Number(process.argv[3] || 2);
mkdirSync(out, { recursive: true });
const srv = spawn('node', ['scripts/serve.mjs', '8123'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 700));
const browser = await chromium.launch();
const errors = [];
for (const theme of ['light', 'dark']) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, deviceScaleFactor: scale, colorScheme: theme });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(theme + ': ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(theme + ' console: ' + m.text()); });
  let n = 0;
  const shot = async (name, full) => { n++; await page.waitForTimeout(180); await page.screenshot({ path: `${out}/${theme}-${String(n).padStart(2, '0')}-${name}.png`, fullPage: !!full }); };
  const tap = async (sel) => { await page.locator(sel).first().click(); };
  const bar = (text) => `.bar button:has-text("${text}")`;
  await page.goto('http://localhost:8123/');
  await shot('home-first-run');
  await tap('.bar .btn');                       // Start -> module 0 objectives
  await shot('module-objectives');
  await tap(bar('Start')); await shot('module-card');
  while (await page.locator('.chip:has-text("Worked example")').count() === 0) await tap(bar('Next'));
  await shot('worked-example-start');
  await tap('.bar .btn'); await tap('.bar .btn'); await shot('worked-example-steps');
  while (await page.locator(bar('Continue')).count() === 0) await tap('.bar .btn');
  await shot('worked-example-done', true);
  await tap(bar('Continue'));                   // first question
  await shot('question-with-hints');
  await page.locator('[data-opt="0"]').click(); await shot('question-selected');
  await page.reload(); await shot('question-resumed-after-reload');   // nothing lost when closed mid-question
  await tap('[data-conf="sure"]'); await shot('feedback-wrong'); await shot('feedback-wrong-full', true);
  await tap(bar('Next')); await shot('reteach-card');
  await tap(bar('Got it'));
  await page.locator('[data-opt="3"]').click(); await tap('[data-conf="guess"]'); await shot('feedback-correct-guess');
  await tap(bar('Next'));
  // answer the rest of module 0 correctly using the content key
  for (let guard = 0; guard < 12; guard++) {
    if (await page.locator('[data-opt]').count() === 0) break;
    const idx = await page.evaluate(() => { const S = window.__app.S; const r = S.runs.m0; const q = window.__app.QS[r.seq[r.i].id]; return q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0); });
    for (const i of idx) await page.locator(`[data-opt="${i}"]`).click();
    await tap('[data-conf="sure"]'); await tap(bar('Next'));
  }
  await shot('module-objective-check');
  await tap(bar('Finish module')); await shot('home-in-progress', true);
  // module 1: case-study and choose-two questions
  await page.evaluate(() => { const S = window.__app.S; const m = window.__app.MODULES[1]; location.hash = 'module/' + m.id; });
  await page.waitForTimeout(150);
  await page.evaluate(() => { const S = window.__app.S; const r = S.runs.m1; r.i = r.seq.findIndex((s) => s.k === 'q' && window.__app.QS[s.id].case); localStorage.setItem('pmpmindset.v1', JSON.stringify(S)); window.__app.render(); });
  await shot('question-case-study');
  await page.evaluate(() => { const S = window.__app.S; const r = S.runs.m1; r.i = r.seq.findIndex((s) => s.k === 'q' && window.__app.QS[s.id].type === 'multi'); window.__app.render(); });
  await page.locator('[data-opt="0"]').click(); await shot('question-choose-two');
  await page.locator('[data-opt="3"]').click(); await tap('[data-conf="unsure"]'); await shot('feedback-choose-two', true);
  await page.evaluate(() => { const S = window.__app.S; const r = S.runs.m1; r.i = 1; window.__app.render(); });
  await shot('rule-card');
  await page.goto('http://localhost:8123/#review'); await shot('daily-review-question');
  for (let guard = 0; guard < 12; guard++) {
    if (await page.locator('[data-opt]').count() === 0) break;
    const need = await page.evaluate(() => (document.querySelector('.bar .hint') || { textContent: '' }).textContent.includes('Select 2') ? 2 : 1);
    for (let i = 0; i < need; i++) await page.locator(`[data-opt="${i}"]`).click();
    await tap('[data-conf="sure"]'); await tap(bar('Next'));
  }
  await shot('daily-review-summary');
  await page.goto('http://localhost:8123/#final'); await shot('final-intro');
  if (await page.locator(bar('Start exam')).isEnabled()) {
    await tap(bar('Start exam')); await shot('final-question');
    const total = await page.evaluate(() => window.__app.S.final.order.length);
    for (let k = 0; k < total - 2; k++) {
      const need = await page.evaluate(() => (document.querySelector('.bar .hint') || { textContent: '' }).textContent.includes('Select 2') ? 2 : 1);
      for (let i = 0; i < need; i++) await page.locator(`[data-opt="${(k + i) % 4}"]`).click();
      if (k === 1) await tap('[data-act="flag"]');
      await tap(`[data-conf="${['sure', 'unsure', 'guess'][k % 3]}"]`);
    }
    await page.goto("http://localhost:8123/#final/overview"); await page.waitForTimeout(150); await shot("final-overview");
    await tap(bar('Finish exam')); await shot('final-overview-confirm'); await page.waitForTimeout(700); await tap('[data-act="finish"]');
    await shot('final-results'); await shot('final-results-full', true);
    await tap('.gq'); await shot('final-question-review');
  }
  await page.goto('http://localhost:8123/#rulebook'); await shot('rulebook');
  await page.locator('details.rule summary').nth(6).click(); await page.locator('details.rule').nth(6).scrollIntoViewIfNeeded(); await shot('rulebook-rule-open');
  await page.goto('http://localhost:8123/#progress'); await shot('progress'); await shot('progress-full', true);
  await page.goto('http://localhost:8123/#settings'); await shot('settings');
  await tap('[data-act="reset"]'); await shot('settings-reset-confirm');
  await ctx.close();
}
await browser.close(); srv.kill();
if (errors.length) { console.error('PAGE ERRORS:\n' + errors.join('\n')); process.exit(1); }
console.log('Screenshots written to', out, '— no page errors');
