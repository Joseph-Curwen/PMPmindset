# Authoring guide for content (read fully before writing)

Audience: one learner — a civil engineer with CAPM who knows the vocabulary and needs PMI's **decision logic and its exceptions** for the PMP exam in force from July 2026 (2026 ECO, PMBOK Guide 8th edition). British spelling. Plain English. Teacher tone: direct, encouraging without flattery, never patronising; explain why.

## Sources of truth (in order)
1. `research/PMI_RESEARCH.md` — verified PMI facts (2026 ECO task list, Code of Ethics, Lexicon, Scrum Guide). Anything it marks UNVERIFIED must not be stated as a PMI fact.
2. `content/rules.json` / `content/RULEBOOK.md` — the 25 rules, their exceptions and the resolved conflicts. **Every keyed answer must follow from these rules and exceptions.** Do not introduce a principle that is not in the rulebook.
3. `content/module_m1.json` and `content/questions_m1.json` — the reference for style, length and JSON shape.

Hard rules:
- Never invent PMI facts, ECO task numbers, PMBOK section/page numbers, quotes. `"pmbok8"` is always the string `"CHECK"` (PMBOK 8 was not available).
- ECO tags: `domain` is `People` (tasks 1–8), `Process` (1–10) or `Business Environment` (1–8); `task` is the integer task number that best fits **the scenario** (see the task list in PMI_RESEARCH.md §1.4).
- Current terminology only: "change control process", "change control board", "product owner", "backlog refinement", "risk appetite/threshold" (not risk tolerance), "predictive" (not waterfall/traditional), "finance/budget", no knowledge areas, no process-group names, no "Perform Integrated Change Control".
- Original scenarios. Do **not** reuse scenarios listed under "Worked question topics" in `research/T1_digest.md` and `research/T2_digest.md`. Do not copy any source text.

## Question standards
- Style: terse, slightly ambiguous, like real PMI items. 45–90 words in the stem. No hints in the stem, no bold, no humour. End with a question: "What should the project manager do first?", "…do next?", "…have done to prevent this?", "Which action should … avoid?", "What is the best course of action?".
- The approach (predictive / agile / hybrid) must be identifiable from wording in the stem (baseline, change control board, phase gate / sprint, iteration, backlog, product owner / both). Use `"approach": "none"` only when the question is deliberately approach-neutral (ethics, some people questions) — at most 1 in 8.
- Roles: use "project manager" by default; in clearly Scrum stems you may use "scrum master" or "team lead". Never have the PM/scrum master prioritise the backlog.
- Single best answer, 4 options (`"type": "single"`). Some "choose two" (`"type": "multi"`, exactly 5 options, exactly 2 correct, stem ends with "(Choose two)").
- **At least half the questions have two PMI-plausible options**, separated by an exception in the rulebook or a vocabulary distinction (risk vs issue, contingency vs management reserve, sprint review vs retrospective, risk register vs risk management plan…). No silly distractors: each wrong option is something a competent real-world manager might do.
- The key must be defensible from the rulebook alone, and **no second option may be equally defensible**. When an exception decides the answer, the stem must state the deciding fact explicitly (e.g. "the impact has been analysed", "the disagreement now puts the sprint goal at risk", "funds are available", "the rule is already in force"). If a cause is only alleged, say so ("unconfirmed", "one team member believes").
- Options: parallel grammar, similar length (the correct option must not be the longest or the most detailed — the validator warns), each starts with a verb. Avoid "always/never/only" in options unless it is the deliberate point.
- Spread correct positions evenly over A/B/C/D within your file (aim 25% each; never more than two identical positions in a row).
- Industries: mix construction, IT, healthcare, manufacturing, government, energy, pharma, plus a few others (finance, logistics, education). Not all engineering. No real company names.
- Difficulty 1 (rule applies directly), 2 (two plausible options), 3 (exception or two rules interacting). Aim roughly 25% / 50% / 25%.
- **Contrasting pairs**: two near-identical scenarios whose one changed fact flips the correct answer. Give both the same `"pair"` id (e.g. `"P-m4-1"`). Place them near each other but not necessarily adjacent. Everything not in a pair has `"pair": null`.
- **Case study**: a 40–70 word scenario in `"case": {"id": "C-m4", "text": "…"}` repeated identically on 2–3 linked questions, each with its own short stem.
- **Faded examples**: the first practice question of a module carries `"hints"` with exactly two entries (labels "Stem" and "Approach"), i.e. the first two method steps done for the learner. No other question has hints.

