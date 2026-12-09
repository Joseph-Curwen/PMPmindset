# UX review — PMP Mindset Trainer (screenshots, 360×800)

Reviewer has not seen the app being built. Reviewed: all 34 light screenshots, 16 dark screenshots (01, 03, 06, 08, 10, 11, 12, 23, 24, 26, 27, 30, 31, 34 and parts of others), `design/UX_SPEC.md`, `app/style.css`, and the parts of `app/app.js` needed to confirm causes. Contrast figures were measured from the screenshot pixels.

Note on the captures: in the `-full` files the sticky top bar and the fixed bottom bar appear in the middle of the page. That is a capture artefact and is not counted as a finding.

## Verdict

The visual system is calm, consistent and works in both themes: one accent, no clutter, right/wrong always carries icon + word + colour, buttons are large and sit in a bottom bar. It is not ready as it stands. Two things break requirements outright: an internal editorial marker ("PMBOK 8: CHECK — …") is shown to the learner in the Rulebook, and the feedback screen puts the rule after a full repeat of the stem and all option cards, about one and a half screens down. Beyond that, the main friction is vertical space: at 17 px / 27 px body text with a 100–155 px bottom bar, most question screens show one option out of four, and teaching cards run under the bar. Progress indication moves backwards after a wrong answer, and module names differ between Home, the Continue button and the top bar.

Counts: HIGH 2 · MEDIUM 12 · LOW 12.

## Findings

### HIGH

**1. Editorial placeholder shown to the learner in the Rulebook** — HIGH
Files: `light-30-rulebook-rule-open.png`, `dark-30-rulebook-rule-open.png`
The source line under rule R07 reads "ECO: Business Environment 1 (…) · PMBOK 8: CHECK — G…". "CHECK" is an author's to-verify marker (`content/rules.json`, field `pmbok8`, e.g. "CHECK — Governance performance domain (name from secondary sources)"). The learner sees an unverified reference presented as a source, and it looks broken.
Fix: in `app.js` line 441 do not render `pmbok8` when it is empty or starts with "CHECK" (`r.pmbok8 && !/^CHECK/.test(r.pmbok8)`), or remove the field from the shipped content until it is verified.

**2. Feedback screen: the rule comes last, not second (requirement 9)** — HIGH
Files: `light-10-feedback-wrong.png`, `light-11-feedback-wrong-full.png`, `light-13-feedback-correct-guess.png`, `light-18-feedback-choose-two.png`, `light-28-final-question-review.png` (same in dark-10, dark-11)
Actual order: verdict → correct answer → the whole stem repeated in grey (10 lines, about 270 px) → four or five option cards, two of them already expanded → "Rule tested" → "Why the wrong answer tempts". On the wrong-answer page the rule starts about 1,280 px down a 2,210 px page; on the first screen the learner sees the verdict, the answer, the repeated stem and half of one option. The brief asks for correct answer, then the rule, then collapsible per-option reasons.
Fix: reorder to verdict → correct answer → rule card (title plus one sentence, exception) → "Why the wrong answer tempts" → per-option list with all options collapsed → stem inside a collapsed "Show the question again" row. If the stem must stay visible, cap it: `.stem.recap { font-size: .9375rem; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }` with tap to expand.

### MEDIUM

**3. Question screens show one option out of four on first view (requirement 8)** — MEDIUM
Files: `light-07-question-with-hints.png`, `light-08-question-selected.png`, `light-16-question-case-study.png`, `light-23-final-question.png`, `dark-08-question-selected.png`
The stem at 17 px / 27 px takes 10 lines; with the hint card (07) or scenario card (16) above it and the 100 px bottom bar, only option A is fully visible and B is cut by the bar. The learner must scroll more than half a screen before comparing options, on every question.
Fix: `.stem { font-size: 1rem; line-height: 1.5; }`; `.opt { padding: 10px 12px; line-height: 1.4; }`, `.opts { gap: 8px; }`; `.content { padding-top: 12px; }`; collapse the "First two steps done for you" hint to one line with tap to expand; reduce `.hintbox`/scenario card padding to 10px 12px. Hide the bar hint line ("Select an answer") until an option is selected, which saves 25 px.

