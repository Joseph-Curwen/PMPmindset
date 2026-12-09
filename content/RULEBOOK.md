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

### R01 — Read the last sentence first

**Rule.** Read the final sentence of the stem before the scenario, because **FIRST**, **NEXT**, **SHOULD HAVE DONE**, **BEST** and **NOT** each ask for a different kind of answer.

**Trigger words.** first · next · should have done · best · not / least · most likely

**Exceptions (when it does NOT apply).**
- FIRST/NEXT does not mean 'analyse' if the stem says the analysis is **already done** — then the next step is the action that follows it.
- SHOULD HAVE DONE asks for prevention in the past (a plan, an agreement, an earlier check), not for a fix now.

**ECO 2026.** Exam technique (not an ECO task)

**PMBOK 8 concept.** n/a

**Instructor sources.** T1 method step 1; T2 #15; notes (McLachlan General 9)

**PMI material not a PMI statement.** Exam technique. Consistent with the question types described in the 2026 ECO; PMI publishes no answering method.

**Taught in.** Module 1: Decode the question before the options

### R02 — Name the approach before judging options

**Rule.** Decide whether the scenario is **predictive**, **agile** or **hybrid** before you look at the options, because the same problem is governed differently in each.

**Trigger words.** baseline · change control board · phase gate · sprint · backlog · product owner · iteration · increment · Kanban

**Exceptions (when it does NOT apply).**
- The industry does not decide the approach: a construction project can be agile in its design phase, and a software project can be predictive.
- A **sponsor** exists in every approach; the word alone does not mean predictive.
- If nothing in the stem signals an approach, the answer rests on general principles (assess, collaborate, own the problem).

**ECO 2026.** Process 1 (recommend a development approach); the ECO states about 40% predictive and 60% agile/hybrid items

**PMBOK 8 concept.** n/a

**Instructor sources.** T1 method step 2 and #12; notes (McLachlan General 14)

**PMI material confirms.** The 2026 ECO spreads predictive, adaptive/agile and hybrid approaches across all domains. Refinement: T2's 'sponsor means predictive' is dropped as unreliable.

**Taught in.** Module 1: Decode the question before the options

### R03 — Elimination tricks are tie-breakers, not laws

**Rule.** Use the instructors' elimination tricks only to break a tie **after** applying the rules, because each of them fails in a known minority of questions.

**Trigger words.** only · always · never · immediately · escalate · wait · new facts in an option

**Exceptions (when it does NOT apply).**
- 'Pick the analyse-first option' fails when the analysis is already done, when an approved plan or response exists, or in an emergency.
- 'Eliminate absolutes' fails for genuinely mandatory things: law, safety, ethics, an approved change control process.
- 'Eliminate options that add new facts' fails when the option names a normal artifact or meeting that any project has (risk register, backlog, retrospective).

**ECO 2026.** Exam technique (not an ECO task)

**PMBOK 8 concept.** n/a

**Instructor sources.** T1 #20, #21 and tricks; T2 #47–#50; notes (Important 4, 6, 7)

**PMI material not a PMI statement.** Instructor heuristics. Both instructors contradict their own absolutes in their worked questions, so they are taught here with their failure cases.

**Taught in.** Module 1: Decode the question before the options

### R04 — Assess before you act

**Rule.** When something new happens, first **understand it** — assess the impact, review the relevant information, talk to the people involved — and only then decide.

**Trigger words.** what should the PM do first · next · unexpected · a stakeholder claims · the team reports

**Exceptions (when it does NOT apply).**
- The stem says the impact is **already analysed** or the cause is known: move on to the action (submit the change request, execute the response, decide).
- An **approved plan or agreed response** already covers the event: follow it rather than re-analysing.
- **Immediate danger** to people or a legal breach: make it safe first, analyse afterwards.

**ECO 2026.** Business Environment 4 (evaluate the impact of impediments); Process 1 (collect and analyze data to make informed decisions)

**PMBOK 8 concept.** CHECK — Governance performance domain (name from secondary sources)

**Instructor sources.** T1 #1; T2 #15; notes (all instructors)

