# Decisions

Decisions we agreed on, newest first. Each one says what we chose, what else we looked at, and why.

---

## 2026-12-10 · Phone-call scene: "Thuis", A2, phone mode

**Decision.** A new place, **Thuis**, holds phone calls. Its first two scenes are an A2 call to the GP's practice to make an appointment: **Patiënt** (you call) and **Assistent** (you answer). The other person's lines play as audio first, and the text appears only after a tap on "Laat zien" (**phone mode**). The dialogue was approved on 10 Dec. It's in the scripts doc and in `docs/PLAN.md`.

**Options considered.**
- *Where:* a third scene at Huisarts · **a new place "Thuis"** · a separate "Huisartsenpraktijk, telefoon" place.
- *Level:* **A2 now, a harder call at B1 later** · B1 only.
- *Feel:* the normal player with a phone drawing · **phone mode (audio first, tap to read)**.

**Why.**
- Every place has two roles, and a third Huisarts scene would break that.
- Thuis can hold later calls too (gemeente, school, the landlord), and it fits "a new situation per level".
- A2 suits a short call that follows a predictable pattern. The messier call (spelling under pressure, calling back) is a natural B1 situation for the same place.
- Phone mode is the point of the scene. On a real call you can't read the other person, so the scene practises listening without reading. The text stays one tap away, so nobody gets stuck.

**Consequences.**
- It's the first scene with a choice that sends you down a different path: two right answers, each leading to a different next line.
- The tulip count assumes every player turn is on your path, so it needs a fix (see PLAN).
- The Assistent role is shown at the practice desk, while the place on the map stays Thuis.

---

## 2026-12-07 · Word learning: the word list and "words come back"

**Decision.** Each scene lists 3–8 key words. A word counts as learned once you've met it 7 or more times within its level (text + scenes + 1 for the flashcard). Place words are exempt. A test enforces this.

**Options considered.** Counting across all levels · **counting within the level** · no count, editorial judgement only.

**Why.** Words need to come back to stick (the Delft method research, see `reports/`). Counting within the level means a learner who starts at A2 still meets each word enough. A test stops later scene edits from quietly breaking it.

The full set of word-learning decisions (picture-first flashcards, match game, speaking on by default, translation only behind a tap) is in `docs/word-learning-design.md`.