**4. "Sure" is styled as the primary button; the three confidence choices are not equal** — MEDIUM
Files: `light-07`, `light-08`, `light-17`, `light-20`, `light-23`, `dark-08`, `dark-23`
"Sure" is filled accent, "Unsure" and "Guess" are outlined. The spec says "three equal buttons". In an app that measures overconfidence, the visual default pushes the learner to the answer that the app then counts against them.
Fix: render all three with the same class (`btn sec`), or all three filled. No filled default.

**5. Progress bar and time estimate go backwards after a wrong answer (requirement 6)** — MEDIUM
Files: `light-07-question-with-hints.png` (bar 60 %, "~4 min left") → `light-10-feedback-wrong.png` (same question, bar 50 %, "~5 min left") → `light-12-reteach-card.png` (58 %, "~4 min left")
The inserted re-teach card and retry question lengthen the sequence, so the bar jumps back without explanation. It reads as lost progress.
Fix: never let the bar width decrease (keep `max(previous, current)`), and say what happened in the verdict text: "One extra card and one extra question added (+1 min)".

**6. Module names differ between Home list, Continue button and top bar** — MEDIUM
Files: `light-01-home-first-run.png`, `light-02-module-objectives.png`, `light-15-home-in-progress.png`, `light-16-question-case-study.png`
Home list: "How situational questions work"; Start button and top bar: "The 4-step method". Home list: "Decode the question before the options"; Continue button and top bar: "Question-stem decoder". The Continue subtitle cannot be matched to a row in the list, and on `light-02` the top bar and the H1 give two different names for the same module.
Fix: add the number to the Continue subtitle and top bar ("Module 1 · Question-stem decoder · 17 min"), and show the same short name in the list, or use `title` everywhere and allow two lines.

**7. Final exam question: top bar subtitle wraps and the timer is unlabelled** — MEDIUM
Files: `light-23-final-question.png`, `dark-23-final-question.png`
"Question 1 of 40 · 0 answered · / 0 min" wraps to two lines next to the "Overview" button; the title is pushed to 11 px from the top edge and the bar is taller than on every other screen. "0 min" does not say whether it is elapsed or remaining. The same bare "0 min ·" opens the results text (`light-26-final-results.png`).
Fix: subtitle "Question 1 of 40 · 12 min elapsed"; drop "answered" (it is on the Overview). Add `.top-title span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`. Results: "Time: 34 min · PMI does not publish…".

**8. Final exam question: flag control is not on the first screen and the bottom bar takes 155 px** — MEDIUM
Files: `light-23-final-question.png`, `dark-23-final-question.png`
No flag control is visible; the code places "⚐ Flag for later" after the last option, so it is reached only after scrolling past all options. The bar holds hint + confidence row + Previous/Skip row and covers 19 % of the viewport, leaving room for two and a half options.
Fix: move the flag to the top bar as a 48 px icon button with a label (`⚐ Flag`) next to "Overview"; put Previous / Skip on the same row height as text buttons 40 px high inside a 48 px touch area, or move them into the top bar as arrows.

**9. Final exam overview: answered / unanswered is shown by colour only, and the legend breaks** — MEDIUM
Files: `light-24-final-overview.png`, `light-25-final-overview-confirm.png`, `dark-24-final-overview.png`
Answered cells differ from unanswered ones (39, 40) only by teal fill and border; in dark mode the difference is a faint border. The legend explains only the flag and wraps as "⚑ = / flagged." The flag glyph is 12 px in the cell corner. "Back to questions" wraps to two lines, so the bar buttons are 74 px high instead of 52.
Fix: mark unanswered cells with a non-colour cue (`.gq:not(.ans) { border-style: dashed; }` plus a small "–" or the word in the legend); legend text "Filled = answered · dashed = not answered · ⚑ flagged" with `white-space: nowrap` on the flag part; `.gq.flag::after { font-size: .875rem; }`; button label "Back".

**10. Irreversible actions are confirmed by tapping the same button twice in the same place** — MEDIUM
Files: `light-25-final-overview-confirm.png`, `light-34-settings-reset-confirm.png`, `dark-34-settings-reset-confirm.png`
After the first tap the button looks identical; only a line of small ochre text changes ("Tap 'Finish exam' again to confirm"). A double tap ends the exam with unanswered questions or deletes all progress.
Fix: after the first tap change the button itself: label "Finish with 2 unanswered" / "Yes, delete everything", filled with the wrong/danger colour, and add a "Cancel" button beside it. Ignore taps for 600 ms after the change.