**PMI material refines.** The ECO's enablers repeatedly put 'identify/analyze/evaluate' before 'implement'. The instructors' claim that the assess option is right '100% of the time' is not PMI's; the exceptions above come from their own worked questions.

**Taught in.** Module 2: Assess before you act

### R05 — Find the root cause, not the symptom

**Rule.** For a recurring or unexplained problem, find the **root cause** with the people who do the work before choosing a fix.

**Trigger words.** keeps happening · again · defects · repeated · velocity dropped · misunderstanding

**Exceptions (when it does NOT apply).**
- If the cause is stated in the stem, do not investigate again — act on it.
- Root cause analysis explains problems; it is not the tool for choosing between new requests (that is impact assessment and prioritisation).

**ECO 2026.** People 1 (find the root cause of a misunderstanding); People 2 (identify conflict sources); Process 7 (continuous improvement)

**PMBOK 8 concept.** CHECK — 'Embed Quality Into Processes and Deliverables' principle (title from secondary sources)

**Instructor sources.** T1 #5; T2 #12; notes (Important 1, 8)

**PMI material refines.** Root cause appears as an ECO enabler (People Task 1; People Task 2 'identify conflict sources'). The instructors' 'prevention over inspection' is long-standing teaching that was not found in the documents read: CHECK.

**Taught in.** Module 2: Assess before you act

### R06 — Don't refuse or accept a request by reflex

**Rule.** Do not reject a request outright and do not simply agree to it: **assess** it, then route it through the right path for the approach.

**Trigger words.** customer requests · stakeholder insists · small change · it will only take an hour · new opportunity

**Exceptions (when it does NOT apply).**
- A request to do something **illegal, unsafe or unethical** is refused — explain why and offer a compliant alternative.
- After proper assessment the answer may be no (the CCB rejects it, the Product Owner ranks it low). The rule forbids the reflex, not the outcome.

**ECO 2026.** Business Environment 3 (manage and control changes); People 6 (manage stakeholder expectations)

**PMBOK 8 concept.** CHECK — Scope and Stakeholders performance domains (names from secondary sources)

**Instructor sources.** T1 #18; T2 #5; notes

**PMI material refines.** T2's 'you never reject a change' is too strong: the PMI Lexicon says a change control board may approve, delay or **reject** changes. What PMI material supports is assessing every request through the agreed process.

**Taught in.** Module 2: Assess before you act

### R07 — Own the problem; escalate what exceeds your authority

**Rule.** Solve problems inside your authority yourself, and **escalate** only what lies beyond it — with your analysis and a recommendation.

**Trigger words.** sponsor · steering committee · PMO · management reserve · charter · functional manager · beyond the project

**Exceptions (when it does NOT apply).**
- Go to the **sponsor or governance body** when the decision is theirs: changing the charter or objectives, funds beyond the approved budget or **management reserve**, a threshold set by governance being breached, terminating the project.
- A **risk outside the project's scope** or beyond the team's authority is escalated to whoever owns it.
- A **resource** problem with a matrix team goes to the functional manager — that is negotiation, not escalation.
- Unethical or illegal conduct is **reported** to the appropriate authority.

**ECO 2026.** Business Environment 1 (governance escalation paths and thresholds); People 3 (solve problems); Process 6 (manage financial reserves)

**PMBOK 8 concept.** CHECK — Governance performance domain; 'Be an Accountable Leader' principle (names from secondary sources)

**Instructor sources.** T1 #8; T2 #17; notes (Important 1, 6)

**PMI material refines.** The instructors say 'never go to the sponsor' but both allow it for budget and authority limits. PMI material supports the limit: the ECO requires escalation paths and thresholds to be defined, and the Lexicon places management reserve outside the baseline under management's control and defines risk escalation. 'Act within your authority, escalate what exceeds it' as a sentence, and sponsor approval of charter changes, are inferences from those definitions: CHECK.

**Conflict resolved.** 'Never go to the sponsor' vs 'go to the sponsor beyond PM authority'. Resolved: the second is the rule; the first is only a warning against handing your own job upward.

**Taught in.** Module 3: Authority, urgency and the schedule

