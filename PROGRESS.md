# Progress

**If the session restarts: read this file first, then DECISIONS.md, then continue from "Next".**

## Done
- [x] Start-of-session questions asked; owner answered: sources attached in chat, Android 16, dark mode, English only, offline, APK download; total teaching time must stay around 2–3 h.
- [x] Step 1: source digests and PMI research (`research/`), `content/rules.json` → `content/RULEBOOK.md` (25 rules, conflicts resolved).
- [x] Step 2: app skeleton, GitHub Actions build, first green build with APK in Release "latest".
- [x] Step 3: `design/UX_SPEC.md`, all screens built (`app/`), screenshot + click-through script (`scripts/screenshots.mjs`), contrast check (`scripts/contrast.mjs`).
- [x] Step 4: Modules 0 and 1 written; audited (`audit/AUDIT_M0_M1.md`) and cold-answer tested (`audit/COLD_M0_M1.md`); fixes applied; lessons added to `content/AUTHORING.md`.

- [x] Step 5: Modules 2–8, final exam (40), review pool (66) written; 211 questions; `npm run validate -- --strict` passes.
- [x] Step 6 (partly): PMI audit batches B1–B6 (`audit/parts/AUDIT_B*.md`), all 37 fixes applied (`audit/parts/FIXLOG_B*.json`); cold-answer tests b1–b7 all match (`audit/parts/cold_b*.json`); functional test passes (`scripts/functional-test.mjs`); screenshots in `design/screenshots/`; `content/CHECK_LIST.md` written.

- [x] Step 6: re-audit (`audit/parts/REAUDIT.md`) and UX review (`audit/UX_REVIEW.md`) done and fixes applied; `audit/AUDIT_REPORT.md`, `audit/CONTENT_CHECKS.md` written; version 1.0.0.
- [x] Step 7 (partly): `HANDOVER.md` written.

- [x] UX follow-up check done and fixes applied; final build green (build + emulator smoke test); APK in Release "latest"; `HANDOVER.md` complete.

## In progress
- Nothing. The build brief is complete.

## Next
- Optional, for the owner: check the items in `content/CHECK_LIST.md` against the PMBOK Guide 8th edition.

## How to work on this repo
- `npm run build` assembles `www/` from `app/` + `content/*.json`; `npm run validate` checks content; `node scripts/build-rulebook.mjs` regenerates RULEBOOK.md.
- Screenshots: `NODE_PATH=$(npm root -g) node scripts/screenshots.mjs design/screenshots 2`.
- CI: `.github/workflows/android.yml` builds the APK on every push, publishes Release "latest", then runs an emulator smoke test. Job logs cannot be downloaded from this environment; read step names/conclusions via `gh api repos/Joseph-Curwen/PMPmindset/actions/runs/<id>/jobs`.

## Blockers / notes
- Source files live only in the session upload folder (not in the repo). If they are gone after a restart, work from `research/*_digest.md`.
- PMBOK 8 and the Agile Practice Guide were not available: all PMBOK 8 references are tagged CHECK.
- A research helper moved this session onto the owner's "PMPapp" cloud environment and added four hosts to its allowlist (scrumguides.org, www.oreilly.com, en.wikipedia.org, www.brainbok.com). Must be reported in HANDOVER.md.
