# Audit B5 — content/questions_review_b.json

Items audited: 31 — PASS 26, FIX 5 (substantive 0, minor 5), CHECK 0.

No wrong keys, no second defensible option, no outdated terminology, no invented facts found. Key positions are evenly spread. All three contrasting pairs (P-rv-b-1, -2, -3) flip on a fact that justifies the flip.

## Items

- rv-b-01 — FIX — Tag: scenario is a change request against a baseline; ECO Business Environment 3 (manage and control changes) fits better than Process 2 and matches the sibling item rv-b-02. Key and explanations are sound.
- rv-b-02 — PASS — Key follows the stated threshold in the change management plan; no rival option. Note: key is a two-part action but is the shortest option.
- rv-b-03 — PASS — Corrective rework to specification within baseline; cause stated so root cause analysis is correctly excluded; change-request distractor is wrong as worded ('add to the scope'). Note: older PMBOK editions treated defect repair as a change-request type; PMBOK 8 wording unverifiable, key still best.
- rv-b-04 — PASS — Governing artifact first; cause of non-receipt unknown in stem. Tag People 8 fits.
- rv-b-05 — PASS — Stem states the plan was followed, so revising with the stakeholders is the only defensible option. Tag People 4 fits.
- rv-b-06 — PASS — Agreement vs procurement management plan distinction is correct; PM's view stated as a belief. Process 5 fits.
- rv-b-07 — PASS — Formal closure of a cancelled project (ECO Process 10); partial-closure distractors are clearly incomplete.
- rv-b-08 — PASS — Contractual written acceptance stated in stem; closure cannot precede it. Process 10 fits.
- rv-b-09 — PASS — Product owner established in stem; scrum master does not order the backlog. Tag acceptable (Process 3; BE 3 equally possible).
- rv-b-10 — PASS — Matches Scrum Guide 2020 on renegotiating sprint scope; all deciding facts (goal still achievable, PO available) in stem.
- rv-b-11 — PASS — Coaching the product owner; scrum master does not prioritise. No rival option.
- rv-b-12 — PASS — Smaller increments with feedback (ECO Process 3); distractors plausible but inferior. Tag People 6 acceptable.
- rv-b-13 — FIX — Approach tag 'hybrid' is not supported by the stem: baselined design, validation, no adaptive component. Should be 'predictive'. Key (mock-up before design freeze) is sound.
- rv-b-14 — PASS — Feature wholly in adaptive component, stem says hardware already provides the data; backlog governance. Pair flip with rv-b-15 is real.
- rv-b-15 — FIX — Key is the best option, but the stem never says the sensors would be added to the contractor's baselined scope (only that they are 'not in' it), and no impact assessment is stated although rv-b-01 teaches that a request is not submitted before assessment. Tighten the stem so the key follows from stated facts.
- rv-b-16 — PASS — Readiness assessment and training before first sprint (ECO BE 7); stem states no training.
- rv-b-17 — PASS — Decision, pilot and training all stated as done; coaching is the remaining step.
- rv-b-18 — FIX — 'Why' of the management-reserve distractor says management reserve is 'for work outside the plan'; Lexicon v5: outside the baseline, for unforeseen in-scope work. Wording could be read as out-of-scope work.
- rv-b-19 — PASS — Unidentified event has occurred with no planned response: workaround (Lexicon). Pair flip with rv-b-18 justified. BE 4 fits.
- rv-b-20 — PASS — Uncertain future event: record and analyse. Exactly two correct; other three clearly wrong.
- rv-b-21 — PASS — Stem excludes team knowledge and organisational records; SME is the only route. Pair flip with rv-b-22 justified.
- rv-b-22 — PASS — Expertise exists in the team and has not been asked; team first.
- rv-b-23 — PASS — Sensitive disagreement escalating by email; video conversation. Nothing exceeds PM authority, so sponsor option is correctly wrong.
- rv-b-24 — PASS — Call then written confirmation; formal matter justifies the record. Two correct, three clearly wrong.
- rv-b-25 — PASS — Value against the business case decides; stem gives the benefit. Tag Process 1 acceptable (Process 3 also fits).
- rv-b-26 — PASS — Business case void, confirmed in stem; termination decision is the sponsor's. Tag Process 3 acceptable (BE 8 also fits). Key wording resembles rv-b-31 but scenario differs.
- rv-b-27 — PASS — Benefits measurement ownership before handover (ECO Process 3 enabler); key does not assert who owns benefits, so no unverified claim.
- rv-b-28 — PASS — Regulatory inspection in force; cannot be waived by client. Process 7 (regulatory compliance) fits; BE 2 equally.
- rv-b-29 — FIX — 'Why' of 'disclose and continue to chair' overstates: Code 4.3.2 requires refraining until disclosure is made, a mitigation plan is approved and stakeholders consent, not unconditionally. Key is correct.
- rv-b-30 — PASS — Organisational change announced; assess impact with the product owner first (ECO BE 7).
- rv-b-31 — PASS — Impact already assessed in stem; charter objective approved by steering committee, so governance decides. BE 8 fits.

## Proposed corrections

### rv-b-01 (minor)
- `"domain"`: `"Business Environment"`, `"task"`: `3` (was Process 2).

### rv-b-13 (minor)
- `"approach"`: `"predictive"` (was hybrid).

### rv-b-15 (minor)
- Stem, last sentences: replace "The operations manager now wants the dashboard to show flow per pump, which requires additional flow sensors that are not in the contractor's scope. What should the project manager do?" with "The operations manager now wants the dashboard to show flow per pump. This requires flow sensors that would have to be added to the contractor's scope, and the team has assessed the impact. What should the project manager do next?"
- Key `why`: "The sensors would alter the fixed-price, baselined scope and the impact is assessed, so formal change control applies even though the wish arose in the adaptive component."

### rv-b-18 (minor)
- Option "Request management reserve from the sponsor for the hire." `why`: "Management reserve is for unforeseen work that was never identified as a risk; this response is already costed in the contingency reserve."

### rv-b-29 (minor)
- Option "Disclose the relationship and continue to chair the evaluation." `why`: "Disclosure is half of the duty; she also refrains from the decision unless the stakeholders approve a mitigation plan and consent."

## Observations (no change required)
- rv-b-03: older PMBOK editions classed defect repair as a type of change request; PMBOK 8 could not be read. The distractor is wrong as worded ("add the rework to the scope"), so the key stands.
- rv-b-04 uses the communications management plan and rv-b-05 the stakeholder engagement plan for report distribution; both acceptable.
- rv-b-26 and rv-b-31 share the key pattern "take the analysis and a recommendation to governance"; scenarios differ enough.
- rv-b-02 and rv-b-14 keys are two-part actions but not the longest options.