### R08 — Act now; don't wait, don't stop — unless the wait is the plan

**Rule.** Deal with a problem **proactively** instead of deferring it, pausing the project or simply accepting a delay.

**Trigger words.** wait and see · postpone · put on hold · at the next phase · inform stakeholders of the delay

**Exceptions (when it does NOT apply).**
- **Safety or legal breach**: stopping the affected work immediately is the correct action.
- **Timeboxed agile events**: non-urgent feedback and new ideas wait for the sprint review or go to the backlog; that is the process, not avoidance.
- An **agreed risk response** may itself be to wait or suspend (for example, stop crane work in high wind).
- If recovery is impossible within your authority, report the delay honestly and raise a change request — do not hide it.

**ECO 2026.** Business Environment 4 (remove impediments and manage issues); Process 8 (analyze schedule variation)

**PMBOK 8 concept.** CHECK — Schedule and Risk performance domains (names from secondary sources)

**Instructor sources.** T1 #2; T2 #48; notes (Important 1 #2, #12)

**PMI material refines.** PMI material supports proactive issue handling (ECO BE Task 4) but also truthful reporting (Code of Ethics, Honesty) and safety first (Code 2.2.1, ECO BE Task 2). An explicit 'stop work for safety' sentence was not found in the documents read: CHECK.

**Conflict resolved.** 'Never pause or stop' vs 'stop for safety'; 'never wait' vs 'finish the sprint'. Resolved by the exceptions: safety/legal overrides; waiting inside a timebox or an agreed response is legitimate.

**Taught in.** Module 3: Authority, urgency and the schedule

### R09 — Schedule threatened: go to the critical path

**Rule.** When a predictive schedule is threatened, analyse the effect on the **critical path** first, then choose a compression technique that fits the stated constraints.

**Trigger words.** delay · behind schedule · late delivery from a supplier · float · deadline cannot move

**Exceptions (when it does NOT apply).**
- A delay on an activity **with float** may need no recovery action — check before reacting.
- **Crashing** needs money: choose it only if funds are available or the stem says the date matters more than cost. **Fast tracking** costs little but adds risk and rework.
- If the stem says the **budget is fixed**, do not buy time; if it says the **date is fixed** and funds are available, extra cost is the lesser evil. When both techniques are possible, the risk the stem rules out decides (no rework risk allowed → crash; no extra money → fast track).
- In agile there is no critical path: the levers are backlog priority, scope of the release, and removing impediments.

**ECO 2026.** Process 8 (plan and manage schedule; analyze schedule variation); Process 6 (plan and manage finance)

**PMBOK 8 concept.** CHECK — Schedule performance domain (name from secondary sources)

**Instructor sources.** T1 #2, #22; T2 #45, #46; notes (Important 6)

**PMI material refines.** The PMI Lexicon defines crashing and fast tracking but states no preference. The instructors disagree (cost before delay vs fix the budget first vs prefer fast tracking). Resolution: the stem's stated constraint decides; with no constraint stated, analyse first.

**Conflict resolved.** 'Prefer fast tracking over crashing' vs 'accept extra cost before delay'. Resolved: neither is a PMI preference; read which constraint the question fixes.

**Taught in.** Module 3: Authority, urgency and the schedule

### R10 — Lead as a servant leader

**Rule.** Support the team — **coach**, remove **impediments**, protect focus and keep it safe to speak up — rather than command, blame or punish.

**Trigger words.** underperforming · made a mistake · blocked · afraid to speak · new team member · overloaded

**Exceptions (when it does NOT apply).**
- Coaching comes first: a first breach is handled in a **private** conversation that refers to the team charter. **Repeated** violations after coaching, or misconduct, follow the organisation's performance process (usually with the line manager).
- A team **new** to agile or in crisis may need more direction for a while; leadership style is adapted to the team.
- Removing an impediment that only another unit can remove means working with that unit, not ordering the team to work around it.
- Training during work time is normal; do not push learning into private time or overload a colleague's own commitments without agreement.

**ECO 2026.** People 3 (lead the project team: empower, appropriate leadership style); Business Environment 4 (remove impediments)

