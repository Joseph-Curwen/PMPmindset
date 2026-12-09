// End-to-end click-through at 360x800: every module, remediation, resume after reload,
// daily review, final exam, rulebook, progress, settings/reset. Exits 1 on any failure.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright');
const srv = spawn('node', ['scripts/serve.mjs', '8124'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 700));
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 360, height: 800 } });
const page = await ctx.newPage();
const errors = []; const log = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
const assert = (c, m) => { if (!c) { errors.push('ASSERT ' + m); } };
const S = () => page.evaluate(() => JSON.parse(JSON.stringify(window.__app.S)));
const U = 'http://localhost:8124/';
await page.goto(U);
const mods = await page.evaluate(() => window.__app.MODULES.map((m) => m.id));
let answered = 0, reteach = 0, remedial = 0, reloads = 0, step = 0;
for (const mid of mods) {
  await page.goto(U + '#module/' + mid); await page.waitForTimeout(60);
  for (let guard = 0; guard < 400; guard++) {
    const st = await page.evaluate((mid) => { const r = window.__app.S.runs[mid]; if (!r || r.i >= r.seq.length) return null; const it = r.seq[r.i]; return { k: it.k, id: it.id, conf: it.conf, rem: it.rem, i: r.i, n: r.seq.length }; }, mid);
    if (!st) break; step++;
    // horizontal overflow check on every screen
    const over = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1); assert(!over, `horizontal overflow at ${mid} step ${st.i} (${st.k} ${st.id || ''})`);
    if (st.k === 'q' && !st.conf) {
      const info = await page.evaluate((id) => { const q = window.__app.QS[id]; return { c: q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0), n: q.options.length }; }, st.id);
      // every 4th question answered wrong to exercise remediation
      const wrong = answered % 4 === 3; let sel = info.c;
      if (wrong) { const w = [...Array(info.n).keys()].filter((i) => !info.c.includes(i)); sel = info.c.length === 1 ? [w[0]] : [info.c[0], w[0]]; }
      for (const i of sel) await page.locator(`[data-opt="${i}"]`).click();
      if (answered % 5 === 2) { // close and reopen mid-question: selection must survive
        await page.reload(); await page.waitForTimeout(60); reloads++;
        const kept = await page.locator('.opt.sel').count(); assert(kept === sel.length, `selection lost after reload at ${st.id}`);
      }
      if (st.rem) remedial++;
      await page.locator(`[data-conf="${['sure', 'unsure', 'guess'][answered % 3]}"]`).click(); answered++;
      const verdict = await page.locator('.verdict').count(); assert(verdict === 1, `no verdict after ${st.id}`);
      const ok = await page.locator('.verdict.ok').count(); assert((ok === 1) === !wrong, `verdict mismatch at ${st.id}`);
      assert(await page.locator('.opt .why').count() === info.n, `missing explanations at ${st.id}`);
    } else {
      if (st.k === 'reteach') reteach++;
      await page.locator('.bar .btn:not(.sec)').last().click();
    }
    await page.waitForTimeout(15);
  }
  const done = await page.evaluate((mid) => window.__app.S.runs[mid] && window.__app.S.runs[mid].done, mid);
  assert(done === 1, `module ${mid} not marked done`);
  log.push(`${mid} done`);
}
await page.goto(U); await page.waitForTimeout(80);
assert((await page.locator('.hero').innerText()).includes('100%'), 'course not 100% after all modules');
// daily review
await page.goto(U + '#review'); await page.waitForTimeout(80);
let rv = 0;
for (let guard = 0; guard < 15; guard++) {
  if (await page.locator('[data-opt]').count() === 0) break;
  const need = await page.evaluate(() => { const R = window.__app.S.review; const q = window.__app.QS[R.ids[R.i]]; return q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0); });
  for (const i of need) await page.locator(`[data-opt="${i}"]`).click();
  await page.locator('[data-conf="sure"]').click(); await page.locator('.bar .btn').click(); rv++;
}
assert(rv === 10, `daily review had ${rv} questions, expected 10`);
assert(await page.locator('text=Daily review done').count() === 1, 'no review summary');
// final exam with reload in the middle
await page.goto(U + '#final'); await page.locator('.bar button:has-text("Start exam")').click();
const total = await page.evaluate(() => window.__app.S.final.order.length); assert(total === 40, `final has ${total} questions`);
for (let k = 0; k < total; k++) {
  const c = await page.evaluate(() => { const F = window.__app.S.final; const q = window.__app.QS[F.order[F.i]]; return q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0); });
  const sel = k % 5 === 0 ? (c.length === 1 ? [(c[0] + 1) % 4] : [c[0], [0, 1, 2, 3, 4].find((i) => !c.includes(i))]) : c;
  for (const i of sel) await page.locator(`[data-opt="${i}"]`).click();
  if (k === 17) { await page.reload(); await page.waitForTimeout(60); const pos = await page.evaluate(() => window.__app.S.final.i); assert(pos === 17, 'final exam position lost on reload'); assert(await page.locator('.verdict').count() === 0, 'feedback shown during exam'); }
  await page.locator(`[data-conf="${k % 5 === 0 ? 'sure' : 'unsure'}"]`).click(); await page.waitForTimeout(10);
}
await page.waitForTimeout(80);
await page.locator('.bar button:has-text("Finish exam")').click(); await page.waitForTimeout(80);
const fin = (await S()).finalDone; assert(fin && fin.ok === 32, `final score ${fin && fin.ok}, expected 32`);
assert(await page.locator('text=Accuracy by rule').count() === 1, 'no per-rule review');
await page.locator('.gq').first().click(); await page.waitForTimeout(120); assert(await page.locator('.verdict').count() === 1, 'final question review missing');
// rulebook: all rules, links to modules
await page.goto(U + '#rulebook'); const nr = await page.locator('details.rule').count(); const rules = await page.evaluate(() => window.__app.RULES.length); assert(nr === rules && nr === 25, `rulebook shows ${nr} rules`);
await page.locator('details.rule summary').first().click(); await page.locator('details.rule .btn').first().click(); assert(page.url().includes('#module/'), 'rule does not link to module');
await page.goto(U + '#progress'); assert(await page.locator('.stat').count() >= 4, 'progress stats missing');
// persistence across a fresh page (app closed and reopened)
const before = Object.keys((await S()).hist).length; const p2 = await ctx.newPage(); await p2.goto(U); const after = await p2.evaluate(() => Object.keys(window.__app.S.hist).length); assert(before === after && after > 100, 'progress not persisted'); await p2.close();
// settings: theme + reset
await page.goto(U + '#settings'); await page.locator('[data-t="dark"]').click(); assert(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'dark theme not applied');
await page.locator('[data-act="reset"]').click(); await page.locator('[data-act="cancelreset"]').click(); assert(Object.keys((await S()).hist).length > 0, 'cancel reset wiped data'); await page.locator('[data-act="reset"]').click(); await page.waitForTimeout(700); await page.locator('[data-act="reset"]').click(); assert(Object.keys((await S()).hist).length === 0, 'reset failed');
await browser.close(); srv.kill();
console.log(`modules: ${mods.length}; screens stepped: ${step}; questions answered in modules: ${answered}; re-teach cards: ${reteach}; remedial questions served: ${remedial}; mid-question reloads: ${reloads}; review: ${rv}; final: ${total}`);
if (errors.length) { console.error('FAILURES:\n' + [...new Set(errors)].join('\n')); process.exit(1); }
console.log('Functional test passed.');
