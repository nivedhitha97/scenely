# Word learning and levels: agreed design

Status: **agreed direction, not built yet.** Agreed on 2026-12-03 after the Delft method research
(`../reports/Delft method vs Scenely.md` in the parent folder). Each step below gets its own
discussion of the details before it is built.

## Why

Scenely's 16 scenes use 329 different words. Only 62 of them appear 7 or more times, 134 appear
once, and 154 appear in only one scene. Research puts the number of encounters a word needs to
stick at about 7 to 10. The Delft method also prepares learners with the words (with a translation)
before they speak. This design brings both ideas into Scenely without changing what a scene is.

## Decisions

| # | Decision | Chosen | Not chosen |
|---|---|---|---|
| 1 | Flashcards before a scene | Word, picture and Dutch audio; the translation is **hidden until tapped**. English first; the learner can pick another native language once translations for it exist. | Translation always shown; no translation at all |
| 2 | Free speaking at higher levels | **Keyword check on the phone**: each turn lists what an answer must contain, matched against the speech-recognition transcript | On-device AI (later, maybe); paid cloud AI (ruled out) |
| 3 | Levels | **Same place, a new situation per level** (e.g. complaining about a wrong order at B1) | Same story with harder lines |
| 4 | Build order | The six steps below, in order | — |
| 5 | Flashcards are picture first | A big picture with the Dutch word and audio; the translation only on tap | Translation on the card |
| 6 | Where pictures come from | **Mix**: a free emoji set (MIT or Apache licence) for common objects, our own SVG drawings for Dutch-specific things (*zorgpas*, *perron*) | Only our own drawings; only emoji |
| 7 | Words with no picture (*afspraak*, *omdat*) | A still of the scene where the word appears, with the sentence | The sentence alone |
| 8 | Match the word to the picture | Tap a word, then its picture; 4 to 6 pairs; after the flashcards, on a scene's first play, only when the scene has 4 or more new key words with a picture; skippable on replays | Every scene; drag and drop |
| 9 | Speaking | On by default. Turning it off is an accessibility option in a **Toegankelijkheid** section of Instellingen, and onboarding asks once. Every feature works with speaking off; audio always stays on | — |

### Rule change

The rule "no translation features" now has one exception: **the flashcards before a scene and the
woordenboek may show a translation, hidden until the learner taps it.** Scenes themselves stay Dutch
only, with no translations and no English text. The README and `curriculum-nl.md` are updated in the
same PR as the step that first shows a translation (step 3).

Still in force: no paid services, free assets only, original dialogue, and asking before adding any
dependency not on the approved list.

## The shared foundation: one word list per language

All features hang off one Dutch word list (lexicon), stored as data like the scenes.

```ts
type LexiconEntry = {
  id: string;                 // base form, e.g. "hebben", "koffie"
  forms: string[];            // spellings that count as this word: "heb", "hebt", "heeft"
  level: "A0" | "A1" | "A2" | "B1" | "B2";
  image?: string;             // asset key; abstract words have none and use the example instead
  translations: Partial<Record<string, string>>; // by language code, e.g. { en: "coffee" }
};
```

Each scene gets a list of its **key words**: the content words it teaches, by lexicon id. Grammar
words such as *de*, *ik* and *is* are not tracked; they come back on their own.

## The six steps

### 1. Word list, key words per scene, recurrence check

- Add the lexicon for every key word in the current 16 scenes, plus `keyWords` on each scene.
- A word report (script) lists every key word: how often it appears and in which scenes.
- A test fails when a key word in a scene's list never appears in that scene's text, or appears in
  only one scene, unless the scene marks it as a one-off on purpose.
- Edit scene lines where needed so key words come back in later places. Changed lines go into the
  native-speaker review.
- **Players see no change.**

### 2. Words at the end of each scene

- The "Goed gedaan!" screen gets a "Woorden" section: new key words in this scene and words you
  used again, each with a play button.

### 3. Flashcards and matching before each scene

- Before a scene starts, a short deck of that scene's new key words. Each card is **picture first**:
  a big picture (or, for a word with no picture, a still of the scene with the sentence), the Dutch
  word with its article, and audio. Tapping the card shows the translation.
- Then, when the scene has 4 or more new key words with a picture, a **match** round: tap a word,
  then its picture. A right pair plays the word; a wrong one shakes and can be tried again.
- Two buttons: "Woorden bekijken" and "Direct spelen". Replays skip both by default.
- A native-language choice in onboarding and settings. English first. If a word has no translation
  in the chosen language, the card shows English, or nothing if the learner chose "Alleen Nederlands".
- Pictures: a free emoji set for common objects plus our own SVG drawings, credited in the README.
- Speaking moves into a **Toegankelijkheid** section ("Spreken uitzetten"), and onboarding asks once
  whether the learner wants to speak. Flashcards and matching work fully with speaking off.
- *Proposed, not yet agreed:* speaking in the flashcards and the match round (see open questions).

### 4. Words tracked per learner, and the woordenboek

- Progress records, per learner, each key word met: first seen, times seen, times said.
- Saved on the phone and synced with the account, like the rest of the progress. Existing progress is
  migrated (the words of already-completed scenes count as met once).
- A **Woordenboek** tab in the planned tab bar: every word met, searchable, with picture, audio, the
  sentence it came from (tap to replay), where you met it, how often you've seen it, and the
  hidden-until-tapped translation.

### 5. Levels per place

- Scenes get a `level`. Each place has two roles per level, and each level is a new situation.
- Higher-level scenes reuse the key words of the levels below.
- The map shows which level each place is at. This is mostly writing; the curriculum doc
  (`curriculum-nl.md`) already lists the can-do goals per level.

### 6. Free speaking with a keyword check

- At higher levels some player turns become "Zeg het zelf": no answer cards, the learner speaks.
- Each such turn lists what a good answer must contain, by lexicon id (so every form of the word
  counts), e.g. all of *koffie* and one of *melk / zwart*.
- A "Hulp" button shows the usual three answer cards.
- Speech recognition on learner Dutch is unreliable, so the check is lenient: missing small words
  are fine, and after two failed tries the answer cards appear.

## Open questions (to settle before each step)

- **Step 1:** Does the "7+ encounters" goal count across all scenes of the curriculum, or within the
  first level a word appears in? May existing scene lines be edited to reuse words?
- **Step 1 (settled):** "7+" counts within the level: times in the scene text (what characters say
  and the right answers) + scenes the word appears in + 1 for its flashcard. Place words that only
  make sense in one place may fall short. Existing lines may be edited; the approved edits are in
  SCN-59.
- **Step 3:** Which emoji set exactly. How speaking fits into the flashcards and the match round
  (proposal: say the word after hearing it on each card, never blocking; then say 2 or 3 pictured
  words from memory at the end of the match round).
- **Step 4:** Which languages after English, and who writes and checks their translations?
- **Step 5:** When does the next level of a place open: after that place's current level, or after
  all places at the current level?
- **Step 6:** How strict the keyword check is, tested on real learner speech.

## Testing

- Steps 1 and 6: unit tests on the lexicon, the recurrence check and the keyword matcher (pure
  functions, like the existing engine tests).
- Steps 2 to 5: engine tests for the data and progress changes, plus a run in the iOS simulator and on
  the Android test build.