**PMBOK 8 concept.** CHECK — 'Build an Empowered Culture' principle; Resources performance domain (names from secondary sources)

**Instructor sources.** T1 #3, #23; T2 #18, #24, #25, #26; notes

**PMI material refines.** The Lexicon defines servant leadership; the ECO adds 'determine an appropriate leadership style'. Two instructor claims were dropped: 'a junior should learn outside working hours' (no PMI support, conflicts with team development) and 'never fire anyone' as an absolute (T2 overrides it himself).

**Conflict resolved.** 'Junior should learn outside working hours': not supported by any PMI material read; dropped.

**Taught in.** Module 4: Servant leadership, the team and conflict

### R11 — The team are the experts

**Rule.** Decide **with** the people who do the work — they estimate, break down and plan it — and in agile let the team **self-organise**.

**Trigger words.** estimate · who should decide · assign tasks · technical approach · the PM believes

**Exceptions (when it does NOT apply).**
- In **predictive** projects the PM still assigns work and owns the plan, using the team's input.
- Priority of **what** to build belongs to the Product Owner or the business; the team owns **how**.
- When **nobody** on the team has the knowledge, bring in a subject matter expert (see R21).

**ECO 2026.** People 3 (empower the team); Process 1 (estimate work effort); Process 2 (break down scope)

**PMBOK 8 concept.** CHECK — 'Build an Empowered Culture' principle (title from secondary sources)

**Instructor sources.** T1 #7, #16; T2 #10, #20, #21; notes

**PMI material confirms.** ECO People Task 3 (empower the team). The Scrum Guide gives Developers ownership of how the work is done.

**Taught in.** Module 4: Servant leadership, the team and conflict

### R12 — Conflict: find the source, let the right level resolve it

**Rule.** Find the **source** of a conflict first; let team members resolve working disagreements themselves, and **facilitate** when it persists or threatens the project's objectives.

**Trigger words.** disagree · argument · tension · refuses to work with · ground rules · team charter

**Exceptions (when it does NOT apply).**
- Healthy disagreement with progress intact: **do not intervene** — observe.
- The conflict threatens the sprint goal, a deadline, or has turned personal: the PM **steps in** and facilitates a collaborative resolution.
- A **ground-rule** breach: refer to the team charter the team agreed — privately with the person on a first breach (R10).
- **Forcing/directing** is reserved for emergencies — safety, legal, or when a decision is needed now and collaboration has failed. It is not the default just because a customer is involved.

**ECO 2026.** People 2 (manage conflicts: identify sources, analyze context, agreed-on resolution, ground rules)

**PMBOK 8 concept.** CHECK — Resources performance domain (name from secondary sources)

**Instructor sources.** T1 #16; T2 #3, #12, #24; notes (Important 1 #11, Important 6)

**PMI material refines.** ECO People Task 2 supports source-first and agreed-on resolution; the Code of Ethics favours approaching the other party directly. The note 'force is best when customer interest is at stake' has no PMI support and neither transcript teaches it: dropped. The ranking of the five techniques is from secondary sources: CHECK.

**Conflict resolved.** 'Force is best when customer interest is at stake': not supported; kept only as the emergency exception.

**Taught in.** Module 4: Servant leadership, the team and conflict

### R13 — Predictive change: impact, request, decision, then update

**Rule.** In a predictive project a change to a baseline follows the sequence **assess impact → change request → decision by the change authority (CCB) → update plans and tell stakeholders** before anyone does the work.

**Trigger words.** baseline · change request · change control board · approved scope · the customer asks for an addition · a team member already implemented

**Exceptions (when it does NOT apply).**
- The change request is **already approved**: update the plans and baselines, tell the people affected, and implement it — do not re-analyse.
- The **change management plan** may let the PM approve changes below a threshold; then the PM decides, and still records the change in the change log.
- A change someone already made without approval: assess it and regularise it through the process — do not just rip it out or just accept it.
- Corrective work that keeps you **within** the baseline (fixing a defect to spec) is not a scope change.

**ECO 2026.** Business Environment 3 (execute the change control process; communicate status; implement approved changes; update documentation)

