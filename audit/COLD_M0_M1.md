# Cold-answer audit: Modules 0 and 1

Method: a key-free copy of the 15 questions (`questions_m0.json`, `questions_m1.json`) was answered using only `content/RULEBOOK.md`. Answers, rules, confidence and second-option notes were fixed before the key was printed.

| id | my answer | key | match | rules used | confidence | other defensible option + reason |
|---|---|---|---|---|---|---|
| m0-q01 | B | B | yes | R13, R01 (analysis already done) | high | none |
| m0-q02 | D | D | yes | R16, R06 | high | none |
| m0-q03 | A | A | yes | R01 (should have done = prevention) | high | none (B is prevention too, but inspection of every unit, and does not fix the missing requirement) |
| m1-q01 | C | C | yes | R04, R05 | high | none |
| m1-q02 | A | A | yes | R01 | high | none |
| m1-q03 | D | D | yes | R13, R01, R04 exception | high | none |
| m1-q04 | B | B | yes | R12 (forcing reserved for emergencies), R01 (NOT) | medium | D, weakly: R12 ties the team charter to a ground-rule breach, and the stem describes a technical disagreement with no breach, so "reminding of working agreements" is also arguably the wrong tool. Also, B is not flatly forbidden: R12 allows directing "when a decision is needed now and collaboration has failed", and the stem says a decision is being held up. |
| m1-q05 | B | B | yes | R24 (in force = requirement), R13 | high | none |
| m1-q06 | D | D | yes | R16, R02 | high | none (A excluded: R18's formal-control exception is for hybrid/contractual baselines, none stated) |
| m1-q07 | A | A | yes | R18, R16 | high | none |
| m1-q08 | C | C | yes | R18, R06 | high | none |
| m1-q09 | A | A | yes | R24, R08 and R04 safety exceptions | high | none |
| m1-q10 | B | B | yes | R20, R04 exception (approved response exists) | high | none |
| m1-q11 | D | D | yes | R05, R21 (retrospective) | medium | A: R05's exception says "if the cause is stated in the stem, act on it", and R10 says an impediment only another unit can remove means working with that unit. Several team members name incomplete design handoffs, so a reader can treat the cause as stated. |
| m1-q12 | A, D | AD | yes | R04, R14, R22 | high | none (E is excluded by R07, but only by inference) |

## Summary

- Matched: 15 of 15
- Disagreements with the key: 0
- Questions with a second defensible option: 2 (m1-q04, m1-q11)

## Diagnoses

- **m1-q11 (ambiguity, the more serious of the two):** the stem half-states the cause ("several team members say handoffs from the design group arrive incomplete"), which triggers R05's "cause stated, do not investigate again" exception and R10's "work with the other unit" exception, both pointing to A. D only wins if the reader treats private, unverified remarks as not yet a known cause. The stem does not say the cause is unconfirmed, and A is phrased as a reasonable collaboration rather than an obvious error.
- **m1-q04 (mild ambiguity):** the stem says the dispute "has started to hold up a design decision", which is close to the wording of R12's forcing exception ("a decision is needed now"). B stays the answer only because collaboration has not yet been tried. Option D is a weak "do" action, since R12 links the team charter to ground-rule breaches and none is described, so a NOT question has two options that are not clearly good practice.

No content files were edited and nothing was committed.
