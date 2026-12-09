# PMI alignment audit — consolidated report

Date: 2026-12-09. This file brings together the independent audits in `audit/AUDIT_M0_M1.md`, `audit/parts/AUDIT_B1.md` … `AUDIT_B6.md` and the re-audit in `audit/parts/REAUDIT.md`. The exact corrected wording for every FIX is in those files; what was changed is logged in `audit/parts/FIXLOG_B1.json` … `FIXLOG_B6.json`.

## How it was done

- **Who audited:** fresh helper agents that did not write the content and were given only the PMI research file, the rulebook, the authoring standards and the content. Seven batches, seven different auditors, then an eighth for the re-audit.
- **Yardstick:** 2026 Examination Content Outline, PMI Code of Ethics, PMI Lexicon v5.0, Scrum Guide 2020 (all read; see `research/PMI_RESEARCH.md`). **The PMBOK Guide 8th edition and the Agile Practice Guide could not be read**, so no audit could check content against them. Everything that depends on them is listed in `content/CHECK_LIST.md`.
- **Checklist per item (7 points):** keyed answer is best under PMI material; no other option equally defensible; current terminology; ECO domain and task fit; no invented facts or references; explanations correct and not overstated; approach identifiable and governance matches it.

## Result

| | Count |
|---|---|
| Items audited (25 rules + preamble, all cards and worked examples, all 211 questions) | 289 |
| PASS at first audit | 235 |
| FIX at first audit | 51 (3 substantive, 48 minor) |
| CHECK at first audit | 3 |
| Wrong answer keys found | 0 |
| Fixes applied | 51 of 51 |
| Changed items re-audited by a fresh auditor | 52 — PASS 48, FIX 4 (all minor), CHECK 0 |
| Fixes applied after the re-audit | 4 of 4 (m1-q03, m1-q11, rv-b-13, rulebook preamble — the auditor's exact wording) |
| Remaining FIX | 0 |
| Remaining CHECK | 3 audit items (rules R09, R12, R19) plus the general PMBOK 8 / Agile Practice Guide limits in `content/CHECK_LIST.md` |

The three substantive findings, all fixed:
- **m1-q11** — a distractor was defensible and an explanation mislabelled first-hand reports as hearsay. Stem, option and explanations rewritten.
- **m1-q06** — the key relied on a product owner the stem never mentioned. Stem rewritten.
- **rv-a-22** — the key (fast-tracking) only recovered the delay if the activities were on the critical path, which the stem did not say. Stem now states it.

Typical minor findings: an ECO task tag that fitted a neighbouring task better; a "why" or "trap" line that mentioned a detail not in the stem; "beyond the budget" where "beyond the contingency reserve" is correct; near-duplicate scenarios (m5-q13, rv-a-05, rv-a-15 were rewritten as new scenarios); rule notes that claimed more PMI support than the research file gives (R05, R07, R13, R18 statuses were softened).

The four re-audit corrections were applied with the auditor's exact wording and were not sent round a third time; the two changed question stems (m1-q03, m1-q11) keep their keys and options unchanged.

## Cold-answer test (answers from the rulebook alone)

A helper that saw only `content/RULEBOOK.md` and key-free copies of the questions answered every question; answers were then compared with the keys (`scripts/cold-export.py`, answer files `audit/parts/cold_b1.json` … `cold_b7.json`, Module 0–1 table in `audit/COLD_M0_M1.md`).

| Set | Questions | Match the key | Flagged a second defensible option |
|---|---|---|---|
| Modules 0–1 | 15 | 15 | 2 (m1-q04, m1-q11) |
| Modules 2–8 and review pools | 156 | 156 | 0 |
| Final exam | 40 | 40 | 0 |
| Re-test of all questions changed by audit fixes | 39 | 39 | 0 |

Questions rewritten because of the cold test: **2** (m1-q04 and m1-q11; both flagged a second defensible option, neither was a wrong key). No disagreement with a key occurred in any set.

## Verdict per item (first audit)

| Batch | Item | Verdict | Severity | Finding |
|---|---|---|---|---|
| M0–M1 + rulebook | PRE (rulebook_preamble.md) | FIX | minor | says the two secondary sources for PMBOK 8 principle names "agree with each other"; the research file says they disagree on at least two titles. |
| M0–M1 + rulebook | R01 | PASS |  |  |
| M0–M1 + rulebook | R02 | PASS |  |  |
| M0–M1 + rulebook | R03 | PASS |  |  |
| M0–M1 + rulebook | R04 | PASS |  |  |
| M0–M1 + rulebook | R05 | FIX | minor | "prevention over inspection is long-standing PMI quality guidance" is not in any document read; status "confirms" is too strong (the ECO root-cause enabler concerns a misunderstanding of the vision only). |
| M0–M1 + rulebook | R06 | FIX | minor | title is an absolute ("Never … on the spot") that its own first exception contradicts. |
| M0–M1 + rulebook | R07 | FIX | minor | note says "PMI material is clear"; the research file marks the act-within-authority heuristic and sponsor approval of charter changes as UNVERIFIED/inference. Also uses "tolerance" beside "threshold". |
| M0–M1 + rulebook | R08 | PASS |  |  |
| M0–M1 + rulebook | R09 | CHECK |  | "fast tracking adds risk and rework", "crash only with funds" and "date fixed → cost is the lesser evil" are PMBOK 6-era/instructor teaching, UNVERIFIED for PMBOK 8. Wording note: "In agile there is no critical path" is an absolute; prefer "agile teams do not normally manage by critical path". |
| M0–M1 + rulebook | R10 | PASS |  |  |
| M0–M1 + rulebook | R11 | PASS |  |  |
| M0–M1 + rulebook | R12 | CHECK |  | "let team members resolve it themselves first", "observe healthy disagreement" and "forcing only for emergencies" rest on the five-technique teaching, which is third-party only. Source-first, agreed-on resolution and ground rules are ECO-verified. |
| M0–M1 + rulebook | R13 | FIX | minor | status "confirms" covers the change control process, but the order "assess impact before raising the change request" is prep-provider doctrine not confirmed in any document read (older PMBOK text places impact analysis inside the change control process). The M0 worked example and m0-q01/m1-q03 depend on this order. |
| M0–M1 + rulebook | R14 | PASS |  |  |
| M0–M1 + rulebook | R15 | PASS |  |  |
| M0–M1 + rulebook | R16 | PASS |  |  |
| M0–M1 + rulebook | R17 | PASS |  |  |
| M0–M1 + rulebook | R18 | FIX | minor | status "confirms" although the note itself calls the rule an inference; "the ECO treats hybrid as a combination of approaches" is not in the research file. |
| M0–M1 + rulebook | R19 | CHECK |  | pilot-first / gradual transition is attributed to the Agile Practice Guide, which nobody read. ECO BE 7 supports only "assess culture, evaluate impact, determine actions". |
| M0–M1 + rulebook | R20 | PASS |  |  |
| M0–M1 + rulebook | R21 | PASS |  |  |
| M0–M1 + rulebook | R22 | PASS |  |  |
| M0–M1 + rulebook | R23 | PASS |  |  |
| M0–M1 + rulebook | R24 | PASS |  |  |
| M0–M1 + rulebook | R25 | PASS |  |  |
| M0–M1 + rulebook | M0-C1 "Four options, several of them sensible" | FIX | minor | "You are not asked to recall definitions" and "four actions" are overstated; the ECO lists eight item types including multiple-response, matching, graphic and case sets. |
| M0–M1 + rulebook | M0-C2 "Your experience…" | PASS |  |  |
| M0–M1 + rulebook | M0-C4 "How you will learn here" | PASS |  |  |
| M0–M1 + rulebook | M0-W1 (clinic partition walls) | FIX | minor | option B does not refuse anything, so the stated reason for eliminating it is wrong and B is partly defensible; the "Approach" step cites a change control board that appears only in option D, not in the stem. |
| M0–M1 + rulebook | m0-q01 | PASS |  |  |
| M0–M1 + rulebook | m0-q02 | FIX | minor | keyed option is clearly the longest (85 characters against 66–71); explanation of B generalises ("formal change control belongs to predictive baselines"). |
| M0–M1 + rulebook | m0-q03 | PASS |  |  |
| M0–M1 + rulebook | M1-C2 "Stem types" | FIX | minor | "Best / most likely: the action that deals with the cause, not the symptom" is an over-general rule; "Not / avoid: three options are fine" does not hold for multiple-response items. |
| M0–M1 + rulebook | M1-W1 (tram depot) | FIX | minor | "not in the original feature list" suggests a fixed, agreed scope and so points toward option A; the stem never says whether the dashboard is inside the fixed-price contract. |
| M0–M1 + rulebook | m1-q01 | PASS |  |  |
| M0–M1 + rulebook | m1-q02 | PASS |  |  |
| M0–M1 + rulebook | m1-q03 | FIX | minor | trap says mandatory changes "are just certain to be approved": a false absolute. |
| M0–M1 + rulebook | m1-q04 | PASS |  |  |
| M0–M1 + rulebook | m1-q05 | PASS |  |  |
| M0–M1 + rulebook | m1-q06 | FIX | substantive | the key and two explanations depend on a product owner the stem never mentions; the key is the longest option (84 characters against 63–67). |
| M0–M1 + rulebook | m1-q07 | PASS |  |  |
| M0–M1 + rulebook | m1-q08 | PASS |  |  |
| M0–M1 + rulebook | m1-q09 | PASS |  |  |
| M0–M1 + rulebook | m1-q10 | PASS |  |  |
| M0–M1 + rulebook | m1-q11 | FIX | substantive | option A is defensible (ECO BE 4: remove impediments; several team members report the same first-hand cause), the explanation calls first-hand reports "hearsay", "next retrospective" can read as waiting, and the exception says "every agile team has one". |
| M0–M1 + rulebook | m1-q12 | PASS |  |  |
| M0–M1 + rulebook | M0-C3 "Four steps" | PASS |  |  |
| M0–M1 + rulebook | M1-C4 (R03 card body) | PASS |  |  |
| Modules 2–3 | m2-card-1 | PASS |  |  |
| Modules 2–3 | m2-card-2 | PASS |  |  |
| Modules 2–3 | m2-card-3 | PASS |  |  |
| Modules 2–3 | m2-card-4 | PASS |  |  |
| Modules 2–3 | m2-card-5 | PASS |  |  |
| Modules 2–3 | m2-worked-1 | PASS |  |  |
| Modules 2–3 | m2-q01 | PASS |  |  |
| Modules 2–3 | m2-q02 | PASS |  |  |
| Modules 2–3 | m2-q03 | PASS |  |  |
| Modules 2–3 | m2-q04 | FIX | minor | Key correct (retrospective is tomorrow, no option removes a known impediment sooner). Trap says 'three explanations' but the stem only says explanations differ and names two. |
| Modules 2–3 | m2-q05 | FIX | minor | Key correct (unchecked claim, nothing is sent until end of week). Stem pronoun 'They' is ambiguous (team or drafts). People 6 tag acceptable (BE 4 equally possible). |
| Modules 2–3 | m2-q06 | PASS |  |  |
| Modules 2–3 | m2-q07 | PASS |  |  |
| Modules 2–3 | m2-q08 | FIX | minor | Key correct: ongoing legal breach stated in stem, contain first. Tag Process 7 is weak; the scenario is a compliance breach, Business Environment 2 fits better. |
| Modules 2–3 | m2-q09 | PASS |  |  |
| Modules 2–3 | m2-q10 | PASS |  |  |
| Modules 2–3 | m2-q11 | PASS |  |  |
| Modules 2–3 | m2-q12 | PASS |  |  |
| Modules 2–3 | m3-card-1 | PASS |  |  |
| Modules 2–3 | m3-card-2 | PASS |  |  |
| Modules 2–3 | m3-card-3 | PASS |  |  |
| Modules 2–3 | m3-card-4 | PASS |  |  |
| Modules 2–3 | m3-card-5 | PASS |  |  |
| Modules 2–3 | m3-worked-1 | PASS |  |  |
| Modules 2–3 | m3-q01 | PASS |  |  |
| Modules 2–3 | m3-q02 | FIX | minor | Key correct (unidentified event, analysis done, cost above remaining contingency, sponsor releases management reserve). One 'why' says 'beyond the approved budget'; per Lexicon management reserve is part of the project budget but outside the cost baseline. |
| Modules 2–3 | m3-q03 | PASS |  |  |
| Modules 2–3 | m3-q04 | PASS |  |  |
| Modules 2–3 | m3-q05 | PASS |  |  |
| Modules 2–3 | m3-q06 | PASS |  |  |
| Modules 2–3 | m3-q07 | PASS |  |  |
| Modules 2–3 | m3-q08 | PASS |  |  |
| Modules 2–3 | m3-q09 | PASS |  |  |
| Modules 2–3 | m3-q10 | FIX | minor | Key correct (cost above remaining contingency, unidentified event, sponsor controls management reserve per case). One 'why' says 'beyond the budget'; should say beyond the contingency reserve / cost baseline. |
| Modules 2–3 | m3-q11 | PASS |  |  |
| Modules 2–3 | m3-q12 | FIX | minor | Key correct. Trap says 'three different explanations' but the stem gives no number. Also a near-duplicate of m2-q04 (third iteration in a row, differing explanations, find the cause) - acceptable as an interleaved R05 item, flagged for awareness. |
| Modules 2–3 | m3-q13 | PASS |  |  |
| Modules 2–3 | m3-q14 | PASS |  |  |
| Modules 4–5 | m4-card-1 | PASS |  |  |
| Modules 4–5 | m4-card-2 | PASS |  |  |
| Modules 4–5 | m4-card-3 | PASS |  |  |
| Modules 4–5 | m4-card-4 | PASS |  |  |
| Modules 4–5 | m4-card-5 | FIX | minor | Conflict ladder says 'Climb one rung at a time ... Do not skip one', but its own last rung (safety/legal emergency) is reached directly, as R12 and the Code 2.2.1 require. Overstated absolute. |
| Modules 4–5 | m4-worked-1 | PASS |  |  |
| Modules 4–5 | m4-q01 | FIX | minor | Key correct. Tag: a breach of the working agreement is ECO People 2 ('manage and rectify ground rule violations'), as its pair m4-q03 is already tagged; People 3 is weaker. |
| Modules 4–5 | m4-q02 | PASS |  |  |
| Modules 4–5 | m4-q03 | FIX | minor | Key correct and stem carries all deciding facts. Trap miscounts: coaching happened three times, so the temptation is a fourth time, not a fifth. |
| Modules 4–5 | m4-q04 | PASS |  |  |
| Modules 4–5 | m4-q05 | PASS |  |  |
| Modules 4–5 | m4-q06 | PASS |  |  |
| Modules 4–5 | m4-q07 | PASS |  |  |
| Modules 4–5 | m4-q08 | FIX | minor | Key is the best option, but the 'why' of the sponsor distractor relies on 'the project manager has not yet spoken to the unit', which the stem does not say. State it in the stem so escalation is clearly premature. |
| Modules 4–5 | m4-q09 | PASS |  |  |
| Modules 4–5 | m4-q10 | PASS |  |  |
| Modules 4–5 | m4-q11 | PASS |  |  |
| Modules 4–5 | m4-q12 | PASS |  |  |
| Modules 4–5 | m4-q13 | PASS |  |  |
| Modules 4–5 | m4-q14 | FIX | minor | Key correct (assess before submitting; order is instructor sequence, CHECK in rulebook). Tag: scenario is a change request against a baseline with a CCB -> Business Environment 3 fits better than People 6. Same decision point as m5-q01 (intended interleave). |
| Modules 4–5 | m5-card-1 | PASS |  |  |
| Modules 4–5 | m5-card-2 | PASS |  |  |
| Modules 4–5 | m5-card-3 | PASS |  |  |
| Modules 4–5 | m5-card-4 | PASS |  |  |
| Modules 4–5 | m5-card-5 | PASS |  |  |
| Modules 4–5 | m5-worked-1 | PASS |  |  |
| Modules 4–5 | m5-q01 | PASS |  |  |
| Modules 4–5 | m5-q02 | PASS |  |  |
| Modules 4–5 | m5-q03 | PASS |  |  |
| Modules 4–5 | m5-q04 | PASS |  |  |
| Modules 4–5 | m5-q05 | PASS |  |  |
| Modules 4–5 | m5-q06 | PASS |  |  |
| Modules 4–5 | m5-q07 | PASS |  |  |
| Modules 4–5 | m5-q08 | PASS |  |  |
| Modules 4–5 | m5-q09 | PASS |  |  |
| Modules 4–5 | m5-q10 | PASS |  |  |
| Modules 4–5 | m5-q11 | PASS |  |  |
| Modules 4–5 | m5-q12 | PASS |  |  |
| Modules 4–5 | m5-q13 | FIX | minor | Key correct, but the item is a near-duplicate of m4-q12 (ten-day late delivery, unchecked schedule, express-delivery and 'ten days later' distractors, same key). The hybrid angle is carried only by one distractor. |
| Modules 4–5 | m5-q14 | PASS |  |  |
| Modules 6–7 | m6-card-1 | PASS |  |  |
| Modules 6–7 | m6-card-2 | PASS |  |  |
| Modules 6–7 | m6-card-3 | PASS |  |  |
| Modules 6–7 | m6-card-4 | PASS |  |  |
| Modules 6–7 | m6-card-5 | PASS |  |  |
| Modules 6–7 | m6-card-6 | PASS |  |  |
| Modules 6–7 | m6-worked-1 | PASS |  |  |
| Modules 6–7 | m6-worked-2 | PASS |  |  |
| Modules 6–7 | m6-q01 | PASS |  |  |
| Modules 6–7 | m6-q02 | PASS |  |  |
| Modules 6–7 | m6-q03 | PASS |  |  |
| Modules 6–7 | m6-q04 | PASS |  |  |
| Modules 6–7 | m6-q05 | PASS |  |  |
| Modules 6–7 | m6-q06 | PASS |  |  |
| Modules 6–7 | m6-q07 | FIX | minor | Key correct (no training, first agile project -> assess readiness, train). Trap overstates: 'mostly learns that the new way does not work' is an unsupported generalisation. Key is the only two-part option (tolerable). |
| Modules 6–7 | m6-q08 | PASS |  |  |
| Modules 6–7 | m6-q09 | PASS |  |  |
| Modules 6–7 | m6-q10 | PASS |  |  |
| Modules 6–7 | m6-q11 | PASS |  |  |
| Modules 6–7 | m6-q12 | PASS |  |  |
| Modules 6–7 | m6-q13 | PASS |  |  |
| Modules 6–7 | m6-q14 | PASS |  |  |
| Modules 6–7 | m7-card-1 | PASS |  |  |
| Modules 6–7 | m7-card-2 | FIX | minor | 'Unforeseen cost: management reserve' is looser than the Lexicon: management reserve is for unforeseen work that is within project scope. Out-of-scope work needs a change request. |
| Modules 6–7 | m7-card-3 | PASS |  |  |
| Modules 6–7 | m7-card-4 | PASS |  |  |
| Modules 6–7 | m7-card-5 | PASS |  |  |
| Modules 6–7 | m7-worked-1 | PASS |  |  |
| Modules 6–7 | m7-q01 | PASS |  |  |
| Modules 6–7 | m7-q02 | FIX | minor | Key correct, but 'due to ship in two weeks' lets a candidate argue for re-assessing (the strike may end before shipment), and the trap says the shipment 'does not have' days although the stem gives two weeks. Tighten the stem. |
| Modules 6–7 | m7-q03 | PASS |  |  |
| Modules 6–7 | m7-q04 | PASS |  |  |
| Modules 6–7 | m7-q05 | PASS |  |  |
| Modules 6–7 | m7-q06 | PASS |  |  |
| Modules 6–7 | m7-q07 | PASS |  |  |
| Modules 6–7 | m7-q08 | PASS |  |  |
| Modules 6–7 | m7-q09 | FIX | minor | Key correct. Case text says 'monthly phase-gate reporting': phase gates are not a monthly report; wording conflates two things. |
| Modules 6–7 | m7-q10 | FIX | minor | Key correct. Same case-text wording issue as m7-q09 (case text must stay identical on both). |
| Modules 6–7 | m7-q11 | PASS |  |  |
| Modules 6–7 | m7-q12 | FIX | minor | Key is best, but the explanation relies on 'no conversation has yet taken place', which the stem does not state; and the exception misquotes the rulebook ('repeated breaches are addressed privately first' vs R10: first conversation private, repeated breaches after coaching go to the organisation's process). |
| Modules 6–7 | m7-q13 | FIX | minor | Key correct. Near-duplicate of m6-q04 (same structure, same four option types) and the trap's second sentence is almost word-for-word the same; reword the trap so the two items do not echo each other. |
| Modules 6–7 | m7-q14 | PASS |  |  |
| Module 8 + review pool A | m8-card-1 | PASS |  |  |
| Module 8 + review pool A | m8-card-2 | PASS |  |  |
| Module 8 + review pool A | m8-card-3 | PASS |  |  |
| Module 8 + review pool A | m8-card-4 | PASS |  |  |
| Module 8 + review pool A | m8-card-5 | PASS |  |  |
| Module 8 + review pool A | m8-worked-1 | FIX | minor | Key is correct (permit condition in force; refuse the illegal part, offer compliant alternative). The 'Approach' step lists 'sponsor' as a predictive signal, which contradicts R02 ('a sponsor exists in every approach') and rv-a-04. |
| Module 8 + review pool A | m8-q01 | PASS |  |  |
| Module 8 + review pool A | m8-q02 | PASS |  |  |
| Module 8 + review pool A | m8-q03 | PASS |  |  |
| Module 8 + review pool A | m8-q04 | PASS |  |  |
| Module 8 + review pool A | m8-q05 | PASS |  |  |
| Module 8 + review pool A | m8-q06 | PASS |  |  |
| Module 8 + review pool A | m8-q07 | FIX | minor | Key correct (draft rule = risk; ECO BE 5/BE 8). The keyed option introduces 'the plant's designer', a party not established in the case (the case names only the contractor). |
| Module 8 + review pool A | m8-q08 | PASS |  |  |
| Module 8 + review pool A | m8-q09 | PASS |  |  |
| Module 8 + review pool A | m8-q10 | PASS |  |  |
| Module 8 + review pool A | m8-q11 | FIX | minor | Key correct (Code 4.3.1/4.3.2, appearance of conflict). Distractor 'Obtain the sister's written confirmation' does not say confirmation of what. Note: this question is not referenced in module_m8 practice/interleaved (same pattern in m3-m7, so presumably intentional). |
| Module 8 + review pool A | m8-q12 | PASS |  |  |
| Module 8 + review pool A | m8-q13 | PASS |  |  |
| Module 8 + review pool A | m8-q14 | PASS |  |  |
| Module 8 + review pool A | rv-a-01 | PASS |  |  |
| Module 8 + review pool A | rv-a-02 | PASS |  |  |
| Module 8 + review pool A | rv-a-03 | PASS |  |  |
| Module 8 + review pool A | rv-a-04 | PASS |  |  |
| Module 8 + review pool A | rv-a-05 | FIX | minor | Key correct (Code 4.3.1/4.3.2). Near-duplicate of m8-q11 in this batch: relative is sales director at a bidder, PM on the selection panel, same key. Suggest varying the conflict. |
| Module 8 + review pool A | rv-a-06 | PASS |  |  |
| Module 8 + review pool A | rv-a-07 | PASS |  |  |
| Module 8 + review pool A | rv-a-08 | PASS |  |  |
| Module 8 + review pool A | rv-a-09 | PASS |  |  |
| Module 8 + review pool A | rv-a-10 | PASS |  |  |
| Module 8 + review pool A | rv-a-11 | PASS |  |  |
| Module 8 + review pool A | rv-a-12 | FIX | minor | Key correct. Tag People 6 is a real task but the scenario is a scope-change request under a CCB: Business Environment 3 (manage and control changes) fits better. |
| Module 8 + review pool A | rv-a-13 | PASS |  |  |
| Module 8 + review pool A | rv-a-14 | PASS |  |  |
| Module 8 + review pool A | rv-a-15 | FIX | minor | Key correct. Near-duplicate of m8-q14 in this batch: both are 'rock found, approved response funded from contingency reserve', same key and same distractor set. Suggest a different risk. |
| Module 8 + review pool A | rv-a-16 | FIX | minor | Key direction correct (unidentified event, funds exceed PM authority, sponsor decides). But the keyed option names 'management reserve' while the stem never mentions one and speaks of 'funds beyond the budget'; under the Lexicon management reserve is part of the project budget, outside the cost baseline. Align stem wording. |
| Module 8 + review pool A | rv-a-17 | PASS |  |  |
| Module 8 + review pool A | rv-a-18 | PASS |  |  |
| Module 8 + review pool A | rv-a-19 | PASS |  |  |
| Module 8 + review pool A | rv-a-20 | PASS |  |  |
| Module 8 + review pool A | rv-a-21 | PASS |  |  |
| Module 8 + review pool A | rv-a-22 | FIX | substantive | Key (fast-track the second fix and joinery) only recovers the delay if those two activities lie on the critical path; the stem says only that they 'could be done in parallel'. Add the fact. Flip against rv-a-21 is otherwise justified. |
| Module 8 + review pool A | rv-a-23 | PASS |  |  |
| Module 8 + review pool A | rv-a-24 | PASS |  |  |
| Module 8 + review pool A | rv-a-25 | PASS |  |  |
| Module 8 + review pool A | rv-a-26 | PASS |  |  |
| Module 8 + review pool A | rv-a-27 | PASS |  |  |
| Module 8 + review pool A | rv-a-28 | PASS |  |  |
| Module 8 + review pool A | rv-a-29 | PASS |  |  |
| Review pool B | rv-b-01 | FIX | minor | Tag: scenario is a change request against a baseline; ECO Business Environment 3 (manage and control changes) fits better than Process 2 and matches the sibling item rv-b-02. Key and explanations are sound. |
| Review pool B | rv-b-02 | PASS |  |  |
| Review pool B | rv-b-03 | PASS |  |  |
| Review pool B | rv-b-04 | PASS |  |  |
| Review pool B | rv-b-05 | PASS |  |  |
| Review pool B | rv-b-06 | PASS |  |  |
| Review pool B | rv-b-07 | PASS |  |  |
| Review pool B | rv-b-08 | PASS |  |  |
| Review pool B | rv-b-09 | PASS |  |  |
| Review pool B | rv-b-10 | PASS |  |  |
| Review pool B | rv-b-11 | PASS |  |  |
| Review pool B | rv-b-12 | PASS |  |  |
| Review pool B | rv-b-13 | FIX | minor | Approach tag 'hybrid' is not supported by the stem: baselined design, validation, no adaptive component. Should be 'predictive'. Key (mock-up before design freeze) is sound. |
| Review pool B | rv-b-14 | PASS |  |  |
| Review pool B | rv-b-15 | FIX | minor | Key is the best option, but the stem never says the sensors would be added to the contractor's baselined scope (only that they are 'not in' it), and no impact assessment is stated although rv-b-01 teaches that a request is not submitted before assessment. Tighten the stem so the key follows from stated facts. |
| Review pool B | rv-b-16 | PASS |  |  |
| Review pool B | rv-b-17 | PASS |  |  |
| Review pool B | rv-b-18 | FIX | minor | 'Why' of the management-reserve distractor says management reserve is 'for work outside the plan'; Lexicon v5: outside the baseline, for unforeseen in-scope work. Wording could be read as out-of-scope work. |
| Review pool B | rv-b-19 | PASS |  |  |
| Review pool B | rv-b-20 | PASS |  |  |
| Review pool B | rv-b-21 | PASS |  |  |
| Review pool B | rv-b-22 | PASS |  |  |
| Review pool B | rv-b-23 | PASS |  |  |
| Review pool B | rv-b-24 | PASS |  |  |
| Review pool B | rv-b-25 | PASS |  |  |
| Review pool B | rv-b-26 | PASS |  |  |
| Review pool B | rv-b-27 | PASS |  |  |
| Review pool B | rv-b-28 | PASS |  |  |
| Review pool B | rv-b-29 | FIX | minor | 'Why' of 'disclose and continue to chair' overstates: Code 4.3.2 requires refraining until disclosure is made, a mitigation plan is approved and stakeholders consent, not unconditionally. Key is correct. |
| Review pool B | rv-b-30 | PASS |  |  |
| Review pool B | rv-b-31 | PASS |  |  |
| Final exam | fx-01 | PASS |  |  |
| Final exam | fx-02 | PASS |  |  |
| Final exam | fx-03 | PASS |  |  |
| Final exam | fx-04 | FIX | minor | Key (stop the affected work; report under the safety procedure) is sound. Trap overstates: 'the one stop PMI expects without analysis' attributes to PMI a rule no PMI document read states (research marks it CHECK) and ignores the legal-breach case. |
| Final exam | fx-05 | PASS |  |  |
| Final exam | fx-06 | PASS |  |  |
| Final exam | fx-07 | PASS |  |  |
| Final exam | fx-08 | PASS |  |  |
| Final exam | fx-09 | PASS |  |  |
| Final exam | fx-10 | PASS |  |  |
| Final exam | fx-11 | PASS |  |  |
| Final exam | fx-12 | PASS |  |  |
| Final exam | fx-13 | PASS |  |  |
| Final exam | fx-14 | PASS |  |  |
| Final exam | fx-15 | PASS |  |  |
| Final exam | fx-16 | PASS |  |  |
| Final exam | fx-17 | PASS |  |  |
| Final exam | fx-18 | PASS |  |  |
| Final exam | fx-19 | PASS |  |  |
| Final exam | fx-20 | PASS |  |  |
| Final exam | fx-21 | PASS |  |  |
| Final exam | fx-22 | PASS |  |  |
| Final exam | fx-23 | PASS |  |  |
| Final exam | fx-24 | PASS |  |  |
| Final exam | fx-25 | PASS |  |  |
| Final exam | fx-26 | PASS |  |  |
| Final exam | fx-27 | FIX | minor | Keys are right (ECO People 7: identify critical knowledge, foster transfer). One keyed option is the longest of the five (74 characters vs 65-68), against the authoring standard. |
| Final exam | fx-28 | PASS |  |  |
| Final exam | fx-29 | PASS |  |  |
| Final exam | fx-30 | PASS |  |  |
| Final exam | fx-31 | PASS |  |  |
| Final exam | fx-32 | PASS |  |  |
| Final exam | fx-33 | FIX | minor | Key (fast track under a fixed budget) is the best option, but the stem never says the two overlappable activities are on the critical path, which the key needs for the overlap to recover the delay. One phrase fixes it. No other option becomes defensible, hence minor. |
| Final exam | fx-34 | PASS |  |  |
| Final exam | fx-35 | FIX | minor | Keys are right (ECO BE 7). Trap says the application is 'finished and accepted' although the stem only says delivered, and refers to 'the rulebook', which is app-internal and not a PMI source. |
| Final exam | fx-36 | PASS |  |  |
| Final exam | fx-37 | PASS |  |  |
| Final exam | fx-38 | FIX | minor | Key correct (ECO BE 6 'utilize lessons learned'; Process 8 'use benchmarks and historical data'). The 'why' of one distractor says 'The team says it lacks this experience'; the stem states it as fact, the team says nothing. |
| Final exam | fx-39 | PASS |  |  |
| Final exam | fx-40 | PASS |  |  |

## Re-audit of changed items

| Item | Verdict | Note |
|---|---|---|
| m2-q04 | PASS | First finding resolved (trap now says 'different explanations', matching the stem). Key stands: recurring problem, cause disputed, retrospective tomorrow; each distractor resources one guess or hides the symptom. Note: m1-q11, m2-q04 and m3-q12 now share one skeleton (see m1-q11). |
| m2-q05 | PASS | Resolved ('The drafts are not sent…'). Key stands: unchecked claim, nothing leaves for days; rollback and backlog fix both presuppose a cause. Key is 1 character longer than the next option: negligible. |
| m2-q08 | PASS | Resolved: Business Environment 2 fits an ongoing data-protection breach. Key stands (containment before analysis is stated as the R04/R24 exception and the stem says the breach is in progress). 'Investigate first' argued and rejected: exposure continues meanwhile. |
| m3-q02 | PASS | Resolved: 'why' now says beyond the contingency reserve and that the sponsor releases management reserve (Lexicon-consistent; governance fact is in the stem). Key stands; analysis done, unidentified event. |
| m3-q10 | PASS | Resolved: 'beyond the contingency reserve'. Key stands (case text gives the sponsor control of management reserve; overlap excluded by the stem). |
| m3-q12 | PASS | Resolved (trap no longer counts explanations). Key stands. Still the same pattern as m2-q04 and m1-q11; acceptable as interleaved R05 practice. |
| m4-card-5 | PASS | Resolved: title 'Start on the lowest rung that fits' and body allow a direct jump for a safety or legal emergency; no absolute left. Ranking of techniques remains secondary-source teaching (R12 already carries CHECK). |
| m4-q01 | PASS | Resolved: People 2 ('manage and rectify ground rule violations') fits and matches the pair m4-q03. Key stands; first breach -> private conversation. |
| m4-q03 | PASS | Resolved: three coachings in the stem, trap says 'a fourth time'. Key stands; the organisation's procedure is stated in the stem. Flip against m4-q01 is justified by 'four times, coached three times'. |
| m4-q08 | PASS | Resolved: stem now states nobody has followed the request up, so the sponsor option's 'why' rests on a stated fact and escalation is premature. Hotspot breaks a security control; waiting is passive. Key stands. |
| m4-q14 | PASS | Resolved: Business Environment 3 fits. Key stands. Same skeleton as rv-a-12 and rv-b-01 (reflex refuse / reflex accept / request before impact / assess); acceptable as spaced practice of R06/R13. The order 'assess before request' is the R13 CHECK already recorded. |
| m5-q13 | PASS | Rewritten scenario checked in full. Distractors argued: (1) announcing +3 weeks is premature because float is unknown and the stem says nobody has examined it; (2) a second crew is crashing before knowing whether the task is critical and spends money with no stated funds; (4) the task is in the baselined installation, so backlog reordering cannot recover it. Key (check float) is the only assess-first option and is not the longest (62 vs 61-64). Hybrid identifiable; governance matches the component. Process 8 fits. Skeleton still resembles m4-q12 (late supplier, float unchecked), but industry, magnitude, two distractor types and the hybrid discrimination now differ: acceptable. |
| m6-q07 | PASS | Resolved: trap now 'can easily conclude'. Key stands on ECO BE 7 (assess, determine actions) and the stated facts (no training, team unsure). 'Start and coach' argued: defensible in practice, but the stem gives no preparation at all and R19 has no exception for it. Train-before-first-sprint rests on the Agile Practice Guide (R19 CHECK already recorded). |
| m7-card-2 | PASS | Resolved: 'Unforeseen work within scope: management reserve, which management must release' matches the Lexicon. |
| m7-q02 | PASS | Resolved: 'ready to ship this week' removes the re-assess argument and the trap matches the stem. Key stands (identified risk occurred, approved funded response). Key is a two-part action but not the longest. |
| m7-q09 | PASS | Resolved: 'phase gates and monthly status reports'. Case text identical on m7-q09 and m7-q10. Key stands (register and analyse before updating plans). |
| m7-q10 | PASS | Resolved (same case text). Key stands: tailor communication in conversation; other options add more of a channel that fails or guess at a solution. |
| m7-q12 | PASS | Resolved: stem states nobody has raised it with the developer; exception now matches R10. Key stands; line-manager option is premature on the stated facts. |
| m7-q13 | PASS | Resolved: trap reworded, no longer echoes m6-q04. Key stands (two workshops failed, technicians available on site). |
| m8-worked-1 | PASS | Resolved: Approach step now names only the baselined schedule as the predictive signal. Key stands (permit condition in force; steering committee cannot waive it). |
| m8-q07 | PASS | Resolved: key names the plant contractor, who is established in the case. Key stands (draft rule = risk; BE 5 / BE 8). |
| m8-q11 | PASS | Resolved: distractor now says what is confirmed. Key stands (Code 4.3.1, 4.3.2 and the appearance comment). Same answer pattern as rv-a-05 and rv-b-29; scenarios and distractors now differ. |
| rv-a-05 | PASS | Rewritten scenario checked in full. Distractors argued: (1) 'assess whether it could influence' makes the conflicted person the judge and delays disclosure, against Code 4.3.1 (proactive, full disclosure of real or potential conflicts); (3) selling the shares removes nothing from the past and discloses nothing; (4) partial abstention still ranks the tenderer against rivals and discloses nothing. Key matches 4.3.1/4.3.2: no mitigation plan or consent is stated, so withdrawing is required. 8% spouse shareholding is a clear financial interest. No longer a duplicate of m8-q11. Notes: key is the only two-part option (not the longest, 71 vs 66-75); rv-b-29 has the same answer pattern with a different interest and a finer distractor. |
| rv-a-12 | PASS | Resolved: Business Environment 3. Key stands. |
| rv-a-15 | PASS | Rewritten scenario checked in full. Every fact the key needs is in the stem: risk identified, response approved, funded from contingency the project manager may use, cost below the amount set aside. Distractors argued: sponsor approval is unnecessary on those facts; halting until the next risk review waits when a decision already exists; logging and monitoring is right as a record but leaves the approved response unexecuted. Key is the shortest option. No longer shares the distractor set of m8-q14. Flip against rv-a-16 (identified and funded vs never identified and beyond the baseline) is justified. |
| rv-a-16 | PASS | Resolved: stem now speaks of funds remaining in the cost baseline and a management reserve released by the sponsor under the charter, so the key's 'management reserve' is established and Lexicon-consistent; explanations aligned. 'Contingency held for other risks' argued and rejected (leaves those risks unfunded and, per the stem, does not cover the cost). |
| rv-a-22 | PASS | First finding (substantive) resolved: stem now states that second fix and joinery follow window installation on the critical path and that overlapping them recovers the four days. Distractors argued: overtime needs money and the stem fixes the budget with no reserve; 'within float' contradicts the critical-path fact; accepting the delay gives up while a cost-free recovery is stated. Options are of equal length. Flip against rv-a-21 (ten days of float) is justified. Notes: the stem now nearly states the solution, which is the price of putting the fact in; 'adds risk and rework' in the exception is the R09 CHECK already recorded. |
| rv-b-01 | PASS | Resolved: Business Environment 3. Key stands; stem states nobody has looked at the impact. |
| rv-b-13 | FIX | Approach tag resolved (predictive). New minor finding on the item as it stands: the stem says the line 'follows a baselined design' and two sentences later 'The design is not yet final'. A baselined design is an approved one, so the two statements conflict, and the key ('before the design is final') depends on the second. Key itself is sound. |
| rv-b-15 | PASS | Resolved: stem states the sensors would be added to the contractor's scope and that the impact is assessed; question asks 'next'. Key stands; backlog option cannot alter a fixed-price baseline. Flip in pair P-rv-b-2 rests on that stated fact. |
| rv-b-18 | PASS | Resolved: 'why' now 'unforeseen work that was never identified as a risk'. Key stands. |
| rv-b-29 | PASS | Resolved: 'why' of 'disclose and continue' now reflects Code 4.3.2 (refrain unless a mitigation plan is approved and stakeholders consent). No consent is stated, so the key is the only compliant option. |
| fx-04 | PASS | Resolved: trap no longer attributes a rule to PMI. Keys stand (stop the affected work; report under the safety procedure). |
| fx-27 | PASS | Resolved: keyed option is now 63 characters, the shortest of five. Keys stand (ECO People 7). |
| fx-33 | PASS | Resolved: stem states the two overlappable activities are critical. Key stands under the fixed grant; key is a two-part action but equal in length to the first distractor. |
| fx-35 | PASS | Resolved: trap says 'delivered' and no longer cites the rulebook. Keys stand (ECO BE 7). |
| fx-38 | PASS | Resolved: 'why' now 'Nobody on the team has built one'. Key stands. |
| m0-card-1 | PASS | Resolved: 'typical' question, 'Most items ask you to choose an action', other formats named. Weights and 40/60 split match the ECO. |
| m0-worked-1 | PASS | Resolved: the change control board is in the stem; option B now refuses, so its elimination reason is true and it is not defensible; Approach step cites only stated facts. Option letters in the steps are acceptable in a worked example shown in fixed order. |
| m1-card-2 | PASS | Resolved: 'Best' is now a comparison on what the stem emphasises with 'usually'; 'Not / avoid / least' no longer says three options. No overstatement left. |
| m1-worked-1 | PASS | Resolved: stem states the dashboard is in-house and outside the contract, names the product owner and says the feature is 'not yet in the backlog'; last step relies on the stated fact. Change-request option is not defensible on those facts. |
| m0-q02 | PASS | Resolved: key is 63 characters, the shortest; the change-request 'why' no longer generalises. Key stands (Scrum Guide: the product owner orders the backlog). |
| m1-q03 | FIX | Trap resolved (no false absolute). New minor finding: the keyed option names a change control board, but the stem gives only 'a predictive approach' with no baseline and no board. The same flaw was corrected in the Module 0 worked example. No other option becomes defensible (a change request for decision is the next step whoever decides), so minor. |
| m1-q04 | PASS | Passed before; changed since (stem now says the plan is baselined, the dispute surfaced this week and the decision is due next month; fourth option replaced). Approach is now identifiable and forcing is clearly the one action to avoid: time is available and nothing has been tried. The other three are collaborative. Negative stems are rare on the exam; one is acceptable for R01. |
| m1-q06 | PASS | Both findings resolved: the product owner is in the stem; key is 68 characters against 63-67. Key stands; flip against m1-q05 (baseline vs backlog) is justified. |
| m1-q11 | FIX | Substantive finding resolved: explanations now differ, so acting on one is a guess; 'hearsay' and 'every agile team' are gone. New minor findings: (1) the stem now names the retrospective ('The retrospective is tomorrow'), so the 'exception' field, which says a retrospective can be the answer even when the stem does not name it, no longer applies to this item and the R03 tag is left without support; (2) the rewrite makes the item a near-duplicate of m2-q04 (three misses in a row, differing explanations, retrospective tomorrow, same key wording) and of m3-q12. |
| R05 | PASS | Resolved: status 'refines'; note limits the ECO support to People 1 and People 2 and marks 'prevention over inspection' CHECK. |
| R06 | PASS | Resolved: title 'Don't refuse or accept a request by reflex'; no absolute contradicted by the exceptions. |
| R07 | PASS | Resolved: note says PMI material 'supports the limit' and marks the heuristic and sponsor approval of charter changes as inference (CHECK); 'tolerance' removed, 'threshold' kept. |
| R13 | PASS | Resolved: status 'refines'; note states that 'assess before the request' is the instructors' order, not found in a document read (CHECK). Old process name is mentioned only to say it is not used. |
| R18 | PASS | Resolved: status 'refines (inference)'; the unsupported sentence about the ECO is replaced by what the ECO and Lexicon say. |
| PRE | FIX | First finding largely resolved: the text no longer says the sources agree and now states that PMI's page uses shorter forms and that exact titles are unconfirmed. Residual: 'two of them give the same six full principle titles' cannot be traced; research/PMI_RESEARCH.md names one source (brainbok) for the full titles. Also performance-domain names come from a PMI page excerpt plus secondary sources, not only secondary sources. |
