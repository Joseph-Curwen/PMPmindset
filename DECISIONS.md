# Decisions log

Decisions taken without asking, per the brief (section 0a). Newest at the bottom.

| # | Hat | Decision | Why |
|---|-----|----------|-----|
| 1 | Engineer | Stack: plain HTML/CSS/JavaScript web app (no framework, no bundler) wrapped with Capacitor for Android. | Every screen can be rendered and screenshotted in a 360×800 browser viewport; nothing to compile except the Android wrapper; same proven CI approach as the PMPapp repo. |
| 2 | Engineer | Source files (transcripts, notes PDF, purchased study notes) are NOT committed. Only my own paraphrased digests are in `research/`. | The repository is public and the question about making it private was not answered; the materials are copyrighted. `.gitignore` blocks `sources/` and all PDFs. |
| 3 | Engineer | Work only on branch `claude/relaxed-archimedes-cxnylv`; builds and the Release come from it. | Permission to push to `main` was asked but not answered. |
| 4 | Engineer | Minimum Android version 8.0 (API 26). | Owner's phone runs Android 16; API 26 is the proven setting from PMPapp. |
| 5 | Engineer | A fixed signing key is committed in `android-keystore/`. | Updates install over the old version without losing progress. The key protects nothing valuable (private sideloaded app); only install APKs from this repository's Releases. |
| 6 | Engineer | The app has no INTERNET permission. A CI job installs the APK on an emulator and screenshots it to prove it runs without it. | Brief section 2: fully offline. |
| 7 | Designer | English only; light and dark mode, following the phone setting with a manual override. | Owner's answer at session start. |
| 8 | Instructor | Two extra files were uploaded (Third Rock "PMP Exam Cheat Sheet 2026" and "Full Version PMP Study Notes 2026"). They are treated as a tier-3 instructor source (below PMI material and equal to the transcripts), used for cross-checking only, never copied. | They are aligned to the 2026 exam, which helps where the older transcripts are silent. |
| 9 | Teacher | Modules 3–8 have 10 practice + 3 interleaved questions (not 11 + 3); the six removed questions moved to the review pool. Estimated course time 177 min (about 3 h) plus the final exam. | Owner asked mid-session that teaching time stay around 2–3 h. The estimate assumes 200 words/min reading, 25 s to decide and reading the feedback on every question; a faster reader finishes in about 2.5 h. |
| 10 | Instructor | Every PMBOK 8 reference is tagged `CHECK`; no section or page numbers are cited. ECO task numbers are taken from the 2026 ECO PDF, which was read in full. | PMBOK 8 was not supplied and is a paid publication. |
| 11 | Teacher | 25 rules instead of 20–25 'roughly': the three exam-technique rules (R01–R03) are counted as rules so that their questions can be tracked like the others. | Keeps per-rule statistics meaningful. |
