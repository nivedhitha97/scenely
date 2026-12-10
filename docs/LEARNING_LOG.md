# Learning log

One entry per task or session: what was built, who wrote it (**me**, **pair** or **Claude**), what I learned and what was hard. This is the honest record behind my CV.

---

## 2026-12-10 · SCN-27: CI on every pull request

**Who wrote it:** **Claude**, in "write it" mode (setup work). I review it.

**What was built.**
- `.github/workflows/ci.yml` runs typecheck, lint and tests on pull requests into `develop` and `main`, and on pushes to `develop`.
- Node 24 with the npm cache. A newer push cancels the older run. Read-only permissions.
- A README note under "Checks".

**What I learned.**
- CI should need no secrets. A clean clone with no `.env.local`, no Firebase files and no generated `expo-env.d.ts` passes all 152 tests, so the workflow stays simple and safe for pull requests.

**What was hard.** Nothing yet. Check the first real run on GitHub.

---

## 2026-12-10 · SCN-59: word list and "words come back"

**Who wrote it:** **Claude**. I decided the design and approved every dialogue change. The code, the tests and the scene edits were written by Claude.

**What was built.**
- `src/engine/words.ts`: tokenizer, encounter counting and the key-word check.
- `src/scenes/nl/lexicon.ts`: 48 Dutch words with their forms and levels.
- `keyWords` added to all 16 scenes.
- A level on each place.
- A test that fails if a key word is met fewer than 7 times within its level.
- 38 approved line edits across 15 scenes so words come back.
- README section "Words come back".

**Decisions I made.**
- Count within the level.
- Place words are exempt.
- Translations only on flashcards and in the woordenboek, behind a tap.
- See `docs/DECISIONS.md`.

**What I learned.**
- Spaced recurrence (from the Delft method research) can be turned into a rule a test enforces, so content edits can't quietly break it.
- A pure function over scene data is easy to test and keeps the rule out of the UI.

**What was hard.**
- Changing scene lines without making the dialogue unnatural.
- One proposed count was wrong (*afspraak* came to 6), and the test caught it before merge.
