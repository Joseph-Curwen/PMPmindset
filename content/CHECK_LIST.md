# CHECK list — what could not be verified against PMI's own text

Nothing in this app quotes or cites a PMBOK Guide section or page, because **the PMBOK Guide 8th edition and the Agile Practice Guide could not be read** during the build (they are paid documents and were not among the source files). What was read and used as the yardstick: the 2026 Examination Content Outline (ECO), the PMI Code of Ethics and Professional Conduct, the PMI Lexicon v5.0 and the Scrum Guide 2020. Details and links are in `research/PMI_RESEARCH.md`.

Every item below is marked `"CHECK"` in the content JSON. If you own the PMBOK Guide 8th edition, these are the things worth confirming.

## 1. PMBOK 8 references (all 25 rules, all 211 questions)

| What | Where it is used | Status |
|---|---|---|
| Any PMBOK 8 section or page number | Not used anywhere. Every question has `"pmbok8": "CHECK"`. | Not cited at all, on purpose |
| Names of the seven performance domains (Governance, Scope, Schedule, Finance, Stakeholders, Resources, Risk) | `pmbok8` field of rules R04, R06–R10, R12–R16, R20–R22 | From an excerpt of PMI's web page and secondary sources that agree; not read in the Guide itself |
| Titles of the six principles (e.g. "Focus on Value", "Be an Accountable Leader", "Build an Empowered Culture", "Embed Quality Into Processes and Deliverables", "Adopt a Holistic View", "Integrate Sustainability Within All Project Areas") | `pmbok8` field of rules R05, R07, R10, R11, R17, R23–R25 | Full titles from one secondary source; PMI's own web page uses shorter forms for some, so exact titles are unconfirmed |
| Process names reported for PMBOK 8 ("Assess and Implement Changes", "Close Project or Phase", "Manage Project Knowledge") | `pmbok8` field of rules R13, R15, R21 | Secondary source only |
| Whether PMBOK 8 itself still uses the term "change control board" | R13 and questions that mention a change control board | The term is in the PMI Lexicon v5.0; its use in PMBOK 8 is unconfirmed |

## 2. Rules whose substance rests on documents that were not read

These rules are standard exam-preparation teaching and agree with the 2026 ECO as far as it goes, but the precise position comes from instructors or from older PMI publications.

| Rule | What is unverified |
|---|---|
| R07 Own the problem; escalate what exceeds your authority | "Act within your authority first" is an inference from the ECO and Lexicon; that the sponsor approves charter changes is general PMI background, not confirmed in a document read |
| R08 Act now; don't wait, don't stop | The literal instruction "stop work when safety is at risk" is not in any document read. The Code of Ethics puts public health and safety first; the stop-work step is the usual exam guidance |
| R09 Critical path first; fast-track before crashing | Definitions are from the Lexicon. The preference "try fast-tracking before crashing because it costs nothing" is instructor guidance, not a PMI statement |
| R12 Conflict: collaborate first | The ECO asks for an agreed resolution strategy. The ranking of techniques (collaborate/problem-solve first, force last) comes from older PMBOK editions and instructors |
| R13 Predictive change: impact, request, decision, then update | The change control process itself is confirmed. The order "assess the impact before raising the change request" is prep-provider doctrine; older PMBOK text places impact analysis inside change control |
| R16 Agile changes go to the backlog through the product owner | Based on the Scrum Guide 2020 (not a PMI document). The Agile Practice Guide's wording on mid-iteration change was not read |
| R18 Hybrid: the governance follows the part of the work | Marked as an inference from the ECO's treatment of hybrid; no document read states it as a rule |
| R19 Move to agile gradually | "Pilot first, no big bang" is Agile Practice Guide teaching as reported by instructors; the guide was not read |
| R10 Servant leadership | ECO People tasks confirm the behaviour; the Agile Practice Guide's list of servant-leader duties was not read |
| R24 Compliance, ethics and safety | The Code has no rule on gifts (the word does not appear). "Follow the organisation's gift policy; refuse anything that looks like a bribe" is derived from the Code's bribery and conflict-of-interest clauses |

## 3. Rules that are not PMI statements at all

R01 (read the last sentence first) and R03 (elimination tricks) are test-taking heuristics from instructors. The app presents them as tie-breakers, never as PMI rules.

## 4. Exam facts

| Fact | Status |
|---|---|
| 180 questions, 240 minutes; People 33% / Process 41% / Business Environment 26%; about 40% predictive and 60% agile or hybrid; 26 tasks | Verified in the 2026 ECO |
| Position of the two breaks in the new exam | Not stated in the 2026 ECO — not taught in the app |
| Pass mark | PMI does not publish one. The app's "aim for 75% or more" is instructor advice and is labelled as such |
| Exam fee, pilot arrangements | Not verified — not mentioned in the app |

## 5. Source notes that the auditors could not cross-check

Rule entries name the instructor material they come from (two video transcripts, the personal notes PDF and two purchased study-note PDFs). The transcripts were spot-checked by the auditors against the digests in `research/`. The PDFs are not in this repository (copyright), so auditors could not re-check references to them.