**11. Home: daily review is not the second priority, and the final exam sits above the modules (requirement 7)** — MEDIUM
Files: `light-01-home-first-run.png`, `light-15-home-in-progress.png`, `dark-01-home-first-run.png`
Daily review, Final exam, Rulebook and Progress are four identical tiles; the final exam has the same weight as daily review and precedes the module list, although the exam intro itself warns that the course is not finished (`light-22`). On first run "Daily review · 10 questions" is offered before anything has been studied. No row in the module list is marked as the current one.
Fix: one full-width Daily review row directly under the course bar with a live count ("Daily review · 6 due" / "Nothing due today"); then Modules with the next module marked "Next"; then Final exam, Rulebook and Progress as a row of secondary tiles below the list.

**12. Eliminated options in the worked example fail AA contrast in light mode (requirement 5)** — MEDIUM
Files: `light-06-worked-example-done.png` (dark-06 passes at 4.8:1)
Struck-through option text measures 3.8:1 (#7D8081 on #FAFAF8) because of `.opt.elim { opacity: .55 }`. The learner still has to read these options to follow step 4.
Fix: replace opacity with colour: `.opt.elim { opacity: 1; } .opt.elim .otext { color: var(--muted); text-decoration: line-through; } .opt.elim .badge { border-color: var(--border); }` (muted is 6.3:1 on white).

**13. Teaching cards do not fit one screen and the text column is about 28–30 characters wide (requirement 2, spec principle 1)** — MEDIUM
Files: `light-03-module-card.png`, `light-19-rule-card.png`, `light-12-reteach-card.png`, `light-02-module-objectives.png`, `dark-03-module-card.png`, `dark-12-reteach-card.png`
17 px text inside 20 px page padding + 20 px card padding + 20 px list indent leaves a 258–278 px column: paragraphs run 8 lines, bullets 3 lines each, and all three card types continue under the bottom bar. The "Quick re-teach" card is the full rule card again, not a short reminder.
Fix: `.card { padding: 16px; }`, `ul.plain { padding-left: 18px; }`, `.card p, .card li { font-size: 1rem; line-height: 1.5; }`. Re-teach: show rule sentence and the single exception that applied, with "Show full rule" as a text button.

**14. Final results: the question list is at the bottom of a 3,300 px page** — MEDIUM
Files: `light-27-final-results-full.png`, `dark-27-final-results-full.png`, `light-26-final-results.png`
The 40-cell grid that opens each explanation comes after two tiles and 25 rule rows, more than three screens down, and nothing on the first screen says it exists.
Fix: show the five weakest rules with a "Show all 25 rules" toggle, or put the question grid before the rule list; add a text button under the score: "Review the 30 wrong answers".

### LOW

**15. Choose-two correct answer reads as a broken sentence** — LOW
File: `light-18-feedback-choose-two.png`
"A and D. Review the project management plan and the latest performance reports. **and** Meet the team…"
Fix: two lines: "**A.** Review…" / "**D.** Meet…".

**16. Worked example: step hint and labels are unclear** — LOW
Files: `light-04-worked-example-start.png`, `light-05-worked-example-steps.png`, `light-06-worked-example-done.png`
With steps 1–2 shown the hint says "Step 3 of 5: think first, then reveal." and the button says "Next step"; on the first screen the button says "Show step 1". Option D gets no label after the reveal, while A and B are struck and C is "Best answer". The options look exactly like answerable options.
Fix: hint "2 of 5 steps shown"; button always "Show step N"; tag D "Correct action, but not first"; give worked-example options `border-style: dashed` or drop the letter badge outline.

**17. Time estimates contradict each other** — LOW
Files: `light-02-module-objectives.png` ("~8 min left" above "Module 0 · 10 min"), `light-19-rule-card.png` ("~18 min left" for a module listed as 17 min on `light-01`), `light-14-module-objective-check.png` (full bar, "~1 min left")
Fix: derive both figures from one function; on the last step show "Last step".

**18. No position counter on module questions** — LOW
Files: `light-07`, `light-16`, `light-17`
Cards show "Card 1 of 4" and the daily review shows "Question 1 of 10"; module questions show only the 4 px bar and minutes.
Fix: subtitle "Module 0 · Question 2 of 4 · ~4 min left".

**19. Daily review summary labels** — LOW
File: `light-21-daily-review-summary.png`
"10 more" does not say what it starts; the second tile says "wrong while 'Sure'" without the word "overconfidence" used on the results and progress screens. `light-20-daily-review-question.png` gives no time estimate.
Fix: "Another 10 questions"; tile caption "wrong while 'Sure' (overconfidence)"; subtitle "Question 1 of 10 · ~8 min".

**20. Rule rows: uneven spacing, caption touching the bar, empty track invisible in dark mode** — LOW
Files: `light-26-final-results.png`, `light-31-progress.png`, `dark-26-final-results.png`, `dark-31-progress.png`
The caption sits about 2 px under the bar while there is about 35 px below it before the divider. In dark mode a 0 % track (#283036 on #1E2428) is almost invisible, so rows at 0 % look as if the bar is missing. The results list is sorted weakest first but only the Progress heading says so.
Fix: `.rrow .mini { margin: 8px 0 6px; }`, remove the extra bottom margin on the caption; dark `.mini { background: var(--border); }`; heading "Accuracy by rule — weakest first" on both screens.

**21. Progress: the ochre warning colour is on nearly every row** — LOW
Files: `light-31-progress.png`, `light-32-progress-full.png`
The whole caption turns bold ochre when a rule has any overconfident answer, including the neutral part "0 of 4 correct". With most rows ochre it no longer marks anything.
Fix: keep "0 of 4 correct" muted and colour only "· overconfident on 4".

**22. Objective check: "—" is ambiguous** — LOW
File: `light-14-module-objective-check.png`
Two objectives show a dash in the score column with "Covered by the cards"; it reads as "no result". The headline "3 of 4 correct" counts questions, while the rows count objectives.
Fix: replace the dash with "Read" and a ✓; headline "Module 0 done · 3 of 4 questions correct".

**23. Feedback: label and rule card wording** — LOW
Files: `light-11-feedback-wrong-full.png`, `light-18-feedback-choose-two.png`
"Why each option — tap to open" stands above two cards that are already open. "Rule tested" (singular) contains two rules run together with no divider.
Fix: "Why each option"; "Rules tested" with `border-top: 1px solid var(--border); padding-top: 12px` between rules.

**24. Home tiles: text alignment differs within a row** — LOW
Files: `light-01-home-first-run.png`, `dark-01-home-first-run.png`
"Progress / Accuracy and confidence" wraps to three lines; the Rulebook tile beside it stretches and its text is vertically centred, while the top row is top-aligned.
Fix: `.tile { display: flex; flex-direction: column; justify-content: flex-start; }` and shorten to "Accuracy, confidence".

**25. Kicker-to-heading spacing differs** — LOW
Files: `light-26-final-results.png` (kicker directly on the H1) vs `light-14-module-objective-check.png`, `light-21-daily-review-summary.png` (16 px gap)
Fix: `.kicker + h1 { margin-top: 8px; }` and use the same wrapper on all three screens.

**26. Development build string visible** — LOW
Files: `light-15-home-in-progress.png`, `light-33-settings.png`
"Version 0.1.0 (build dev)" on Home and Settings. Check that the release build replaces "dev"; show the version on Settings only.

## Requirements that pass

- **1. Calm, focused, one accent, no clutter** — passes. One teal accent, hairline cards, no streaks, badges or celebration on any screen. (Exception: finding 21, overuse of ochre.)
- **3. Colour never the only signal for right/wrong** — passes. Verdict has icon + words; options carry "✓ Correct answer" / "✕ Your answer" tags; the results grid has ✓/✕ in each cell. (Answered/unanswered on the exam overview does not pass: finding 9.)
- **4. Touch targets and thumb zone** — passes. Buttons 52 px, options ≥ 56 px, grid cells 48 px high, segmented control 48 px, back/settings icons 48 px; every primary action is in the fixed bottom bar. (Flag control placement: finding 8.)
- **5. Light and dark, AA contrast** — passes for all normal text measured: body, muted text (5.7:1 light, 8.2:1 dark), accent kicker and chips (6.1–8.0:1), verdict titles (5.7–7.9:1), warning text (6.3–10.1:1), tags, button labels. Only failure: finding 12.
- **10. Clipping, overlap, overflow, dark-mode breakage** — passes. No horizontal overflow, no truncated text, nothing hidden behind the bottom bar at the end of a page (the code sizes the bottom padding to the bar), and no dark-mode screen looks broken. (Wrapping problems: findings 7 and 9.)
- **2. Typography** — hierarchy, body size and line height pass; line length inside cards does not (finding 13).
- **6. Progress** — bar, module number and minutes are present on every module screen; fails on consistency (findings 5, 17, 18).
- **7, 8, 9** — do not pass as written: see findings 11, 3–4 and 2.

## Follow-up check

Checked against the regenerated screenshots (light for every finding, dark where the finding concerned dark mode), with pixel measurements for contrast and spacing, and `app/app.js` / `app/style.css` where a screenshot could not settle the point.

Counts: FIXED 20 · PARTLY 6 · NOT FIXED 0 · CANNOT TELL 0.

| # | Status | Note |
|---|--------|------|
| 1 | FIXED | `light-30` / `dark-30`: source line shows ECO only; code skips `pmbok8` when it starts with "CHECK" (`app.js` line 452). |
| 2 | FIXED | `light-10/11/13/18/28`, `dark-11`: order is verdict → correct answer → Rules tested → Why the wrong answer tempts → per-option list → collapsed "Show the question again". The rule starts on the first screen. |
| 3 | PARTLY | Stem is now 16/24 px and options are tighter. Plain questions show 3–4 options (`light-17`, `light-20`, `light-23`). With the hint card or a scenario card only A and B are visible (`light-07`, `light-08`, `light-16`), and the exam case-study question shows no option at all on the first screen (`dark-23`). The hint card is not collapsed and the bar hint "Select an answer, then say how sure you are." is still shown before a selection. |
| 4 | FIXED | `light-07/08/17/20/23`, `dark-08`, `dark-23`: three identical outlined buttons. |
| 5 | FIXED | `light-07` → `light-10` → `light-12`: bar stays at 60 %; verdict says "One short card and one extra question were added"; counter goes "1 of 3" → "1 of 4". (Side effect: new problem N1.) |
| 6 | FIXED | `light-01/02/15/16`: list, Start/Continue subtitle, top bar and H1 use the same short name; the long title is the bold lead of the intro paragraph. |
| 7 | FIXED | `light-23`, `dark-23`: "1 of 40 · 0 min elapsed" on one line; `light-26`: "Time: 0 min · …". |
| 8 | PARTLY | Flag is now on the first screen, in the bottom bar between Previous and Skip. The bar is still 152 px (19 % of the viewport): hint + confidence row + nav row. |
| 9 | FIXED | `light-24`, `dark-24/25`: unanswered cells are dashed and unfilled, legend names all three states, flag glyph is larger, button reads "Back". The legend still takes two lines but "⚑ flagged" no longer breaks. |
| 10 | FIXED | `light-25`, `light-34`, `dark-25`, `dark-34`: button changes to filled red "Finish with 2 unanswered" / "Yes, delete everything" with Back / Cancel beside it; 600 ms guard is in the code (lines 410, 480). Button text is 6.9:1 light, 7.4:1 dark. The label wraps to two lines (74 px button); acceptable. |
| 11 | FIXED | `light-01`, `light-15`, `dark-01`: Daily review row under the course bar ("Opens after your first module" / "Nothing due today · practise 10 anyway"), next module outlined and marked "Next", Final exam / Rulebook / Progress as secondary tiles below the list. (See new problem N2 for the disabled row.) |
| 12 | FIXED | `light-06`: struck-through text measures 5.7:1 (#56626A on #F6F5F1); `dark-06` 8.2:1. |
| 13 | FIXED | `light-02/03/12/19`, `dark-03/12`: all card types fit above the bottom bar; card text is 16/24 px with 16 px padding. Re-teach card drops the trigger words; it still lists every exception of the rule and has no "Show full rule" link, which is acceptable at this length. |
| 14 | FIXED | `light-26/27`, `dark-27`: question grid is directly under the two tiles, headed "Review the 31 wrong answers — tap a number"; rule list follows. |
| 15 | FIXED | `light-18`: "A. Review…" and "D. Meet…" on separate lines. |
| 16 | PARTLY | Hint is "N of 5 steps shown" and the button is always "Show step N" (`light-04/05`). Option D still has no label after the reveal (`light-06`, `dark-06`), and worked-example options still look like answerable options (same border and badge as a real question). |
| 17 | PARTLY | Last step shows "last step" (`light-14`). `light-02` still shows "~8 min left" above "Module 0 · 10 min"; `light-19` shows "~18 min left" for a module listed as 17 min. The two figures still come from different sources (`m.minutes` vs `minsLeft()` weights). |
| 18 | FIXED | `light-07/16/17`: "Module 1 · Question 7 of 12 · ~7 min left". |
| 19 | FIXED | `light-21`: "Another 10", "wrong while "Sure" (overconfidence)"; `light-20`: "Question 1 of 10 · ~10 min left". |
| 20 | PARTLY | Dark 0 % track is now visible (#39434A on #1E2428, `dark-31`, `dark-27`); both headings say "weakest first"; caption is 9 px under the bar. Spacing is still lopsided: 30 px between caption and divider against 16 px below the divider (`light-31`), because `.card > * + *` adds 12 px margin on top of the row padding. Fix: `.card > .rrow + .rrow { margin-top: 0; }`. |
| 21 | FIXED | `light-31`, `dark-31`: "0 of 4 correct" is muted; only "overconfident on N" is ochre. |
| 22 | FIXED | `light-14`: "✓ Read in the cards" with a check in the score column; headline "3 of 4 questions correct". |
| 23 | PARTLY | "Rules tested" with a divider between rules is in place. The label still reads "Why each option — tap to open" above a card that is already open (`light-11`, `dark-11`). Fix: label "Why each option". |
| 24 | FIXED | `light-15`: three tiles in one row, all top-aligned, short captions. (See N3.) |
| 25 | FIXED | `light-26`, `light-14`, `light-21`: same kicker-to-H1 gap on all three. |
| 26 | FIXED | Version line removed from Home (`light-15`). Settings shows "Version 0.1.0 (build dev)" only in local builds: `scripts/build.mjs` takes the build number from `GITHUB_RUN_NUMBER`, so the CI release build replaces "dev". |

### New problems

- **N1 — LOW — Progress bar can show more than the real position.** `light-19`: Card 1 of 4 in Module 1 with the bar at about 89 % and "~18 min left". Cause: `r.pm = Math.max(r.pm, …)` (`app.js` line 222) never goes down, also when the learner steps back with "Back" on cards. Fix: keep the maximum only when the sequence grows (remediation); in the `prev` handler set `r.pm = pct(r.i, r.seq.length)`.
- **N2 — LOW — Disabled Daily review row fails contrast on first run.** `light-01`: title 4.4:1, subtitle "Opens after your first module" 2.7:1; `dark-01`: subtitle 3.5:1. The subtitle is the explanation the learner must read. Cause: `.mod[disabled] { opacity: .6 }`. Fix: remove the opacity; use `color: var(--muted)` for the title and the icon, keep the subtitle at `var(--muted)`, and mark the state with `background: transparent; border-style: dashed`.
- **N3 — LOW — "40 questions" wraps inside the Final exam tile.** `light-15`: "40 / questions" on two lines next to one-line "25 rules" and "4 answers". Fix: `.tile span { white-space: nowrap; }` with the caption "40 items", or `font-size: .75rem`.

No clipped or overlapping text, nothing hidden behind the bottom bar at the end of a page (`fitBar()` sizes the padding), and no broken dark-mode screen was found.

## Developer response to the follow-up check

Applied after the follow-up check (screenshots in `design/screenshots/` were regenerated afterwards):

- 3 and 8 — the "Select an answer" line is now hidden until an option is chosen, which shortens the bottom bar on every question and in the exam. Still open: on questions with a hint box or a scenario card, only the first two options are visible without scrolling. The hint box is kept open on purpose (it is the "faded worked example" support from the brief) and scenario text cannot be shortened.
- 16 — worked-example options now have dashed borders so they do not look tappable. Not done: a "correct action, but not first" label on the remaining option (it would need new content per example).
- 17 — the objectives screen no longer shows a second time figure. Still open: the Home list shows the planned module length and the top bar shows a live estimate, so the two can differ by a minute.
- 20 — spacing between rule rows corrected.
- 23 — label is now "Why each option".
- N1 — going back a card resets the progress bar to the real position.
- N2 — the unavailable Daily review row uses muted text on a dashed outline instead of reduced opacity.
- N3 — tile captions no longer wrap.
