import type { Level, Scene } from "./types";

/**
 * One word of a language's word list. Scenes name the words they teach by `id` (see Scene.keyWords),
 * and every later feature (flashcards, the end-of-scene word list, the woordenboek) reads from here.
 */
export type LexiconEntry = {
  /** Base form, e.g. "pinnen", "koffie", "enkele reis". */
  id: string;
  /** Lower-case spellings that count as this word; a form may be several words ("enkele reis"). */
  forms: string[];
  /** The level that teaches the word. */
  level: Level;
  /**
   * A word that only makes sense at one place (e.g. "paskamer"). It is taught but does not have to
   * reach the recurrence target.
   */
  placeWord?: true;
};

/** How often a learner meets a word, for the recurrence check. */
export type Encounters = {
  /** Times the word appears in what characters say and in the right answers. */
  text: number;
  /** Scenes the word appears in; each scene's end-of-scene word list shows it once. */
  scenes: number;
  /** text + scenes + 1 for the word's flashcard. */
  total: number;
};

/** Encounters a key word needs within its level (research puts the threshold at about 7 to 10). */
export const ENCOUNTER_TARGET = 7;

/** Lower-case words of a text, keeping Dutch letters such as é and ë. */
export function tokenize(text: string): string[] {
  return text.toLowerCase().match(/[a-zà-öø-ÿ]+/g) ?? [];
}

/** The text a learner meets in a scene: what characters say and the right answers. Wrong answers are left out. */
export function sceneTexts(scene: Scene): string[] {
  const texts: string[] = [];
  for (const turn of Object.values(scene.turns)) {
    if (turn.kind === "player") {
      if (turn.prompt) texts.push(turn.prompt);
      for (const c of turn.choices) if (c.correct) texts.push(c.label);
    } else {
      texts.push(turn.text);
    }
  }
  return texts;
}

/** Times any of the entry's forms appears in the tokens, as whole words. */
export function countForms(tokens: string[], entry: LexiconEntry): number {
  let n = 0;
  for (const form of entry.forms) {
    const parts = form.split(" ");
    for (let i = 0; i + parts.length <= tokens.length; i++) {
      if (parts.every((p, j) => tokens[i + j] === p)) n++;
    }
  }
  return n;
}

/** Encounters of each entry across the given scenes (normally the scenes of one level). */
export function countEncounters(scenes: Scene[], lexicon: LexiconEntry[]): Map<string, Encounters> {
  const tokensPerScene = scenes.map((s) => tokenize(sceneTexts(s).join(" ")));
  const result = new Map<string, Encounters>();
  for (const entry of lexicon) {
    let text = 0;
    let inScenes = 0;
    for (const tokens of tokensPerScene) {
      const n = countForms(tokens, entry);
      text += n;
      if (n > 0) inScenes++;
    }
    result.set(entry.id, { text, scenes: inScenes, total: text + inScenes + 1 });
  }
  return result;
}

/**
 * Problems with the key words of one level's scenes: unknown ids, words of another level, key words a
 * scene lists but never uses, and key words (not place words) below the encounter target.
 * Returns an empty list when the level is fine.
 */
export function checkKeyWords(level: Level, scenes: Scene[], lexicon: LexiconEntry[]): string[] {
  const problems: string[] = [];
  const byId = new Map(lexicon.map((e) => [e.id, e]));
  const taught = new Map<string, LexiconEntry>();

  for (const scene of scenes) {
    const tokens = tokenize(sceneTexts(scene).join(" "));
    for (const id of scene.keyWords ?? []) {
      const entry = byId.get(id);
      if (!entry) {
        problems.push(`${scene.id}: key word "${id}" is not in the word list`);
        continue;
      }
      if (entry.level !== level) {
        problems.push(`${scene.id}: key word "${id}" is ${entry.level}, but the scene is ${level}`);
      }
      if (countForms(tokens, entry) === 0) problems.push(`${scene.id}: key word "${id}" is not used in the scene`);
      taught.set(id, entry);
    }
  }

  const encounters = countEncounters(scenes, [...taught.values()]);
  for (const entry of taught.values()) {
    const e = encounters.get(entry.id);
    if (!entry.placeWord && e && e.total < ENCOUNTER_TARGET) {
      problems.push(`"${entry.id}" is met ${e.total} times in ${level} (${e.text} in text, ${e.scenes} scenes, 1 flashcard); needs ${ENCOUNTER_TARGET}`);
    }
  }
  return problems;
}