**PMBOK 8 concept.** CHECK — Governance performance domain; the process is reportedly named 'Assess and Implement Changes' (secondary source), formerly 'Perform Integrated Change Control'

**Instructor sources.** T1 #6; T2 #6, #7, #8; notes

**PMI material refines.** ECO BE Task 3 (execute the change control process, implement approved changes, update documentation) and the Lexicon definitions of change control board and change management plan confirm the process. The order 'assess the impact before submitting the request' is the instructors' sequence, consistent with the Lexicon but not stated in a document read: CHECK. Terminology converted: the PMBOK 6 process name 'Perform Integrated Change Control' is not used in this app.

**Taught in.** Module 5: Predictive governance: change, plans and closure

### R14 — The answer is often in a plan or document

**Rule.** When a question describes a gap in how something is handled, go to the **plan or artifact** that governs it before inventing a new action.

**Trigger words.** did not receive the report · unresponsive stakeholder · acceptance criteria · who is responsible · the vendor claims · ground rules

**Exceptions (when it does NOT apply).**
- If the plan was followed and still fails, **update the plan** (with the people affected) — do not keep re-reading it.
- Agile teams keep lighter artifacts: backlog, definition of done, team charter/working agreements, information radiators.
- Know which document holds what: the **risk management plan** describes how risk is managed, the **risk register** lists the risks; a **contract** governs vendor disputes.

**ECO 2026.** Process 1 (integrated project management plan); Process 9 (artifacts); People 4 (execute the stakeholder engagement plan); People 8 (communication)

**PMBOK 8 concept.** CHECK — Governance and Stakeholders performance domains (names from secondary sources)

**Instructor sources.** T1 #11; T2 #9; notes (Important 5, 6, 8; McLachlan General 12)

**PMI material confirms.** The 2026 ECO and the January 2026 Lexicon keep these artifact names (stakeholder engagement plan, risk register, issue log, lessons learned register, change management plan). Whether PMBOK 8 uses each name was not verified: CHECK.

**Taught in.** Module 5: Predictive governance: change, plans and closure

### R15 — Close formally — even when terminated

**Rule.** Every project or phase ends with **formal closure** — acceptance, transition, financial and contract closure, final lessons learned, release of resources — including projects that are cancelled.

**Trigger words.** project is cancelled · final deliverable accepted · team wants to move on · handover to operations · last phase

**Exceptions (when it does NOT apply).**
- You cannot close while **acceptance** is missing: obtain formal acceptance first (or document why it was not given); resources are released as part of closing, not before.
- Closure does not wait for **benefits** that arrive after the project; make sure someone owns tracking them.

**ECO 2026.** Process 10 (manage project closure: approval of completion, closure criteria, readiness for transition, conclude closing activities)

**PMBOK 8 concept.** CHECK — Governance performance domain, 'Close Project or Phase' (secondary source)

**Instructor sources.** T1 #10; T2 #40; notes

**PMI material confirms.** ECO Process Task 10.

**Taught in.** Module 5: Predictive governance: change, plans and closure

### R16 — Agile change goes to the backlog; the Product Owner orders it

**Rule.** In agile, new or changed requirements go into the **product backlog** and the **Product Owner** decides their order; the team protects the **sprint goal**.

**Trigger words.** sprint · product owner · backlog · stakeholder asks a developer directly · mid-sprint · urgent feature

**Exceptions (when it does NOT apply).**
- Sprint scope **can** be clarified and renegotiated between the developers and the Product Owner during the sprint, as long as the **sprint goal** is not endangered.
- If the sprint goal becomes obsolete, only the **Product Owner** can cancel the sprint.
- The PM/Scrum Master does **not** prioritise for an absent or indecisive Product Owner — coach them or get them engaged.
- A contractual or regulatory item in a hybrid project may still need formal change control (see R18).

**ECO 2026.** Business Environment 3 (manage and control changes); Process 3 (prioritize work on value and stakeholder feedback); Business Environment 8 (impact on scope/backlog)

**PMBOK 8 concept.** CHECK — Scope performance domain (name from secondary sources)

