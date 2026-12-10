import type { LexiconEntry } from "@/engine/words";

/**
 * The Dutch word list: every word a scene teaches, with the spellings that count as that word.
 * Grammar words (de, ik, is) and greetings are not listed; they come back on their own.
 * Pictures, articles and translations are added with the flashcards (docs/word-learning-design.md).
 */
export const lexiconNl: LexiconEntry[] = [
  // A1: koffiebar, supermarkt, markt
  { id: "koffie", forms: ["koffie"], level: "A1" },
  { id: "melk", forms: ["melk"], level: "A1" },
  { id: "zwart", forms: ["zwart"], level: "A1" },
  { id: "pinnen", forms: ["pinnen", "pin", "pint"], level: "A1" },
  { id: "contant", forms: ["contant"], level: "A1" },
  { id: "tas", forms: ["tas"], level: "A1" },
  { id: "bon", forms: ["bon"], level: "A1" },
  { id: "kaas", forms: ["kaas"], level: "A1" },
  { id: "jong", forms: ["jong", "jonge"], level: "A1" },
  { id: "oud", forms: ["oud", "oude"], level: "A1" },
  { id: "lekker", forms: ["lekker"], level: "A1" },
  { id: "proeven", forms: ["proeven", "proef", "proeft"], level: "A1", placeWord: true },
  { id: "ons", forms: ["ons"], level: "A1", placeWord: true },
  { id: "pond", forms: ["pond"], level: "A1", placeWord: true },

  // A2: kledingwinkel, huisarts, station
  { id: "maat", forms: ["maat"], level: "A2" },
  { id: "passen", forms: ["passen", "past"], level: "A2" },
  { id: "kosten", forms: ["kosten", "kost"], level: "A2" },
  { id: "betalen", forms: ["betalen", "betaal", "betaalt"], level: "A2" },
  { id: "pijn", forms: ["pijn"], level: "A2" },
  { id: "dokter", forms: ["dokter"], level: "A2" },
  { id: "afspraak", forms: ["afspraak"], level: "A2" },
  { id: "kaartje", forms: ["kaartje", "kaartjes"], level: "A2" },
  { id: "perron", forms: ["perron"], level: "A2" },
  { id: "trein", forms: ["trein"], level: "A2" },
  { id: "enkele reis", forms: ["enkele reis"], level: "A2" },
  { id: "trui", forms: ["trui"], level: "A2", placeWord: true },
  { id: "jas", forms: ["jas"], level: "A2", placeWord: true },
  { id: "paskamer", forms: ["paskamer"], level: "A2", placeWord: true },
  { id: "ruilen", forms: ["ruilen"], level: "A2", placeWord: true },
  { id: "retour", forms: ["retour"], level: "A2", placeWord: true },
  { id: "vertrekken", forms: ["vertrekken", "vertrekt"], level: "A2", placeWord: true },
  { id: "vertraging", forms: ["vertraging"], level: "A2", placeWord: true },
  { id: "koorts", forms: ["koorts"], level: "A2", placeWord: true },
  { id: "ziek", forms: ["ziek"], level: "A2", placeWord: true },
  { id: "terugkomen", forms: ["terugkomen"], level: "A2", placeWord: true },

  // B1: ziekenhuis, school
  { id: "geboortedatum", forms: ["geboortedatum"], level: "B1" },
  { id: "zorgpas", forms: ["zorgpas"], level: "B1" },
  { id: "verdieping", forms: ["verdieping"], level: "B1" },
  { id: "lift", forms: ["lift"], level: "B1" },
  { id: "omdat", forms: ["omdat"], level: "B1" },
  { id: "klas", forms: ["klas"], level: "B1" },
  { id: "thuis", forms: ["thuis"], level: "B1" },
  { id: "melden", forms: ["melden", "meld"], level: "B1", placeWord: true },
  { id: "balie", forms: ["balie"], level: "B1", placeWord: true },
  { id: "afdeling", forms: ["afdeling"], level: "B1", placeWord: true },
  { id: "rolstoel", forms: ["rolstoel"], level: "B1", placeWord: true },
  { id: "rekenen", forms: ["rekenen"], level: "B1", placeWord: true },
  { id: "oefenen", forms: ["oefenen"], level: "B1", placeWord: true },
];