## Feedback fields (every question)
- `options[].why`: one sentence (max ~30 words) on why that option is right or wrong **in this scenario**. For wrong options say what rule it breaks or what it skips; do not just say "this is wrong".
- `exception` (optional): one sentence, only when an exception from the rulebook decides the answer.
- `trap`: one or two sentences naming the **real-world habit** that makes the wrong answer tempting.
- Never overstate: avoid "always/never" in explanations unless the rulebook says it is mandatory (law, safety, ethics).
- Do not justify a key with an elimination trick ("it contains 'only'"). Justify it with the rule.

## JSON shape
A question (all fields required unless marked optional):
```json
{
  "id": "m4-q01", "pool": "module", "module": "m4", "type": "single",
  "case": { "id": "C-m4", "text": "…" },            // optional
  "stem": "…?",
  "options": [ { "text": "…", "correct": false, "why": "…" }, … ],
  "rules": ["R10"],                                   // 1–3 rule ids, the main one first
  "approach": "agile", "domain": "People", "task": 3, "pmbok8": "CHECK",
  "difficulty": 2, "pair": null,
  "hints": [ { "label": "Stem", "text": "…" }, { "label": "Approach", "text": "…" } ],   // optional, first practice question only
  "exception": "…",                                   // optional
  "trap": "…"
}
```
`**bold**` is allowed only in module cards, worked-example steps, hints and objectives, and only on trigger words. Never in stems or options.

A module file `content/module_mN.json`: same shape as `module_m1.json` —
`id, order, title, short (≤ 28 characters), minutes, intro (≤ 40 words), objectives (2–3, each {text, rules:[…]} starting with a verb), cards, worked, practice, interleaved`.
- `cards`: one `{ "rule": "Rxx" }` card per rule of the module (the app renders the rule, its trigger words and exceptions from rules.json; an optional `"body"` adds max 45 words of explanation or a memory aid), plus at most two free cards `{ "kicker", "title", "body", "list" }` (max 80 words each) for a comparison or a vocabulary distinction. One idea per card.
- `worked`: 1 worked example (2 only if the module has four rules): `stem`, 4 `options` (`text`, and `"correct": true` on one), and exactly 5 `steps` with labels "Stem", "Approach", "Problem", "Eliminate" (with `"eliminate": [indexes]` of the two options removed), "Last two". Each step ≤ 45 words.
- `practice`: 11 question ids (12 for modules 1–2), ordered so that: the first has hints; contrasting pairs sit 1–3 questions apart; one case study (2–3 linked questions, adjacent).
- `interleaved` (modules 3–8): exactly 3 ids of **new** questions in the same questions file whose main rule belongs to an **earlier** module.

## Time budget
A module must be completable in 15–20 minutes: keep stems ≤ 90 words, `why` ≤ 30 words, cards short. `npm run validate` prints the estimated minutes per module.

## Before you finish
Run `npm run validate` from the repository root and fix every error and every warning that concerns your files. Re-read each question once as a sceptical candidate: argue for each wrong option; if you can defend one from the rulebook, tighten the stem.

## Lessons from the Module 0–1 audit (apply all of them)
- Put every fact the key needs (role, board, contract boundary, "already assessed") in the stem, never only in an option or explanation. If the key mentions the product owner or the change control board, the stem must establish that it exists.
- Keep the keyed option within about 10% of the average option length, and do not make it the only two-part action.
- A distractor that "refuses" must actually refuse; a distractor that "acts on a guess" needs a stem in which the cause really is unknown (say so: "team members give different explanations").
- Do not call something unverified, hearsay or a legal breach unless the stem says so.
- Avoid "always", "never", "every", "certain", "only" in explanations and traps unless a law, the Code of Ethics or an approved process makes it true.
- Make the approach identifiable from the stem, or tag the item `"approach": "none"`; in hybrid stems state which component the event touches and whether it touches the contract/baseline.
- When a "wait for the event" answer is keyed (retrospective, sprint review), make the event imminent in the stem and make sure no option removes a known impediment sooner — otherwise the item contradicts R08.
- Explanations and traps must make sense when the question is shown alone and in any order: no option letters, no "the previous question", no "as in the worked example".
- Use ECO vocabulary first (agreement, change control process, finance, adaptive/agile); use Scrum words only when the stem sets up Scrum; keep negative stems ("avoid", "not") rare — at most one per file.
- In "avoid" questions every non-keyed option must be clearly acceptable under the rulebook.