**Instructor sources.** T1 #6, #13 (keywords); T2 #6, #28; notes (Important 4 #5, Important 6)

**PMI material refines.** The notes say 'once a sprint begins, no changes'. The Scrum Guide 2020 (read in full; not a PMI document) says scope may be clarified and renegotiated with the Product Owner while no change endangers the Sprint Goal. The Agile Practice Guide's wording was not verified: CHECK.

**Conflict resolved.** 'Once a sprint starts, no changes' vs Scrum. Resolved in favour of the Scrum Guide: the goal is protected, not every backlog item.

**Taught in.** Module 6: Agile and hybrid governance

### R17 — Deliver in small increments and get feedback

**Rule.** When requirements are unclear or the customer is dissatisfied, deliver **smaller increments sooner** and get feedback through a demo, prototype or minimum viable product.

**Trigger words.** unclear requirements · customer is not satisfied · not what we expected · uncertain · prototype · demo · MVP

**Exceptions (when it does NOT apply).**
- Product feedback belongs in the **sprint review**; the **retrospective** is for how the team works.
- Where rework is very expensive or regulation fixes the design (a bridge foundation, a validated manufacturing line), incremental delivery is limited — use prototypes, models or phase reviews instead.

**ECO 2026.** Process 3 (help ensure value-based delivery: deliver value incrementally, evaluate delivery options to demonstrate value); People 8 (establish a feedback loop)

**PMBOK 8 concept.** CHECK — 'Focus on Value' principle (title from secondary sources)

**Instructor sources.** T1 #5, #17; T2 #16, #31, #44; notes

**PMI material confirms.** ECO Process Task 3. Correction: T1 places customer feedback in the retrospective; in Scrum it is the sprint review.

**Taught in.** Module 6: Agile and hybrid governance

### R18 — Hybrid: match the governance to the component

**Rule.** In a hybrid project apply **each component's own governance**: formal change control for the baselined or contractual part, backlog reprioritisation for the adaptive part.

**Trigger words.** hybrid · fixed-price contract · regulatory deliverable · hardware and software · some teams use sprints

**Exceptions (when it does NOT apply).**
- A change in the agile part that **touches a contractual or regulatory baseline** (fixed scope, price, a certified design) needs formal change control as well.
- Do not force one method on the whole project for the sake of consistency.

**ECO 2026.** Process 1 (recommend a development approach; integrated plan); Business Environment 1 (governance); Business Environment 3 (change)

**PMBOK 8 concept.** CHECK — Tailoring section of the Guide (secondary source)

