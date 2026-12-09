/* PMP Mindset Trainer — single-file app logic. No network, no dependencies. */
(function () {
  'use strict';
  const C = window.CONTENT || {};
  const RULES = C.rules || [];
  const MODULES = Object.keys(C).filter((k) => k.startsWith('module_')).map((k) => C[k]).sort((a, b) => a.order - b.order);
  const QS = {};
  Object.keys(C).filter((k) => k.startsWith('questions')).forEach((k) => C[k].forEach((q) => { QS[q.id] = q; }));
  const RULE = {}; RULES.forEach((r) => { RULE[r.id] = r; });
  const MOD = {}; MODULES.forEach((m) => { MOD[m.id] = m; });
  const allQ = Object.values(QS);
  const FINAL_IDS = allQ.filter((q) => q.pool === 'final').map((q) => q.id);
  const LETTERS = 'ABCDEF';
  const KEY = 'pmpmindset.v1';
  const DAY = 86400000;
  const INTERVAL = [0, 1, 3, 7, 14, 30]; // Leitner box -> days until next review

  // ---------- state ----------
  let S = load();
  function fresh() { return { v: 1, theme: 'system', runs: {}, hist: {}, box: {}, final: null, finalDone: null, review: null, last: null, reviewLog: [] }; }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return Object.assign(fresh(), s); } catch (e) { /* ignore */ }
    return fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }
  const now = () => (window.__NOW || Date.now());
  const today = () => Math.floor((now() - new Date().getTimezoneOffset() * 60000) / DAY);

  // ---------- helpers ----------
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
  const $ = (sel) => document.querySelector(sel);
  const app = () => document.getElementById('app');
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const correctIdx = (q) => q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
  const isRight = (q, sel) => { const c = correctIdx(q); return sel.length === c.length && c.every((i) => sel.includes(i)); };
  const need = (q) => correctIdx(q).length;
  const ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    chev: '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  };
  function applyTheme() {
    const sys = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.dataset.theme = S.theme === 'system' ? sys : S.theme;
  }
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

  // ---------- history / Leitner ----------
  function record(qid, ok, conf) {
    (S.hist[qid] = S.hist[qid] || []).push({ t: now(), ok: ok ? 1 : 0, c: conf });
    const b = S.box[qid] || { b: 1, due: today() };
    if (!ok) b.b = 1;
    else if (conf === 'sure') b.b = Math.min(5, b.b + 1);
    else if (conf === 'guess') b.b = 1; // right by luck: back to the start
    b.due = today() + INTERVAL[b.b];
    S.box[qid] = b;
  }
  function allAnswers() { const out = []; for (const id in S.hist) { if (QS[id]) S.hist[id].forEach((h) => out.push({ q: QS[id], h })); } return out; }
  function stats() {
    const a = allAnswers();
    const sure = a.filter((x) => x.h.c === 'sure');
    const byRule = {};
    a.forEach((x) => (x.q.rules || []).forEach((r) => { const o = (byRule[r] = byRule[r] || { n: 0, ok: 0, over: 0 }); o.n++; o.ok += x.h.ok; if (!x.h.ok && x.h.c === 'sure') o.over++; }));
    return { n: a.length, ok: a.filter((x) => x.h.ok).length, sure: sure.length, over: sure.filter((x) => !x.h.ok).length, lucky: a.filter((x) => x.h.ok && x.h.c === 'guess').length, byRule };
  }
  function dueCount() { const t = today(); return Object.keys(S.box).filter((id) => QS[id] && S.box[id].due <= t).length; }

  // ---------- module runs ----------
  function buildSeq(m) {
    const seq = [{ k: 'obj' }];
    (m.cards || []).forEach((c, i) => seq.push({ k: 'card', i }));
    (m.worked || []).forEach((w, i) => seq.push({ k: 'worked', i, s: 0 }));
    (m.practice || []).forEach((id) => seq.push({ k: 'q', id }));
    (m.interleaved || []).forEach((id) => seq.push({ k: 'q', id, mix: 1 }));
    seq.push({ k: 'check' });
    return seq;
  }
  function run(mid) { if (!S.runs[mid]) S.runs[mid] = { seq: buildSeq(MOD[mid]), i: 0, done: 0 }; return S.runs[mid]; }
  function modProgress(mid) { const r = S.runs[mid]; if (!r) return 0; if (r.done) return 100; return pct(r.i, r.seq.length); }
  function courseProgress() { if (!MODULES.length) return 0; return Math.round(MODULES.reduce((s, m) => s + modProgress(m.id), 0) / MODULES.length); }
  function nextModule() { return MODULES.find((m) => !(S.runs[m.id] && S.runs[m.id].done)); }
  const W = { obj: 0.5, card: 0.6, worked: 1.5, q: 1.1, reteach: 0.4, check: 0.5 };
  function minsLeft(r) { let t = 0; for (let j = r.i; j < r.seq.length; j++) t += W[r.seq[j].k] || 0.5; return Math.max(1, Math.round(t)); }
  // a fresh, unseen question on the same rule for remediation
  function remedialFor(rule, r, notId) {
    const used = new Set(r.seq.filter((s) => s.k === 'q').map((s) => s.id)); used.add(notId);
    const cand = allQ.filter((q) => q.pool === 'review' && (q.rules || []).includes(rule) && !used.has(q.id) && !q.case);
    cand.sort((a, b) => (S.hist[a.id] ? S.hist[a.id].length : 0) - (S.hist[b.id] ? S.hist[b.id].length : 0));
    return cand[0];
  }

  // ---------- rendering primitives ----------
  function shell({ title, sub, back, progress, body, bar, right }) {
    const noBar = !bar;
    app().innerHTML =
      `<div class="top"><div class="top-row">${back ? `<button class="icon-btn" data-go="${back}" aria-label="Back">${ICON.back}</button>` : '<span style="width:12px"></span>'}
        <div class="top-title"><b>${esc(title)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</div>${right || ''}</div>
        ${progress == null ? '' : `<div class="pbar" role="progressbar" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"><i style="width:${progress}%"></i></div>`}</div>
       <main class="content${noBar ? ' no-bar' : ''}">${body}</main>
       ${bar ? `<div class="bar"><div class="bar-in">${bar}</div></div>` : ''}`;
    fitBar();
    window.scrollTo(0, 0);
  }
  // keep the last content clear of the fixed bottom bar, whatever its height
  function fitBar() { const b = $('.bar'), c = $('.content'); if (b && c) c.style.paddingBottom = (b.offsetHeight + 24) + 'px'; }
  function chipsFor(q, extra) {
    const out = [];
    if (extra) out.push(`<span class="chip accent">${esc(extra)}</span>`);
    if (q.case) out.push('<span class="chip accent">Case study</span>');
    if (need(q) > 1) out.push(`<span class="chip accent">Choose ${need(q) === 2 ? 'two' : need(q)}</span>`);
    return out.length ? `<div class="chips">${out.join('')}</div>` : '';
  }
  function questionBody(q, sel, opts) {
    opts = opts || {};
    let h = '<div class="stack">';
    h += chipsFor(q, opts.chip);
    if (q.case) h += `<div class="card flat case small"><div class="label">Scenario</div><div>${md(q.case.text)}</div></div>`;
    if (opts.hints && q.hints && q.hints.length) h += `<div class="card flat small hintbox"><div class="label">First two steps done for you</div>${q.hints.map((s) => `<p><strong>${esc(s.label)}:</strong> ${md(s.text)}</p>`).join('')}</div>`;
    h += `<p class="stem">${md(q.stem)}</p><div class="opts">`;
    q.options.forEach((o, i) => {
      h += `<button class="opt${sel.includes(i) ? ' sel' : ''}" data-opt="${i}" aria-pressed="${sel.includes(i)}"><span class="badge">${LETTERS[i]}</span><span class="otext">${md(o.text)}</span></button>`;
    });
    return h + '</div></div>';
  }
  function confBar(q, sel) {
    const ready = sel.length === need(q);
    const hint = ready ? 'How sure are you? Tap to submit.' : need(q) > 1 ? `Select ${need(q)} answers (${sel.length} of ${need(q)})` : 'Select an answer, then say how sure you are.';
    return `<div class="hint">${hint}</div><div class="row conf">${['sure', 'unsure', 'guess'].map((c) => `<button class="btn sec" data-conf="${c}" ${ready ? '' : 'disabled'}>${c[0].toUpperCase() + c.slice(1)}</button>`).join('')}</div>`;
  }
  function feedbackBody(q, sel, conf, opts) {
    opts = opts || {};
    const ok = isRight(q, sel);
    const c = correctIdx(q);
    let note = '';
    if (ok && conf === 'guess') note = 'Right, but a guess — this one comes back in review.';
    else if (ok && conf === 'unsure') note = 'Right. You were unsure, so read why the others fail.';
    else if (!ok && conf === 'sure') note = 'You were sure — this is the overconfidence to watch.';
    else if (!ok) note = 'Read the rule below; a similar question will return.';
    if (!ok && opts.added) note += ' One short card and one extra question were added.';
    let h = '<div class="stack">';
    h += `<div class="verdict ${ok ? 'ok' : 'bad'}" role="status"><span class="vi">${ok ? '✓' : '✕'}</span><span>${ok ? 'Correct' : 'Not the best answer'}<small>${esc(note)}</small></span></div>`;
    h += `<div><div class="label">Correct answer</div>${c.map((i) => `<p><strong>${LETTERS[i]}.</strong> ${md(q.options[i].text)}</p>`).join('')}</div>`;
    const rules = (q.rules || []).map((id) => RULE[id]).filter(Boolean);
    if (rules.length) {
      h += `<div class="card rules"><div class="label">${rules.length > 1 ? 'Rules tested' : 'Rule tested'}</div>`;
      rules.forEach((r, k) => { h += `<p class="rl"><strong>${esc(r.id)} · ${esc(r.title)}.</strong> ${md(k === 0 ? r.rule : firstSentence(r.rule))}</p>`; });
      if (q.exception) h += `<p class="rl"><span class="label">Exception in play</span><br>${md(q.exception)}</p>`;
      h += '</div>';
    }
    if (q.trap) h += `<div class="card flat"><div class="label">Why the wrong answer tempts</div><p>${md(q.trap)}</p></div>`;
    h += '<div><div class="label" style="margin-bottom:8px">Why each option — tap to open</div><div class="opts">';
    q.options.forEach((o, i) => {
      const right = o.correct, chosen = sel.includes(i);
      const cls = right ? ' right' : chosen ? ' wrong' : '';
      const tag = right ? (chosen ? '✓ Correct — your answer' : '✓ Correct answer') : chosen ? '✕ Your answer' : '';
      const open = (chosen && !right) ? ' open' : '';
      h += `<button class="opt${cls}${open}" data-toggle="1" aria-expanded="${!!open}"><span class="badge">${LETTERS[i]}</span><span class="otext">${tag ? `<span class="tag">${tag}</span>` : ''}${md(o.text)}<span class="why">${md(o.why)}</span></span>${ICON.chev}</button>`;
    });
    h += '</div></div>';
    if (opts.showStem) h += `<details class="recap"><summary>Show the question again ${ICON.chev}</summary>${q.case ? `<div class="card flat case small"><div class="label">Scenario</div><div>${md(q.case.text)}</div></div>` : ''}<p class="stem">${md(q.stem)}</p></details>`;
    return h + '</div>';
  }
  function firstSentence(t) { const m = /^.*?[.!?](?=\s+[A-Z*]|$)/.exec(t); return m ? m[0] : t; }
  function ruleCardBody(r, short) {
    let h = `<div class="card"><div class="kicker">Rule ${esc(r.id)}</div><h2>${esc(r.title)}</h2><p>${md(r.rule)}</p>`;
    if (!short && r.triggers && r.triggers.length) h += `<div><div class="label">Trigger words</div><div class="chips" style="margin-top:6px">${r.triggers.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div></div>`;
    if (r.exceptions && r.exceptions.length) h += `<div><div class="label">${short ? 'Remember the exception' : 'When it does NOT apply'}</div><ul class="plain">${r.exceptions.map((e) => `<li>${md(e)}</li>`).join('')}</ul></div>`;
    return h + '</div>';
  }

  // ---------- screens ----------
  const screens = {};
  let handler = null; // per-screen click handler

  screens.home = function () {
    const nm = nextModule();
    const cp = courseProgress();
    const started = Object.keys(S.runs).length > 0;
    const due = dueCount();
    const st = stats();
    let contLabel = 'Start', contSub = MODULES[0] ? MODULES[0].title : '';
    let target = nm ? 'module/' + nm.id : 'review';
    if (S.final && !S.final.done) { contLabel = 'Continue final exam'; contSub = `Question ${S.final.i + 1} of ${S.final.order.length}`; target = 'final'; }
    else if (S.review && !S.review.done && S.review.day === today()) { contLabel = 'Continue daily review'; contSub = `Question ${Math.min(S.review.i + 1, S.review.ids.length)} of ${S.review.ids.length}`; target = 'review'; }
    else if (nm) { const r = S.runs[nm.id]; contLabel = started ? 'Continue' : 'Start'; contSub = `Module ${nm.order} · ${nm.short || nm.title}${r ? ` · ~${minsLeft(r)} min left` : ` · ${nm.minutes} min`}`; }
    else { contLabel = 'Daily review'; contSub = due ? `${due} questions due` : 'Course complete — keep the rules fresh'; }
    let h = '<div class="stack-lg">';
    h += `<div class="hero"><h1>PMP Mindset</h1><p class="muted small" style="margin-top:4px">Course ${cp}% complete${st.n ? ` · ${pct(st.ok, st.n)}% correct so far` : ''}</p><div class="mini" style="height:6px;border-radius:3px"><i style="width:${cp}%"></i></div></div>`;
    const studied = Object.keys(S.hist).length > 0;
    h += `<button class="mod" data-go="review" ${studied ? '' : 'disabled'}><span class="num">↻</span><span class="mt"><b>Daily review</b><span>${!studied ? 'Opens after your first module' : due ? due + ' due today · 10 questions, about 10 min' : 'Nothing due today · practise 10 anyway'}</span></span></button>`;
    h += '<div><h3 style="margin-bottom:10px">Modules</h3>';
    MODULES.forEach((m) => {
      const p = modProgress(m.id), r = S.runs[m.id];
      const isNext = nm && nm.id === m.id;
      h += `<button class="mod${r && r.done ? ' done' : ''}${isNext ? ' next' : ''}" data-go="module/${m.id}"><span class="num">${r && r.done ? '✓' : m.order}</span><span class="mt"><b>${esc(m.short || m.title)}</b><span>${r && r.done ? 'Done · tap to repeat' : p ? `In progress · ~${minsLeft(r)} min left` : (isNext ? 'Next · ' : '') + m.minutes + ' min'}</span>${p && !(r && r.done) ? `<div class="mini"><i style="width:${p}%"></i></div>` : ''}</span></button>`;
    });
    h += '</div>';
    h += `<div class="tiles">
      <button class="tile" data-go="final"><b>Final exam</b><span>${S.finalDone ? 'Last ' + S.finalDone.score + '%' : '40 questions'}</span></button>
      <button class="tile" data-go="rulebook"><b>Rulebook</b><span>${RULES.length} rules</span></button>
      <button class="tile" data-go="progress"><b>Progress</b><span>${st.n ? st.n + ' answers' : 'Your results'}</span></button></div>`;
    h += '<p class="small muted center">Works offline · nothing leaves this phone</p></div>';
    shell({ title: 'Home', right: `<button class="icon-btn" data-go="settings" aria-label="Settings">${ICON.gear}</button>`, body: h,
      bar: `<button class="btn" data-go="${target}" style="width:100%;display:block"><span style="display:block">${esc(contLabel)}</span><span style="display:block;font-size:.8125rem;font-weight:400;opacity:.9">${esc(contSub)}</span></button>` });
    $('.top-row').style.visibility = 'visible';
  };

  screens.module = function (mid) {
    const m = MOD[mid]; if (!m) return go('home');
    let r = run(mid);
    if (r.done && r.i >= r.seq.length) { // repeat a finished module from the start
      shell({ title: m.short || m.title, back: 'home', body: `<div class="stack"><h1>${esc(m.short || m.title)}</h1><p>You have finished this module. Repeating it resets the module's steps; your answer history and review schedule are kept.</p></div>`,
        bar: '<div class="row"><button class="btn sec" data-go="home">Home</button><button class="btn" data-act="restart">Repeat module</button></div>' });
      handler = (a) => { if (a.act === 'restart') { delete S.runs[mid]; save(); render(); } };
      return;
    }
    S.last = 'module/' + mid; save();
    const it = r.seq[r.i];
    const qAll = r.seq.filter((x) => x.k === 'q'); const qPos = it.k === 'q' ? qAll.indexOf(it) + 1 : 0;
    const sub = it.k === 'check' ? `Module ${m.order} · last step` : `Module ${m.order}${qPos ? ` · Question ${qPos} of ${qAll.length}` : ''} · ~${minsLeft(r)} min left`;
    r.pm = Math.max(r.pm || 0, pct(r.i, r.seq.length));
    const progress = r.pm;
    const advance = () => { r.i++; if (r.i >= r.seq.length) { r.done = 1; save(); return go('home'); } save(); render(); };
    const base = { title: m.short || m.title, sub, back: 'home', progress };

    if (it.k === 'obj') {
      shell(Object.assign(base, { body: `<div class="stack"><div class="kicker">Module ${m.order} · ${m.minutes} min</div><h1>${esc(m.short || m.title)}</h1><p><strong>${esc(m.title)}.</strong>${m.intro ? ' ' + md(m.intro) : ''}</p><div class="card"><div class="label">By the end you will be able to</div><ul class="plain">${m.objectives.map((o) => `<li>${md(o.text)}</li>`).join('')}</ul></div></div>`, bar: '<button class="btn" data-act="next" style="width:100%">Start</button>' }));
      handler = (a) => { if (a.act === 'next') advance(); };
    } else if (it.k === 'card') {
      const c = m.cards[it.i];
      const n = m.cards.length;
      let body;
      if (c.rule && RULE[c.rule]) body = ruleCardBody(RULE[c.rule]) + (c.body ? `<div class="card flat"><p>${md(c.body)}</p></div>` : '');
      else body = `<div class="card"><div class="kicker">${esc(c.kicker || 'Key idea')}</div><h2>${esc(c.title)}</h2><p>${md(c.body)}</p>${c.list ? `<ul class="plain">${c.list.map((x) => `<li>${md(x)}</li>`).join('')}</ul>` : ''}</div>`;
      shell(Object.assign(base, { body: `<div class="stack"><div class="small muted">Card ${it.i + 1} of ${n}</div>${body}</div>`, bar: `<div class="row">${r.i > 0 ? '<button class="btn sec narrow" data-act="prev">Back</button>' : ''}<button class="btn" data-act="next">Next</button></div>` }));
      handler = (a) => { if (a.act === 'next') advance(); if (a.act === 'prev') { r.i--; save(); render(); } };
    } else if (it.k === 'worked') {
      const w = m.worked[it.i];
      const shown = w.steps.slice(0, it.s);
      const elim = new Set(); shown.forEach((s) => (s.eliminate || []).forEach((i) => elim.add(i)));
      const done = it.s >= w.steps.length;
      let h = `<div class="stack"><div class="chips"><span class="chip accent">Worked example</span></div><p class="stem">${md(w.stem)}</p><div class="opts">`;
      w.options.forEach((o, i) => { const right = done && o.correct; h += `<div class="opt${elim.has(i) ? ' elim' : ''}${right ? ' right' : ''}"><span class="badge">${LETTERS[i]}</span><span class="otext">${right ? '<span class="tag">✓ Best answer</span>' : ''}${md(o.text)}</span></div>`; });
      h += '</div>';
      if (shown.length) h += `<div class="card" id="steps">${shown.map((s, i) => `<div class="step"><b class="sl">Step ${i + 1} · ${esc(s.label)}</b>${md(s.text)}</div>`).join('')}</div>`;
      h += '</div>';
      shell(Object.assign(base, { body: h, bar: `<div class="hint">${done ? 'That is the full method.' : `${it.s} of ${w.steps.length} steps shown. Think first, then reveal.`}</div><button class="btn" data-act="next" style="width:100%">${done ? 'Continue' : 'Show step ' + (it.s + 1)}</button>` }));
      if (it.s > 0) { const el = document.querySelector('#steps .step:last-child'); if (el) el.scrollIntoView({ block: 'center' }); }
      handler = (a) => { if (a.act === 'next') { if (done) advance(); else { it.s++; save(); render(); } } };
    } else if (it.k === 'q') {
      const q = QS[it.id]; if (!q) return advance();
      it.sel = it.sel || [];
      if (!it.conf) {
        shell(Object.assign(base, { body: questionBody(q, it.sel, { hints: true, chip: it.mix ? 'Mixed review' : it.rem ? 'Second chance' : '' }), bar: confBar(q, it.sel) }));
        handler = (a) => {
          if (a.opt != null) { toggleSel(q, it.sel, +a.opt); save(); render(true); }
          if (a.conf && it.sel.length === need(q)) {
            it.conf = a.conf; const ok = isRight(q, it.sel); it.ok = ok ? 1 : 0; record(q.id, ok, a.conf);
            if (!ok && !it.rem) { // adaptive remediation: re-teach now, fresh question later
              const rule = (q.rules || [])[0];
              if (rule && RULE[rule]) {
                r.seq.splice(r.i + 1, 0, { k: 'reteach', rule });
                const rq = remedialFor(rule, r, q.id);
                it.added = 1;
                if (rq) { const end = r.seq.length - 1; const at = Math.min(end, r.i + 5); r.seq.splice(at, 0, { k: 'q', id: rq.id, rem: 1 }); }
              }
            }
            save(); render();
          }
        };
      } else {
        shell(Object.assign(base, { body: feedbackBody(q, it.sel, it.conf, { showStem: true, added: it.added }), bar: '<button class="btn" data-act="next" style="width:100%">Next</button>' }));
        handler = (a) => { if (a.act === 'next') advance(); };
      }
    } else if (it.k === 'reteach') {
      shell(Object.assign(base, { body: `<div class="stack"><div class="chips"><span class="chip accent">Quick re-teach</span></div>${ruleCardBody(RULE[it.rule], true)}<p class="small muted">A different question on this rule comes back in a few minutes.</p></div>`, bar: '<button class="btn" data-act="next" style="width:100%">Got it</button>' }));
      handler = (a) => { if (a.act === 'next') advance(); };
    } else if (it.k === 'check') {
      const answered = r.seq.filter((s) => s.k === 'q' && s.conf);
      const okN = answered.filter((s) => s.ok).length;
      let h = `<div class="stack"><div class="kicker">Module ${m.order} · objective check</div><h1>${okN} of ${answered.length} questions correct</h1><div class="card">`;
      m.objectives.forEach((o) => {
        const rel = answered.filter((s) => (QS[s.id].rules || []).some((x) => (o.rules || []).includes(x)));
        const k = rel.filter((s) => s.ok).length;
        const good = rel.length ? k / rel.length >= 0.7 : true;
        h += `<div class="rrow"><div class="rh"><span>${md(o.text)}</span><span>${rel.length ? `${k}/${rel.length}` : '✓'}</span></div><div class="small ${good ? 'muted' : 'note-warn'}">${rel.length ? (good ? '✓ Objective met' : '↻ Needs more practice — it will come back in Daily review') : '✓ Read in the cards'}</div></div>`;
      });
      h += '</div>';
      const over = answered.filter((s) => !s.ok && s.conf === 'sure').length;
      if (over) h += `<p class="small note-warn">You were "Sure" on ${over} wrong answer${over > 1 ? 's' : ''}. Those rules are where your real-world habits disagree with PMI.</p>`;
      h += '</div>';
      shell(Object.assign(base, { progress: 100, body: h, bar: '<button class="btn" data-act="next" style="width:100%">Finish module</button>' }));
      handler = (a) => { if (a.act === 'next') { r.i = r.seq.length; r.done = 1; S.last = null; save(); go('home'); } };
    }
  };
  function toggleSel(q, sel, i) {
    const n = need(q);
    const at = sel.indexOf(i);
    if (n === 1) { sel.length = 0; sel.push(i); }
    else if (at >= 0) sel.splice(at, 1);
    else if (sel.length < n) sel.push(i);
  }

  // ---------- daily review ----------
  function buildReview() {
    const t = today();
    const lastOk = (id) => { const h = S.hist[id]; return h[h.length - 1]; };
    const due = Object.keys(S.box).filter((id) => QS[id] && S.box[id].due <= t);
    const score = (id) => { const l = lastOk(id); return (l.ok ? 0 : 100) + (l.c === 'guess' ? 50 : l.c === 'unsure' ? 10 : 0) - S.box[id].b * 5 + (t - S.box[id].due); };
    due.sort((a, b) => score(b) - score(a));
    const ids = due.slice(0, 7);
    const unseen = allQ.filter((q) => q.pool === 'review' && !S.hist[q.id] && !q.case).map((q) => q.id);
    shuffle(unseen);
    while (ids.length < 10 && unseen.length) ids.push(unseen.pop());
    let k = 7; while (ids.length < 10 && k < due.length) ids.push(due[k++]);
    if (ids.length < 10) { // nothing due: soonest-due first
      const rest = Object.keys(S.box).filter((id) => QS[id] && !ids.includes(id)).sort((a, b) => S.box[a].due - S.box[b].due);
      while (ids.length < 10 && rest.length) ids.push(rest.shift());
    }
    // avoid two questions of the same contrasting pair back to back
    return { day: t, ids: shuffle(ids), i: 0, ans: {}, done: 0 };
  }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  screens.review = function () {
    if (!S.review || S.review.done || S.review.day !== today()) {
      if (S.review && S.review.done && S.review.day === today() && !S.review.again) return reviewSummary();
      S.review = buildReview(); save();
    }
    const R = S.review;
    if (!R.ids.length) {
      shell({ title: 'Daily review', back: 'home', body: '<div class="stack"><h1>Nothing to review yet</h1><p>Finish the first module and your review questions will appear here.</p></div>', bar: '<button class="btn" data-go="home" style="width:100%">Home</button>' });
      return;
    }
    if (R.i >= R.ids.length) { R.done = 1; S.reviewLog.push({ day: R.day, n: R.ids.length, ok: R.ids.filter((id) => R.ans[id] && R.ans[id].ok).length }); save(); return reviewSummary(); }
    const q = QS[R.ids[R.i]];
    const a = (R.ans[q.id] = R.ans[q.id] || { sel: [] });
    const base = { title: 'Daily review', sub: `Question ${R.i + 1} of ${R.ids.length} · ~${Math.max(1, R.ids.length - R.i)} min left`, back: 'home', progress: pct(R.i, R.ids.length) };
    if (!a.conf) {
      shell(Object.assign(base, { body: questionBody(q, a.sel), bar: confBar(q, a.sel) }));
      handler = (x) => {
        if (x.opt != null) { toggleSel(q, a.sel, +x.opt); save(); render(true); }
        if (x.conf && a.sel.length === need(q)) { a.conf = x.conf; a.ok = isRight(q, a.sel) ? 1 : 0; record(q.id, a.ok, a.conf); save(); render(); }
      };
    } else {
      shell(Object.assign(base, { body: feedbackBody(q, a.sel, a.conf, { showStem: true }), bar: '<button class="btn" data-act="next" style="width:100%">Next</button>' }));
      handler = (x) => { if (x.act === 'next') { R.i++; save(); render(); } };
    }
  };
  function reviewSummary() {
    const R = S.review; const ok = R.ids.filter((id) => R.ans[id] && R.ans[id].ok).length;
    const back = R.ids.filter((id) => { const a = R.ans[id]; return a && (!a.ok || a.conf === 'guess'); });
    const over = R.ids.filter((id) => { const a = R.ans[id]; return a && !a.ok && a.conf === 'sure'; }).length;
    let h = `<div class="stack"><div class="kicker">Daily review done</div><h1>${ok} of ${R.ids.length} correct</h1>`;
    h += `<div class="stats"><div class="stat"><b>${back.length}</b><span>return tomorrow (wrong or guessed)</span></div><div class="stat"><b>${over}</b><span>wrong while "Sure" (overconfidence)</span></div></div>`;
    const rules = {}; back.forEach((id) => (QS[id].rules || []).forEach((r) => { rules[r] = 1; }));
    if (Object.keys(rules).length) h += `<div class="card"><div class="label">Rules to re-read</div><ul class="plain">${Object.keys(rules).map((r) => (RULE[r] ? `<li><strong>${r}</strong> ${esc(RULE[r].title)}</li>` : '')).join('')}</ul></div>`;
    h += '<p class="small muted">Come back tomorrow: questions you know well appear less and less often; mistakes and guesses return soon.</p></div>';
    shell({ title: 'Daily review', back: 'home', progress: 100, body: h, bar: '<div class="row"><button class="btn sec" data-act="again">Another 10</button><button class="btn" data-go="home">Done</button></div>' });
    handler = (x) => { if (x.act === 'again') { S.review = buildReview(); S.review.again = 1; save(); render(); } };
  }

  // ---------- final exam ----------
  screens.final = function (arg) {
    const F = S.final;
    if (!F) {
      const prev = S.finalDone;
      shell({ title: 'Final exam', back: 'home', body: `<div class="stack"><h1>Final exam</h1><p>${FINAL_IDS.length} mixed questions in exam style. About 45 minutes.</p><div class="card"><ul class="plain"><li><strong>No feedback</strong> until the end.</li><li>Rate your confidence on every answer, as before.</li><li>You can go back, change answers and flag questions.</li><li>You can close the app; the exam is saved.</li></ul></div>${prev ? `<div class="card flat"><p>Last attempt: <strong>${prev.score}%</strong>.</p><button class="btn sec" data-go="final/results" style="width:100%">See last results</button></div>` : ''}${courseProgress() < 100 ? '<p class="small note-warn">You have not finished all modules yet. The exam is most useful after the course.</p>' : ''}</div>`,
        bar: `<button class="btn" data-act="start" style="width:100%" ${FINAL_IDS.length ? '' : 'disabled'}>Start exam</button>` });
      handler = (a) => { if (a.act === 'start') { S.final = { order: shuffle(FINAL_IDS.slice()), i: 0, ans: {}, flag: {}, elapsed: 0, done: 0 }; save(); render(); } };
      if (arg === 'results' && prev) return finalResults(prev);
      return;
    }
    if (arg === 'overview') return finalOverview();
    tick();
    const q = QS[F.order[F.i]];
    const a = (F.ans[q.id] = F.ans[q.id] || { sel: [] });
    const answered = F.order.filter((id) => F.ans[id] && F.ans[id].conf).length;
    const flagged = !!F.flag[q.id];
    const body = `<div class="stack">${questionBody(q, a.sel)}${a.conf ? `<p class="small muted center">Answered · confidence: ${a.conf}. Tap an option to change it.</p>` : ''}</div>`;
    shell({ title: 'Final exam', sub: `${F.i + 1} of ${F.order.length} · ${fmt(F.elapsed)} elapsed`, back: 'home', progress: pct(answered, F.order.length), body,
      right: '<button class="btn text narrow" data-go="final/overview" style="min-height:48px;font-size:.9375rem">Overview</button>',
      bar: `${confBar(q, a.sel)}<div class="row nav"><button class="btn text" data-act="prev" ${F.i ? '' : 'disabled'}>← Previous</button><button class="btn text" data-act="flag" aria-pressed="${flagged}">${flagged ? '⚑ Flagged' : '⚐ Flag'}</button><button class="btn text" data-act="skip">${F.i < F.order.length - 1 ? 'Skip →' : 'Overview →'}</button></div>` });
    handler = (x) => {
      if (x.opt != null) { toggleSel(q, a.sel, +x.opt); a.conf = null; save(); render(true); }
      if (x.conf && a.sel.length === need(q)) { a.conf = x.conf; if (F.i < F.order.length - 1) F.i++; else { save(); return go('final/overview'); } save(); render(); }
      if (x.act === 'prev' && F.i) { F.i--; save(); render(); }
      if (x.act === 'skip') { if (F.i < F.order.length - 1) { F.i++; save(); render(); } else go('final/overview'); }
      if (x.act === 'flag') { if (flagged) delete F.flag[q.id]; else F.flag[q.id] = 1; save(); render(true); }
    };
  };
  let lastTick = 0;
  function tick() { const F = S.final; if (!F || F.done) return; const t = Date.now(); if (lastTick && t - lastTick < 120000) F.elapsed += t - lastTick; lastTick = t; }
  setInterval(() => { if (location.hash.indexOf('final') >= 0 && S.final && !document.hidden) { tick(); save(); } else lastTick = 0; }, 15000);
  const fmt = (ms) => { const m = Math.floor(ms / 60000); return m + ' min'; };
  function finalOverview() {
    const F = S.final;
    const answered = F.order.filter((id) => F.ans[id] && F.ans[id].conf).length;
    let h = `<div class="stack"><h1>${answered} of ${F.order.length} answered</h1><p class="small muted">Tap a number to open the question.<br>Filled = answered · dashed = not answered · <span style="white-space:nowrap">⚑ flagged</span></p><div class="grid40">`;
    F.order.forEach((id, i) => { h += `<button class="gq${F.ans[id] && F.ans[id].conf ? ' ans' : ''}${F.flag[id] ? ' flag' : ''}" data-act="goto" data-n="${i}">${i + 1}</button>`; });
    h += '</div></div>';
    const left = F.order.length - answered;
    shell({ title: 'Final exam', sub: 'Overview', back: 'final', body: h, bar: `<div class="hint">${left ? left + ' unanswered questions will count as wrong.' : 'All questions answered.'}</div><div class="row"><button class="btn sec" data-go="final">Back</button><button class="btn" data-act="finish">Finish exam</button></div>` });
    let armedAt = 0;
    handler = (x) => {
      if (x.act === 'goto') { F.i = +x.n; save(); go('final'); }
      if (x.act === 'finish') {
        if (left && !armedAt) { armedAt = Date.now(); const b = $('.bar [data-act="finish"]'); b.textContent = `Finish with ${left} unanswered`; b.classList.add('warnfill'); $('.bar .hint').innerHTML = `<span class="note-warn">${left} unanswered questions will count as wrong. "Back" returns to the exam.</span>`; fitBar(); return; }
        if (left && Date.now() - armedAt < 600) return;
        const res = { t: now(), order: F.order, ans: {}, elapsed: F.elapsed };
        let ok = 0;
        F.order.forEach((id) => { const a = F.ans[id]; const done = a && a.conf; const good = done && isRight(QS[id], a.sel); res.ans[id] = { sel: done ? a.sel : [], conf: done ? a.conf : 'none', ok: good ? 1 : 0 }; if (good) ok++; if (done) record(id, good, a.conf); });
        res.score = pct(ok, F.order.length); res.ok = ok;
        S.finalDone = res; S.final = null; save(); go('final/results');
      }
    };
  }
  function finalResults(res) {
    const ids = res.order.filter((id) => QS[id]);
    const over = ids.filter((id) => !res.ans[id].ok && res.ans[id].conf === 'sure');
    const lucky = ids.filter((id) => res.ans[id].ok && res.ans[id].conf === 'guess');
    const by = {};
    ids.forEach((id) => (QS[id].rules || []).forEach((r) => { const o = (by[r] = by[r] || { n: 0, ok: 0, over: 0 }); o.n++; o.ok += res.ans[id].ok; if (!res.ans[id].ok && res.ans[id].conf === 'sure') o.over++; }));
    let h = `<div class="stack-lg"><div><div class="kicker">Final exam result</div><h1>${res.score}% · ${res.ok} of ${ids.length}</h1><p class="small muted">Time: ${fmt(res.elapsed)} · PMI does not publish a pass mark; most instructors advise aiming for 75% or more on practice exams.</p></div>`;
    h += `<div class="stats"><div class="stat"><b>${over.length}</b><span>wrong while "Sure" (overconfidence)</span></div><div class="stat"><b>${lucky.length}</b><span>right by guessing (go to review)</span></div></div>`;
    const wrongN = ids.length - res.ok;
    h += `<div><h3 style="margin-bottom:10px">${wrongN ? `Review the ${wrongN} wrong answer${wrongN > 1 ? 's' : ''}` : 'Questions'} — tap a number</h3><div class="grid40">`;
    ids.forEach((id, i) => { h += `<button class="gq ${res.ans[id].ok ? 'ok' : 'no'}" data-go="finalq/${i}" aria-label="Question ${i + 1} ${res.ans[id].ok ? 'correct' : 'wrong'}">${res.ans[id].ok ? '✓' : '✕'} ${i + 1}</button>`; });
    h += '</div></div>';
    h += '<div><h3 style="margin-bottom:6px">Accuracy by rule — weakest first</h3><div class="card">';
    Object.keys(by).sort((a, b) => by[a].ok / by[a].n - by[b].ok / by[b].n).forEach((r) => { const o = by[r]; h += `<div class="rrow"><div class="rh"><span><strong>${r}</strong> ${esc(RULE[r] ? RULE[r].title : '')}</span><span>${o.ok}/${o.n}</span></div><div class="mini"><i style="width:${pct(o.ok, o.n)}%"></i></div>${o.over ? `<div class="small note-warn">Overconfident on ${o.over}</div>` : ''}</div>`; });
    h += '</div></div></div>';
    shell({ title: 'Final exam', sub: 'Results', back: 'home', body: h, bar: '<div class="row"><button class="btn sec" data-act="retake">Retake</button><button class="btn" data-go="home">Home</button></div>' });
    handler = (x) => { if (x.act === 'retake') { S.final = { order: shuffle(FINAL_IDS.slice()), i: 0, ans: {}, flag: {}, elapsed: 0, done: 0 }; save(); go('final'); } };
  }
  screens.finalq = function (n) {
    const res = S.finalDone; if (!res) return go('final');
    n = +n; const id = res.order[n]; const q = QS[id]; const a = res.ans[id];
    shell({ title: 'Final exam review', sub: `Question ${n + 1} of ${res.order.length}`, back: 'final/results', body: feedbackBody(q, a.sel, a.conf, { showStem: true }),
      bar: `<div class="row"><button class="btn sec" data-go="finalq/${n - 1}" ${n ? '' : 'disabled'}>Previous</button><button class="btn" data-go="${n < res.order.length - 1 ? 'finalq/' + (n + 1) : 'final/results'}">${n < res.order.length - 1 ? 'Next' : 'Results'}</button></div>` });
  };

  // ---------- rulebook / progress / settings ----------
  screens.rulebook = function () {
    let h = '<div class="stack"><h1>Rulebook</h1><p class="small muted">Every rule on one page. Tap a rule for its trigger words and exceptions.</p><div>';
    RULES.forEach((r) => {
      const m = MOD[r.module];
      h += `<details class="rule"><summary><span class="rid">${esc(r.id)}</span><span style="flex:1">${esc(r.title)}</span>${ICON.chev}</summary><div class="rb"><p>${md(r.rule)}</p>`;
      if (r.triggers && r.triggers.length) h += `<div><div class="label">Trigger words</div><div class="chips" style="margin-top:6px">${r.triggers.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div></div>`;
      if (r.exceptions && r.exceptions.length) h += `<div><div class="label">When it does not apply</div><ul class="plain">${r.exceptions.map((e) => `<li>${md(e)}</li>`).join('')}</ul></div>`;
      if (r.eco) h += `<p class="small muted">ECO: ${esc(r.eco)}${r.pmbok8 && !/^CHECK/.test(r.pmbok8) ? ' · PMBOK 8: ' + esc(r.pmbok8) : ''}</p>`;
      if (m) h += `<button class="btn sec" data-go="module/${m.id}" style="width:100%">Open module ${m.order}: ${esc(m.short || m.title)}</button>`;
      h += '</div></details>';
    });
    h += '</div></div>';
    shell({ title: 'Rulebook', back: 'home', body: h });
  };
  screens.progress = function () {
    const st = stats();
    let h = `<div class="stack-lg"><div><h1>Progress</h1><p class="small muted">Course ${courseProgress()}% complete · ${dueCount()} questions due for review</p></div>`;
    if (!st.n) h += '<div class="card"><p>No answers yet. Your accuracy, confidence and per-rule results will appear here after the first questions.</p></div>';
    else {
      h += `<div class="stats"><div class="stat"><b>${pct(st.ok, st.n)}%</b><span>correct (${st.ok} of ${st.n})</span></div><div class="stat"><b>${st.sure ? pct(st.over, st.sure) : 0}%</b><span>of "Sure" answers were wrong (overconfidence)</span></div><div class="stat"><b>${st.lucky}</b><span>right by guessing</span></div><div class="stat"><b>${S.reviewLog.length}</b><span>daily reviews done</span></div></div>`;
      h += '<div><h3 style="margin-bottom:6px">Accuracy by rule — weakest first</h3><div class="card">';
      Object.keys(st.byRule).sort((a, b) => st.byRule[a].ok / st.byRule[a].n - st.byRule[b].ok / st.byRule[b].n).forEach((r) => { const o = st.byRule[r]; if (!RULE[r]) return; h += `<div class="rrow"><div class="rh"><span><strong>${r}</strong> ${esc(RULE[r].title)}</span><span>${pct(o.ok, o.n)}%</span></div><div class="mini"><i style="width:${pct(o.ok, o.n)}%"></i></div><div class="small muted">${o.ok} of ${o.n} correct${o.over ? ` · <span class="note-warn">overconfident on ${o.over}</span>` : ''}</div></div>`; });
      h += '</div></div>';
    }
    if (S.finalDone) h += `<button class="btn sec" data-go="final/results" style="width:100%">Final exam results (${S.finalDone.score}%)</button>`;
    h += '</div>';
    shell({ title: 'Progress', back: 'home', body: h });
  };
  screens.settings = function () {
    const seg = ['system', 'light', 'dark'].map((t) => `<button data-act="theme" data-t="${t}" class="${S.theme === t ? 'on' : ''}" aria-pressed="${S.theme === t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('');
    shell({ title: 'Settings', back: 'home', body: `<div class="stack-lg"><div class="stack"><h3>Appearance</h3><div class="seg">${seg}</div><p class="small muted">"System" follows your phone's light or dark setting.</p></div><div class="stack"><h3>Your data</h3><p class="small muted">Progress is stored only on this phone. The app never connects to the internet.</p><p class="small note-warn" id="resetmsg"></p><div class="row"><button class="btn sec" data-act="cancelreset" id="resetcancel" hidden>Cancel</button><button class="btn danger" data-act="reset">Reset all progress</button></div></div><p class="small muted">Version ${esc(window.APP_VERSION || '')}</p></div>` });
    let armed = 0;
    handler = (a) => {
      if (a.act === 'theme') { S.theme = a.t; save(); applyTheme(); render(true); }
      if (a.act === 'cancelreset') return render(true);
      if (a.act === 'reset') { if (!armed) { armed = Date.now(); $('#resetmsg').textContent = 'This deletes all answers and progress on this phone. It cannot be undone.'; const b = $('[data-act="reset"]'); b.textContent = 'Yes, delete everything'; b.classList.add('warnfill'); $('#resetcancel').hidden = false; } else if (Date.now() - armed < 600) { return; } else { const th = S.theme; S = fresh(); S.theme = th; save(); go('home'); } }
    };
  };

  // ---------- router ----------
  function go(route) { if (location.hash === '#' + route) render(); else location.hash = route; }
  function render(keepScroll) {
    const y = window.scrollY;
    handler = null;
    const [name, ...rest] = (location.hash.replace(/^#/, '') || 'home').split('/');
    const fn = screens[name] || screens.home;
    fn.apply(null, rest);
    if (keepScroll) window.scrollTo(0, y);
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-go],[data-act],[data-opt],[data-conf],[data-toggle]');
    if (!t || t.disabled) return;
    if (t.dataset.toggle) { t.classList.toggle('open'); t.setAttribute('aria-expanded', t.classList.contains('open')); return; }
    if (t.dataset.go) return go(t.dataset.go);
    if (handler) handler(t.dataset);
  });
  window.addEventListener('hashchange', () => render());
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
  applyTheme();
  render();
  console.log('PMPMINDSET_READY rules=' + RULES.length + ' modules=' + MODULES.length + ' questions=' + allQ.length);
  window.__app = { get S() { return S; }, QS, RULES, MODULES, go, render };
})();
