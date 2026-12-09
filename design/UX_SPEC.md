# UX specification — PMP Mindset Trainer

*Hat: senior mobile UI/UX designer.* A calm, single-purpose study tool for one user, used one-handed on a train in 15–20 minute sittings.

## 1. Principles
1. **One thing per screen.** One card, one question, or one feedback panel. No walls of text.
2. **Thumb zone.** Every primary action sits in a fixed bottom bar (bottom third). Tap targets ≥ 48 dp (buttons are 52 dp high, options ≥ 56 dp).
3. **Nothing is lost.** State is saved to the device after every tap. "Continue" on Home resumes at the exact step, including a half-answered question.
4. **Signal twice.** Correct/wrong is always icon + word + colour, never colour alone.
5. **Quiet.** No sounds, confetti, streaks or badges. One 120 ms fade between steps (disabled when the phone asks for reduced motion).

## 2. User flows
- **First run:** Home → "Start" → Module 0.
- **Study session:** Home → Continue → module steps (objectives → rule cards → worked example → practice questions → mixed questions from earlier modules → objective check) → Home.
- **Answering:** read stem → tap an option (or two for "choose two") → tap confidence (Sure / Unsure / Guess), which submits → feedback → Next.
- **Wrong answer in a module:** feedback → Next → short re-teach card for that rule → a *different* question on the same rule is inserted a few steps later.
- **Daily review:** Home → Daily review → 10 questions with feedback → summary.
- **Final exam:** Home → Final exam → 40 questions, no feedback, can move back/forward and flag → Finish → score, per-rule accuracy, overconfidence → tap any question to see its feedback.
- **Reference:** Home → Rulebook (all rules, expandable) → "Open module".
- **Progress:** Home → Progress (accuracy, overconfidence, per-rule bars).
- **Settings:** theme (System / Light / Dark), reset progress.
- **Back:** the Android back button and the top-left arrow both return to Home; the session stays saved.

## 3. Screens
| # | Screen | Purpose | Primary action (bottom bar) |
|---|--------|---------|-----------------------------|
| 1 | Home | Resume; entry to everything; course completion | Continue |
| 2 | Module – objectives | "By the end you will be able to…" | Start |
| 3 | Module – rule card | One rule, one screen: rule, trigger words, exception | Next |
| 4 | Module – worked example | Question solved step by step, revealed one step at a time | Next step |
| 5 | Question | Stem, options, confidence | Sure / Unsure / Guess |
| 6 | Feedback | Verdict → correct answer → per-option reasons (collapsible) → rule + exception → the tempting habit | Next |
| 7 | Re-teach card | Short reminder of the missed rule | Got it |
| 8 | Module – objective check | Objectives with result per objective | Finish module |
| 9 | Daily review summary | Score, what returns to review | Done |
| 10 | Final exam – intro | Rules of the exam | Start exam |
| 11 | Final exam – question | As 5, plus Back / flag / question number | Sure / Unsure / Guess |
| 12 | Final exam – overview | Grid of 40, answered / flagged | Finish exam |
| 13 | Final exam – results | Score, per-rule accuracy, overconfidence, question list | Back to home |
| 14 | Rulebook | All rules on one scrollable page | — |
| 15 | Progress | Statistics | — |
| 16 | Settings | Theme, reset | — |

## 4. Layout
- Single column, max width 560 px, side padding 20 px.
- **Top bar (56 px):** back arrow · title · context ("Module 3 · ~9 min left").
- **Progress line (4 px)** under the top bar on all session screens.
- **Content:** scrolls; bottom padding clears the action bar.
- **Bottom action bar:** fixed, surface colour with a hairline top border, respects the system navigation inset.

## 5. Components
- **Button, primary:** filled accent, 52 px high, 12 px radius, 17 px semibold label.
- **Button, secondary:** outlined; **text button** for low-priority actions (min 48 px).
- **Option:** full-width card with letter badge (A–D), 56 px minimum height. States: default, selected (accent border 2 px + filled badge), correct (✓ icon, "Correct answer" label, green border), wrong-chosen (✕ icon, "Your answer" label, red border), eliminated (worked examples: struck through, muted).
- **Confidence bar:** three equal buttons, disabled until an option is selected; label "How sure are you?".
- **Card:** surface, 16 px radius, 20 px padding, hairline border (no heavy shadows).
- **Chip:** small label for approach (Predictive / Agile / Hybrid), "Choose two", "Case study".
- **Collapsible row:** option letter + one-line reason; tap to expand full reason.
- **Progress bar:** 4 px line; module list shows a thin bar per module.
- **Stat tile:** number + caption.

## 6. Type scale (system font: Roboto on Android)
| Token | Size / line height | Weight | Use |
|-------|--------------------|--------|-----|
| title | 24 / 30 | 700 | Screen titles, verdict |
| h2 | 20 / 26 | 700 | Card titles |
| body | 17 / 27 | 400 | Stems, card text |
| option | 16 / 23 | 400 | Options, explanations |
| small | 14 / 20 | 400–600 | Captions, chips, meta |

Bold is used in body text **only for trigger words**.

## 7. Colour
One accent (teal). All text pairs meet WCAG AA (≥ 4.5:1); checked by `scripts/contrast.mjs`.

| Token | Light | Dark |
|-------|-------|------|
| background | #F6F5F1 | #14181B |
| surface | #FFFFFF | #1E2428 |
| surface-2 | #ECEAE4 | #283036 |
| text | #1B2226 | #E8E6E1 |
| muted text | #56626A | #A7B1B6 |
| border | #D5D2CA | #39434A |
| accent | #1F5F6B | #7CC4D1 |
| on-accent | #FFFFFF | #0F1A1D |
| correct | #1E6B3A | #7BD09A |
| wrong | #A3312A | #F29C93 |
| warning (overconfidence) | #7A5200 | #E6BD6A |

## 8. Spacing
4-point grid: 4, 8, 12, 16, 20, 24, 32. Card padding 20; gap between options 10; section gap 24.

## 9. Accessibility
- Honors system font scaling (sizes in rem), reduced motion, and light/dark preference.
- Options are real buttons with `aria-pressed`; verdicts use `role="status"`.
- No information by colour alone.
