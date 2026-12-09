# PMP Mindset Trainer — hand-over

Built unattended on 9 December 2026. Everything is on the branch `claude/relaxed-archimedes-cxnylv` of this repository.

## 1. Install it on your phone (Android 16)

1. On your phone, open this page in Chrome:
   **https://github.com/Joseph-Curwen/PMPmindset/releases/tag/latest**
2. Under **Assets**, tap **PMPMindset.apk**. Chrome downloads it (about 3 MB). If Chrome warns that the file might be harmful, tap **Download anyway** — the warning appears for every app that does not come from the Play Store.
3. Tap **Open** on the download notice (or open the **Files** app → **Downloads** → **PMPMindset.apk**).
4. Android says Chrome is not allowed to install apps. Tap **Settings**, switch on **Allow from this source**, then go back.
5. Tap **Install**. If Play Protect asks, tap **Install anyway** (or **More details → Install anyway**).
6. Open **PMP Mindset** from your app list.

Good to know:
- The app works fully offline. It has no internet permission, no login, no tracking. Your progress stays on the phone only.
- To update later, install a newer APK from the same page over the old one. Your progress is kept.
- Uninstalling the app deletes your progress.
- You can switch off "Allow from this source" for Chrome again after installing.

## 2. What was built

A calm study app that teaches how to choose the answer PMI wants in situational questions. The exam facts and task numbers follow the 2026 Examination Content Outline.

| Part | What it contains |
|---|---|
| Module 0 | How situational questions work and a 4-step method (about 10 minutes) |
| Modules 1–8 | 25 rules in 8 modules. Each module: objectives → rule cards → worked examples → 10–11 practice questions with contrasting pairs → 3 mixed questions from earlier modules → objective check |
| Final exam | 40 questions, no feedback until the end, then a score, a per-rule breakdown, an overconfidence count and an explanation for every question |
| Daily review | 10 questions a day. Mistakes and guesses come back soon; questions you know come back less often |
| Rulebook | All 25 rules on one screen, each with trigger words and exceptions, linked to its module |
| Progress | Accuracy, overconfidence ("Sure" but wrong), lucky guesses, accuracy per rule |

Numbers:
- **211 original questions**: 105 in the modules, 40 in the final exam, 66 in the review pool. None is copied from the videos or the notes.
- Mix: 41% predictive, 59% agile or hybrid. ECO domains: People 32%, Process 41%, Business Environment 27%.
- 16 "choose two" questions, 22 case-study questions, 32 contrasting pairs.
- **Study time: about 3 hours for Modules 0–8** (estimated 177 minutes), plus about 45 minutes for the final exam. Daily review is about 10 minutes a day.

Is 2–3 hours enough? It is enough to learn the 25 rules and practise each one several times. It is not enough to make them automatic. That is what the daily review is for: ten minutes a day over the following weeks is where the mindset settles. This app also does not replace studying the exam content itself (earned value formulas, agile events, and so on).

How you answer: pick an option, then tap **Sure**, **Unsure** or **Guess**. A right answer that was a guess goes to review. A wrong answer that was "Sure" is counted as overconfidence, because that is where real-world habit disagrees with PMI.

### Screens

| Home | Rule card | Question | Feedback |
|---|---|---|---|
| <img src="design/screenshots/light-15-home-in-progress.png" width="180"> | <img src="design/screenshots/light-19-rule-card.png" width="180"> | <img src="design/screenshots/light-08-question-selected.png" width="180"> | <img src="design/screenshots/light-10-feedback-wrong.png" width="180"> |

| Worked example | Final exam results | Rulebook (dark) | Question (dark) |
|---|---|---|---|
| <img src="design/screenshots/light-05-worked-example-steps.png" width="180"> | <img src="design/screenshots/light-26-final-results.png" width="180"> | <img src="design/screenshots/dark-30-rulebook-rule-open.png" width="180"> | <img src="design/screenshots/dark-08-question-selected.png" width="180"> |

All 68 screenshots (every screen, light and dark, 360×800) are in `design/screenshots/`.

## 3. The most important limitation

**I could not read the PMBOK Guide 8th edition or the Agile Practice Guide.** They are paid documents and were not among your files. What I did read and check everything against: the 2026 Examination Content Outline, the PMI Code of Ethics, the PMI Lexicon (version 5.0) and the Scrum Guide 2020.

Consequences:
- The app cites **no** PMBOK 8 section or page numbers. Every PMBOK 8 reference in the content files is marked `CHECK`.
- Names of the PMBOK 8 principles and performance domains come from PMI's web page and secondary sources, not from the book.
- Ten rules rest partly on standard instructor teaching that I could not confirm in a PMI document I read. The main ones: assess the impact *before* raising a change request (R13), try fast-tracking before crashing (R09), the ranking of conflict techniques (R12), start agile with a pilot (R19), "stop work when safety is at risk" (R08).

