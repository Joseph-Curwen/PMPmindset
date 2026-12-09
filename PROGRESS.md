# Progress

**If the session restarts: read this file first, then DECISIONS.md, then continue from "Next".**

## Done
- [x] Start-of-session questions asked; owner answered: sources attached in chat, Android 16, dark mode, English only, offline, APK download; total teaching time must stay around 2–3 h.
- [x] Step 1: source digests and PMI research (`research/`), `content/rules.json` → `content/RULEBOOK.md` (25 rules, conflicts resolved).
- [x] Step 2: app skeleton, GitHub Actions build, first green build with APK in Release "latest".
- [x] Step 3: `design/UX_SPEC.md`, all screens built (`app/`), screenshot + click-through script (`scripts/screenshots.mjs`), contrast check (`scripts/contrast.mjs`).
- [x] Step 4: Modules 0 and 1 written; audited (`audit/AUDIT_M0_M1.md`) and cold-answer tested (`audit/COLD_M0_M1.md`); fixes applied; lessons added to `content/AUTHORING.md`.

## In progress
- [ ] Step 5: Modules 2–8 (`content/module_mN.json`, `questions_mN.json`), final exam (`questions_final.json`), review pool (`questions_review_a.json`, `questions_review_b.json`) — written by parallel writers following `content/AUTHORING.md`. Check which files exist; re-commission any that are missing.

## Next
- Step 6: `npm run validate -- --strict`; independent PMI audit of everything → `audit/AUDIT_REPORT.md`; cold-answer test; UX review of screenshots; functional click-through; fix; re-audit changed items.
- Step 7: final build, Release with APK, commit screenshots to `design/screenshots/`, write `HANDOVER.md`, list CHECK items in `content/CHECK_LIST.md`.

## How to work on this repo
- `npm run build` assembles `www/` from `app/` + `content/*.json`; `npm run validate` checks content; `node scripts/build-rulebook.mjs` regenerates RULEBOOK.md.
- Screenshots: `NODE_PATH=$(npm root -g) node scripts/screenshots.mjs design/screenshots 2`.
- CI: `.github/workflows/android.yml` builds the APK on every push, publishes Release "latest", then runs an emulator smoke test. Job logs cannot be downloaded from this environment; read step names/conclusions via `gh api repos/Joseph-Curwen/PMPmindset/actions/runs/<id>/jobs`.

## Blockers / notes
- Source files live only in the session upload folder (not in the repo). If they are gone after a restart, work from `research/*_digest.md`.
- PMBOK 8 and the Agile Practice Guide were not available: all PMBOK 8 references are tagged CHECK.
- A research helper moved this session onto the owner's "PMPapp" cloud environment and added four hosts to its allowlist (scrumguides.org, www.oreilly.com, en.wikipedia.org, www.brainbok.com). Must be reported in HANDOVER.md.
