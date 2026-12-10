# Plan

Small tasks, 30–90 minutes each, in order. 🎓 marks tasks that are good for learning something new.

## Phone-call scene: Thuis (A2)

Approved on 10 Dec 2026; see `docs/DECISIONS.md`. The approved lines are in the scripts doc ("Thuis" under A2). Copy them exactly, because they've been checked for word recurrence.

- [ ] **1. Two new words** (30 min). Add `bellen` (forms *bellen, bel, belt*) and `morgen` to `src/scenes/nl/lexicon.ts`, both A2.
  - *Note:* "bel ik af" tokenizes as *bel*, but "afbellen" is one token and won't count.
- [ ] **2. Scene file `thuis-patient.ts`** (60 min) 🎓 *branching scene data.*
  - Turn 8 has two right answers with different `next` turns, and both paths meet again at turn 10.
  - Run `WORD_REPORT=1 npx jest words` afterwards. Expect bellen ≥ 7 and morgen ≥ 7.
- [ ] **3. Scene file `thuis-assistent.ts`** (45 min). Straight line; same steps as task 2.
- [ ] **4. Tulips for branching scenes** (60–90 min) 🎓 *walking a graph.*
  - `playerTurnCount` in `src/engine/selectors.ts` counts every player turn. In `thuis-patient`, the "ja" path skips turn 9c, so the tulips never fill up.
  - Decide what "total" should mean: the shortest path, the path taken so far plus what's left, or something else. Then write the test first.
- [ ] **5. `phone` flag on the scene type** (30 min). Add `phone?: boolean` to `Scene` in `src/engine/types.ts`, set it on both Thuis scenes, and extend `validate.ts` if it's needed.
- [ ] **6. Phone mode in the player** (90 min) 🎓 *conditional UI + accessibility.*
  - When the flag is on, the NPC line plays as audio. Its text stays hidden behind a "Laat zien" button, and "Speel opnieuw" stays available.
  - **Accessibility:** give the button a clear label. Decide what a screen reader hears before the tap. Make sure the hidden text doesn't get read out early.
- [ ] **7. Test phone mode** (45 min). A component test showing that the text is hidden until "Laat zien" is pressed and shown afterwards.
- [ ] **8. Place "Thuis" on the map** (45–60 min).
  - Add the place to `src/scenes/nl/places.ts` (level A2) with its door and label positions.
  - Check where it falls in the unlock order. This ties into the open question about Station (A2) unlocking after the B1 places.
- [ ] **9. Art** (write-it mode, if you like): a Thuis spot on the map, a phone pose for the characters, and a practice-desk background.
- [ ] **10. Device check** (30 min). Does the Dutch voice read "B, A, K, K, E, R" as letters? If not, change that step (see DECISIONS).
- [ ] **11. Badges and README** (30 min). Name both badges, then add Thuis and phone mode to the README in the same PR.