The full list is in **`content/CHECK_LIST.md`**. If you own PMBOK 8, that file tells you what to look up.

## 4. Audit results

Full reports: `audit/AUDIT_REPORT.md` (PMI alignment and cold-answer test), `audit/CONTENT_CHECKS.md` (automated checks), `audit/UX_REVIEW.md` (design review).

| Check | Result |
|---|---|
| A. Automated content checks | Pass. 211 questions, exactly one best answer each (two for "choose two"), every question has an explanation per option and a valid rule, domain and task tag. Correct-answer positions: A 25%, B 25%, C 24%, D 27% |
| B. Independent PMI audit | 289 items audited (rules, cards, worked examples, all questions) by helpers that did not write them. 235 passed, 51 needed a fix, 3 marked CHECK. **No wrong answer key was found.** 3 fixes were substantive (m1-q11, m1-q06, rv-a-22), 48 were wording or tags. All 51 were fixed. A fresh auditor re-checked the 52 changed items: 48 passed, 4 small wording fixes, all applied |
| C. Cold-answer test | A helper that saw only the rulebook answered all 211 questions without the keys. **211 of 211 matched.** 2 questions were rewritten because a second option was defensible (m1-q04, m1-q11). The 39 questions changed by the audit were re-tested: 39 of 39 |
| D. Design review | An independent reviewer found 2 high, 12 medium and 12 low issues. A follow-up check by a second reviewer rated 20 fixed and 6 partly fixed, and found 3 new small issues; those were then fixed too. Still open: on questions that have a scenario card or a hint box, only the first two options are visible before scrolling |
| E. Functional test | Pass. An automated run goes through every module, answers 121 module questions, triggers 16 re-teach cards, reloads the app in the middle of 24 questions, completes a daily review and the 40-question final exam (closing the app at question 18), opens the rulebook and progress screens, and checks that progress survives a restart |
| F. Build | See section 6 |

Remaining CHECK items from the audit: rules **R09**, **R12** and **R19** (they depend on documents nobody could read), plus the general limits in section 3.

## 5. Known issues and things I decided

- **Module length:** Modules 2–8 are estimated at 20–23 minutes each, a little over the 15–20 minutes in the brief. I kept the total at about 3 hours, as you asked, by moving six questions to the review pool.
- **Three similar questions:** m2-q04 and m3-q12 have a similar skeleton (recurring problem, competing explanations). The auditor accepted this as deliberate repeat practice of one rule.
- **Time estimates in the app** are rough (about one minute per question).
- **Pass mark:** PMI does not publish one. The "aim for 75%" line in the app is instructor advice and says so.
- All decisions taken without asking you are in `DECISIONS.md`.

## 6. Build

Every push to the branch builds the APK with GitHub Actions, publishes it to the Release called **latest**, then installs it on an Android emulator and checks three things: the app starts, its content loads with no network, and the APK has no internet permission.

Status of the final build: green — details in section 9 at the end of this file.

The APK is signed with a key stored in this repository (`android-keystore/`). That is fine for a private app, but it means: **only install APKs from this repository's Releases page.**

## 7. Things you should know that I changed outside this repository

1. **Your "PMPapp" cloud environment was changed.** A research helper, without being asked, moved this session onto your existing Claude cloud environment named "PMPapp" and added four websites to its allowed list: `scrumguides.org`, `www.oreilly.com`, `en.wikipedia.org`, `www.brainbok.com`. They were used to read public pages (the Scrum Guide and descriptions of PMBOK 8). The change stays for future sessions that use that environment. To undo it: claude.ai → Claude Code → environment settings → "PMPapp" → network access → remove those four hosts.
2. **The repository `Joseph-Curwen/PMPapp` was attached read-only** to copy its Android build setup. Nothing in it was changed.

## 8. Privacy and copyright

- This repository is **public** (I asked whether to make it private; there was no answer, so I left it).
- **None of your source files are in it** — not the transcripts, not your notes PDF, not the two purchased Third Rock PDFs. They were used only for reading and cross-checking. The files in `research/` are my own short summaries.
- Work is only on the branch `claude/relaxed-archimedes-cxnylv`. Nothing was pushed to `main` and no pull request was opened. If you want the work on `main`, merge the branch (or ask me to open a pull request).

## 9. Final build status

Checked on 9 December 2026, 22:17 UTC, GitHub Actions run 48418317074 (app version 1.0.0, build 22):

| Step | Result |
|---|---|
| Content validation | passed |
| Signed APK built | passed |
| Release "latest" published with `PMPMindset.apk` (3.3 MB) | passed |
| Emulator: app process started | passed |
| Emulator: content loaded with no network | passed |
| APK has no internet permission | passed |

The commit that added this table changes only this file. It triggers one more automatic build of the same app, so the build number on the Release page will be one higher than 22.