**Instructor sources.** T1 (hybrid for mixed cases); notes (Important 6 #3, Important 8 #13)

**PMI material refines (inference).** The ECO lists hybrid beside predictive and adaptive/agile and asks the PM to recommend a development approach; the Lexicon defines tailoring as deliberate adaptation of approach, governance and processes. 'Match governance to the component' is an inference from these, supported by the instructor notes: CHECK.

**Taught in.** Module 6: Agile and hybrid governance

### R19 — Introduce agile gradually

**Rule.** Move a team or organisation to agile **step by step** — assess readiness, train and coach, start with a pilot — not by decree.

**Trigger words.** transition to agile · first agile project · management is sceptical · team is used to waterfall · stakeholders don't understand agile

**Exceptions (when it does NOT apply).**
- If the organisation has **already decided and trained**, the task is to coach and support, not to re-run a pilot.
- A stakeholder who resists agile is engaged and educated — not bypassed and not obeyed by switching back.

**ECO 2026.** Business Environment 7 (support organizational change: assess culture, evaluate impact, determine actions)

**PMBOK 8 concept.** CHECK

**Instructor sources.** T1 #15; T2 #30; notes

**PMI material confirms.** ECO BE Task 7 and the Lexicon definition of organizational change management support a structured, assessed transition. The pilot-first advice is attributed to the Agile Practice Guide by instructors; not verified: CHECK.

**Taught in.** Module 6: Agile and hybrid governance

### R20 — Risk is future, issue is now

**Rule.** A **risk** is uncertain and in the future (register it, analyse it, plan a response); an **issue** has happened (log it, resolve it) — and when an identified risk occurs, **execute its planned response**.

**Trigger words.** may · might · there is a chance · has occurred · is now · risk register · issue log · workaround

**Exceptions (when it does NOT apply).**
- Decide by **whether it has happened**, not by a single word: 'could' and 'should' appear in both risk and issue stems.
- A realised risk with **no planned response** needs a workaround: deal with it, log it as an issue, then update the risk register.
- A newly spotted risk: **record and analyse** it before responding; do not jump to a response.
- Opportunities are risks too — exploit or enhance them, don't ignore them.
- **Contingency reserve** covers identified risks: when the planned response is approved, the PM uses it without further approval. **Management reserve** covers unidentified events and is released by the sponsor or management (R07).

**ECO 2026.** Business Environment 5 (plan and manage risk); Business Environment 4 (recognize when a risk becomes an issue)

**PMBOK 8 concept.** CHECK — Risk performance domain (name from secondary sources)

**Instructor sources.** T2 #13, #36, #37; notes (Important 5 #3–4, Important 6)

**PMI material refines.** Lexicon definitions of risk, issue, workaround and reserves; ECO BE Tasks 4 and 5. The notes' keyword rule 'will/should/could = issue' is unreliable — neither transcript teaches it and 'could' is uncertain by meaning.

**Conflict resolved.** 'May/might = risk; will/should/could = issue'. Resolved: use 'has it happened?'; treat the word list as a weak hint only.

**Taught in.** Module 7: Risks, issues, knowledge and communication

### R21 — Don't know? Lessons learned, then an expert

**Rule.** When a **similar past project** is mentioned use its lessons learned and records; when **nobody** on the team knows, consult a subject matter expert — and capture new lessons **throughout** the project.

**Trigger words.** a similar project last year · nobody on the team has experience · new technology · leaving the project · at the end of each phase

**Exceptions (when it does NOT apply).**
- If the team **has** the expertise, ask the team first (R11) — an outside expert is not the first move.
- Lessons learned are not a closing-only activity; in agile they are the **retrospective**, every iteration.
- A team member leaving: arrange **knowledge transfer** before they go.

**ECO 2026.** People 7 (help ensure knowledge transfer); Business Environment 6 (continuous improvement: utilize lessons learned, update OPAs)

**PMBOK 8 concept.** CHECK — Governance performance domain, 'Manage Project Knowledge' (secondary source)

**Instructor sources.** T1 #14, #19; T2 #14, #39, #43; notes

**PMI material confirms.** ECO People Task 7 and BE Task 6; Lexicon definition of lessons learned register.

**Taught in.** Module 7: Risks, issues, knowledge and communication

### R22 — Engage stakeholders early, in the richest channel

**Rule.** Identify and engage stakeholders **continuously**, tailor communication to each one, and handle anything sensitive or unclear **in conversation** (face to face or video) rather than by email.

**Trigger words.** new stakeholder · resistant · did not read the report · misunderstood · distributed team · complains about too many emails

**Exceptions (when it does NOT apply).**
- Formal matters (contract notices, approvals, change decisions) still need a **written** record after the conversation.
- For a distributed team 'face to face' means **video**, with time zones and culture respected — not flying everyone in.
- Routine status needs no meeting: use the agreed report or an information radiator.
- A new stakeholder is first **added to the register and analysed** (which normally includes talking to them); then the engagement and communication plans are updated.

**ECO 2026.** People 4 (engage stakeholders); People 5 (align expectations); People 8 (plan and manage communication)

**PMBOK 8 concept.** CHECK — Stakeholders performance domain (name from secondary sources)

**Instructor sources.** T1 #9; T2 #1, #2, #4, #29; notes

**PMI material refines.** ECO People Tasks 4, 5 and 8. T2's 'face to face is the most effective way to communicate anything' is softened: the ECO asks for communication tailored to stakeholder needs.

**Taught in.** Module 7: Risks, issues, knowledge and communication

### R23 — Value and benefits decide

**Rule.** Judge options by the **value** the project is meant to deliver: keep the work aligned with the **business case** and strategy, and make sure benefits can be measured after delivery.

**Trigger words.** business case · benefits · strategy changed · no longer needed · on time and on budget but · which option

**Exceptions (when it does NOT apply).**
- If the business case **no longer holds**, the PM does not cancel the project — they bring the evidence and a recommendation to the sponsor/governance (R07).
- On time and on budget is **not** success if the outcome is not used; but value does not excuse breaking compliance (R24).
- Benefits often arrive **after** closure: agree who measures them and how before handover.
- If the business case **still holds**, continue, and keep checking value at the planned reviews.

**ECO 2026.** Process 3 (help ensure value-based delivery; verify a measurement system is in place to track benefits); Process 1 (assess plans for continued business value)

**PMBOK 8 concept.** CHECK — 'Focus on Value' principle (title from secondary sources)

**Instructor sources.** T1 #4; T2 #11; notes (McLachlan Traditional 6); 2026 ECO

**PMI material confirms.** The ECO defines a project as a temporary initiative undertaken to create value and reframes success around value perceived as worth the effort and expense.

**Taught in.** Module 8: Business environment: value, compliance and change

### R24 — Compliance, ethics and safety are not negotiable

**Rule.** Legal, regulatory, safety and ethical requirements are **mandatory**: they are not traded against schedule, cost or a stakeholder's wishes, and violations are **reported**.

**Trigger words.** regulation · permit · safety · gift · conflict of interest · inflate · confidential · audit · AI tool · environmental

**Exceptions (when it does NOT apply).**
- A regulation that **may** change is a **risk** (R20): assess and register it; one that **is in force** is a requirement to implement.
- Report misconduct only on **facts**, to the appropriate management or the channel the organisation's policy names; clarify first if it may be a misunderstanding.
- A real or apparent **conflict of interest** is disclosed and you step back from the decision — you do not quietly 'stay objective'.
- AI output is a tool's output: the PM stays **accountable**, verifies it, and protects confidential data according to policy.

**ECO 2026.** Business Environment 2 (plan and manage project compliance: security, health and safety, sustainability, regulatory); Process 7 (regulatory compliance)

**PMBOK 8 concept.** CHECK — 'Be an Accountable Leader' and 'Integrate Sustainability Within All Project Areas' principles (titles from secondary sources)

**Instructor sources.** T2 #23; notes (Ramdayal-1 #6, Important 1 #1, Important 5 #8); PMI Code of Ethics

**PMI material confirms.** Code of Ethics 2.3.1–2.3.2 (uphold laws and policies; report unethical or illegal conduct), 4.3.1–4.3.2 (disclose conflicts of interest and refrain from the decision), 2.2.1–2.2.2 (public safety, environment, responsibility for technology including AI). The Code has no gift rule — follow the organisation's policy; bribery is prohibited.

**Taught in.** Module 8: Business environment: value, compliance and change

### R25 — When the environment changes, assess the impact on the project

**Rule.** When the organisation or the outside world changes — strategy, restructuring, market, regulation, technology — **assess the impact** on scope or backlog and on the people affected, then adapt through the right governance.

**Trigger words.** reorganisation · merger · new competitor · new regulation announced · users resist the new system · culture

**Exceptions (when it does NOT apply).**
- Do not wait to be told: **monitoring** the external environment is ongoing.
- A deliverable that people **do not adopt** delivers no value — plan for the people side of change (communication, training, champions) inside the project.
- The decision to change the project's objectives is governance's, on the PM's analysis (R07).
- In an agile project an external change is normally a **backlog** decision for the Product Owner; it becomes a governance decision only when the objectives or budget approved in the charter no longer fit.

**ECO 2026.** Business Environment 7 (support organizational change); Business Environment 8 (evaluate external business environment changes)

**PMBOK 8 concept.** CHECK — 'Adopt a Holistic View' principle (title from secondary sources)

**Instructor sources.** 2026 ECO (not covered by the instructor sources, which predate it)

**PMI material confirms.** ECO BE Tasks 7 and 8 and the Lexicon definition of organizational change management.

**Taught in.** Module 8: Business environment: value, compliance and change

