import { scenesNl } from "@/scenes";
import { lexiconNl } from "@/scenes/nl/lexicon";
import { placesNl } from "@/scenes/nl/places";
import type { Level, Scene } from "../types";
import { checkKeyWords, countEncounters, countForms, sceneTexts, tokenize, type LexiconEntry } from "../words";

const scene = (id: string, keyWords: string[], lines: string[], wrong = "Een bier, alstublieft."): Scene => ({
  id,
  language: "nl-NL",
  scenario: { id, title: id },
  role: { id: "r", title: "R" },
  badge: { title: "B", message: "M", icon: "i" },
  background: "bg",
  character: "c",
  start: "a",
  keyWords,
  turns: {
    a: { kind: "npc", id: "a", speaker: "S", text: lines[0], animation: "x", next: "b" },
    b: {
      kind: "player",
      id: "b",
      choices: [
        { id: "ok", label: lines[1], icon: "i", correct: true, next: "c", reaction: "tick" },
        { id: "no", label: wrong, icon: "i", correct: false, next: "b", reaction: "cross" },
      ],
    },
    c: { kind: "end", id: "c", speaker: "S", text: lines[2] },
  },
});

const koffie: LexiconEntry = { id: "koffie", forms: ["koffie"], level: "A1" };

describe("tokenize and countForms", () => {
  it("splits on anything that is not a letter and keeps Dutch letters", () => {
    expect(tokenize("Eén koffie, alstublieft! Dat is €2,50.")).toEqual(["eén", "koffie", "alstublieft", "dat", "is"]);
  });

  it("counts whole words only, every form, and phrases of several words", () => {
    const pinnen: LexiconEntry = { id: "pinnen", forms: ["pinnen", "pin"], level: "A1" };
    expect(countForms(tokenize("Pinnen? Ja, ik pin. Pinautomaat."), pinnen)).toBe(2);
    const reis: LexiconEntry = { id: "enkele reis", forms: ["enkele reis"], level: "A2" };
    expect(countForms(tokenize("Een enkele reis of een reis terug?"), reis)).toBe(1);
  });
});

describe("countEncounters", () => {
  it("counts lines and right answers, not wrong answers, plus scenes and one flashcard", () => {
    const s = scene("s", ["koffie"], ["Koffie?", "Een koffie, graag.", "Alstublieft."], "Geen koffie.");
    expect(sceneTexts(s)).not.toContain("Geen koffie.");
    expect(countEncounters([s, s], [koffie]).get("koffie")).toEqual({ text: 4, scenes: 2, total: 7 });
  });
});

describe("checkKeyWords", () => {
  it("reports unknown words, the wrong level, unused key words and words below the target", () => {
    const s = scene("s", ["koffie", "thee", "melk"], ["Koffie?", "Ja.", "Alstublieft."]);
    const melk: LexiconEntry = { id: "melk", forms: ["melk"], level: "A2" };
    expect(checkKeyWords("A1", [s], [koffie, melk])).toEqual([
      's: key word "thee" is not in the word list',
      's: key word "melk" is A2, but the scene is A1',
      's: key word "melk" is not used in the scene',
      '"koffie" is met 3 times in A1 (1 in text, 1 scenes, 1 flashcard); needs 7',
      '"melk" is met 1 times in A1 (0 in text, 0 scenes, 1 flashcard); needs 7',
    ]);
  });

  it("lets place words fall short", () => {
    const s = scene("s", ["kaas"], ["Kaas?", "Ja.", "Alstublieft."]);
    expect(checkKeyWords("A1", [s], [{ id: "kaas", forms: ["kaas"], level: "A1", placeWord: true }])).toEqual([]);
  });
});

describe("Dutch word list", () => {
  const levelOf = (sceneId: string): Level => {
    const place = placesNl.find((p) => p.sceneIds.includes(sceneId));
    if (!place) throw new Error(`No place for scene ${sceneId}`);
    return place.level;
  };
  const levels = [...new Set(placesNl.map((p) => p.level))];
  const scenesAt = (level: Level) => scenesNl.filter((s) => levelOf(s.id) === level);

  it("has unique ids and lower-case forms", () => {
    const ids = lexiconNl.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of lexiconNl) for (const f of e.forms) expect(f).toBe(f.toLowerCase());
  });

  it("every scene lists its key words", () => {
    for (const s of scenesNl) expect(s.keyWords?.length).toBeGreaterThan(0);
  });

  it("every word in the list is taught by a scene of its level", () => {
    for (const e of lexiconNl) {
      const teaches = scenesAt(e.level).some((s) => s.keyWords?.includes(e.id));
      expect([e.id, teaches]).toEqual([e.id, true]);
    }
  });

  it.each(levels)("key words come back often enough within %s", (level) => {
    expect(checkKeyWords(level, scenesAt(level), lexiconNl)).toEqual([]);
  });

  // Prints how often each word is met per level: WORD_REPORT=1 npx jest words
  if (process.env.WORD_REPORT) {
    it("word report", () => {
      for (const level of levels) {
        const taught = lexiconNl.filter((e) => e.level === level);
        const counts = countEncounters(scenesAt(level), taught);
        const rows = taught.map((e) => {
          const c = counts.get(e.id)!;
          return `${e.id.padEnd(14)} ${String(c.total).padStart(2)}  (${c.text} text, ${c.scenes} scenes)${e.placeWord ? "  place word" : ""}`;
        });
        console.log(`${level}\n${rows.join("\n")}`);
      }
    });
  }
});
