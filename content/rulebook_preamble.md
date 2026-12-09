# PMP Mindset Rulebook

*Generated from `content/rules.json` by `scripts/build-rulebook.mjs`. Edit the JSON (rules) or `content/rulebook_preamble.md` (this text), not this file.*

## Limits of verification — read this first

| Source | Status |
|---|---|
| **2026 PMP Examination Content Outline** (pmi.org, "July 2026 PMP Certification Exam Update", revised 11 August 2026) | Read in full. Domain weights and task numbers in this rulebook are taken from it. |
| **PMI Code of Ethics and Professional Conduct** (2025 edition) | Read in full. |
| **PMI Lexicon of Project Management Terms v5.0** (January 2026) | Read in full; used to confirm that terms are current PMI vocabulary. |
| **Scrum Guide 2020** | Read in full. Not a PMI document. |
| **PMBOK Guide, 8th edition** | **Not read** (paid publication, not supplied). Performance-domain names come from an excerpt of PMI's web page and from secondary sources that agree. Full principle titles come from a secondary source; PMI's own web page uses shorter forms for some, so exact titles are unconfirmed. Every PMBOK 8 reference is therefore marked **CHECK**. No section or page numbers are cited anywhere. |
| **Agile Practice Guide** | **Not read.** Positions attributed to it are marked CHECK. |
| Instructor sources: transcript 1 (Rahman, "T1"), transcript 2 (Ramdayal, "T2"), the owner's compiled notes ("notes"), and a purchased 2026 study guide used only for cross-checking | Read. Paraphrased, never copied. Digests are in `research/`. |

Order of authority used for every rule: PMI documents → instructor sources → other instructors. Full research notes with URLs: `research/PMI_RESEARCH.md`.

**2026 ECO facts used throughout:** People 33%, Process 41%, Business Environment 26%; about 40% predictive and 60% agile/hybrid; 26 tasks (People 1–8, Process 1–10, Business Environment 1–8).

## Terminology converted to current usage

| Instructor / older term | Used in this app | Why |
|---|---|---|
| "Perform Integrated Change Control" (process name) | "the change control process" | The 2026 ECO says "execute the change control process". The PMBOK 8 process is reportedly renamed "Assess and Implement Changes" (secondary source, CHECK). |
| Knowledge areas | not used | Dropped since PMBOK 7; PMBOK 8 groups processes by performance domain (secondary source). |
| Process groups | "focus areas" only where needed | Reported PMBOK 8 rename (secondary source, CHECK); the app avoids relying on it. |
| "Traditional / waterfall" | predictive | ECO wording. |
| "Agile" for everything iterative | adaptive/agile; Scrum terms only when the stem uses Scrum | ECO wording "adaptive/agile". |
| Risk tolerance | risk appetite / risk threshold | "Risk tolerance" is deprecated in the PMI Lexicon v5.0. |
| Cost management | finance (ECO task "Plan and manage finance") | ECO wording. |
| "Backlog grooming" | backlog refinement | Scrum Guide wording. |
| Change control board, issue log, lessons learned register, stakeholder engagement plan, management reserve, risk register, OPAs | kept | Current in the ECO and/or the January 2026 Lexicon. |

## Conflicts between sources and how they are resolved

1. **"Never go to the sponsor" vs "go to the sponsor when the issue exceeds PM authority."** Resolved (R07). The ECO requires escalation paths and thresholds; the Lexicon puts management reserve under management's control. Rule: solve what is yours; escalate what is not, with analysis and a recommendation. "Never go to the sponsor" survives only as a warning against handing your own job upward.
2. **"Never pause or stop the project" vs "stop work immediately for a safety problem."** Resolved (R08, R24). Safety and legal compliance override schedule (Code of Ethics 2.2.1, 2.3.1; ECO Business Environment Task 2). Stopping the *affected work* for safety is correct; pausing the project to avoid a decision is not. *CHECK: no PMI document read contains the literal sentence "stop work immediately".*
3. **"Never wait" vs "finish the sprint and gather feedback at the review."** Resolved (R08, R16, R17). Waiting inside a timebox or an agreed risk response is the process working; "wait and see" as a substitute for action is the wrong answer.
4. **"Prefer fast tracking over crashing" vs "accept extra cost before accepting delay."** Resolved (R09). PMI states no preference (Lexicon defines both only). The stem's fixed constraint decides: fixed budget → fast track or re-sequence; fixed date with funds → crash; nothing stated → analyse the critical path first. T2's "fix the budget before the schedule" is likewise not PMI doctrine.
5. **"Once a sprint starts, no changes" vs Scrum.** Resolved (R16) in favour of the Scrum Guide 2020: scope may be clarified and renegotiated with the Product Owner as long as the Sprint Goal is not endangered; only the Product Owner can cancel a sprint. *CHECK: the Agile Practice Guide's wording was not verified.*
6. **"May/might = risk; will/should/could = issue."** Resolved (R20). Neither transcript teaches this; it appears only in the compiled notes. "Could" expresses uncertainty and therefore usually signals a risk. The test is "has it happened?", not a keyword.
7. **"A junior should learn outside working hours."** Dropped (R10). Found only as T1's recollection of one exam item; no PMI support, and it conflicts with ECO People Tasks 3 and 7 (support the team, knowledge transfer). Related T1 claim "never pair a junior with a senior" is also dropped; T2 teaches the opposite (peer learning).
8. **"Force is best when customer interest is at stake."** Dropped as a rule (R12). Neither transcript teaches it. Forcing/directing is kept only as the emergency exception (safety, legal, a decision that cannot wait). *CHECK: the preference order of conflict techniques comes from secondary sources.*
9. **Test-taking tricks** ("always pick the analyse-first option", "eliminate only/always/never", "eliminate options that add information"). Kept as heuristics with stated failure cases (R03), never as laws. Both instructors break each of them in their own worked questions.
10. **"Never reject a change" (T2) vs change control boards that reject changes.** Resolved (R06): the PM never rejects *by reflex*; the outcome of a proper assessment may still be no.
11. **"Never fire or replace anyone" vs repeated misconduct.** Resolved (R10): coaching first; persistent violations follow the organisation's process.
12. **Unresolved / flagged:** none remain open as contradictions, but every item marked CHECK below depends on a document that was not available.

## Instructor statements corrected or not used

- Customer feedback happens at the **sprint review**, not the retrospective (T1 slip).
- "Only the Product Owner can add to the backlog" (T2): anyone may propose items; the Product Owner is accountable for the content and order.
- "Crashing is a fast-tracking technique" (T1 slip): they are different techniques.
- "The critical path carries the highest-risk activities" (T2): it has zero float; that is not the same thing.
- "Bottom-up gives a perfect estimate" (T2): more accurate, more effort; not perfect.
- "Sponsor in the stem means predictive" (T2): not reliable.
- Gift rules: the PMI Code of Ethics contains no gift rule; the app teaches "follow the organisation's policy; bribery is prohibited; disclose conflicts of interest".

---

## The rules
