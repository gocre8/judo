// Word-by-word glossary for Japanese technique names.
// Sound changes (rendaku) are noted: kari→gari, koshi→goshi, kuruma→guruma, katame→gatame,
// kaeshi→gaeshi, kake→gake, shime→jime.

const glossary: Record<string, string> = {
  o: "large",
  ko: "small",
  soto: "outer",
  uchi: "inner",
  gari: "reap (kari)",
  mata: "inner thigh",
  harai: "sweep",
  goshi: "hip (koshi)",
  koshi: "hip",
  tai: "body",
  otoshi: "drop",
  tsuri: "lift",
  komi: "pull in",
  okuri: "following",
  ashi: "foot / leg",
  guruma: "wheel (kuruma)",
  de: "advancing",
  hiza: "knee",
  sasae: "support / prop",
  uki: "floating",
  seoi: "carry on the back",
  nage: "throw",
  tomoe: "circle",
  kesa: "scarf (monk's sash)",
  gatame: "hold / lock (katame)",
  kata: "shoulder",
  ude: "arm",
  hishigi: "break / crush",
  juji: "cross (十)",
  eri: "collar",
  jime: "choke (shime)",
  sukashi: "void / slip past",
  gaeshi: "counter (kaeshi)",
  tsubame: "swallow (bird)",
  ushiro: "rear",
  utsuri: "change / shift",
  gake: "hook (kake)",
  sumi: "corner",
  yoko: "side",
  shiho: "four directions",
};

// Compound words written as one word in technique names.
const compounds: Record<string, string[]> = {
  osoto: ["o", "soto"],
  ouchi: ["o", "uchi"],
  kosoto: ["ko", "soto"],
  kouchi: ["ko", "uchi"],
  okuriashi: ["okuri", "ashi"],
  deashi: ["de", "ashi"],
  tsurikomi: ["tsuri", "komi"],
};

export type NamePart = { word: string; meaning: string };

/** Returns the word-by-word breakdown, or null if any word is not in the glossary (e.g. BJJ names). */
export function getNameBreakdown(japaneseName: string): NamePart[] | null {
  const words = japaneseName.split(/[\s-]+/).filter(Boolean);
  const parts: NamePart[] = [];

  for (const word of words) {
    const lower = word.toLowerCase();
    const pieces = compounds[lower] ?? [lower];

    for (const piece of pieces) {
      const meaning = glossary[piece];
      if (!meaning) return null;
      parts.push({ word: piece, meaning });
    }
  }

  return parts.length > 0 ? parts : null;
}

export function formatNameBreakdown(japaneseName: string) {
  const parts = getNameBreakdown(japaneseName);
  return parts ? parts.map((part) => `${part.word} = ${part.meaning}`).join(" · ") : null;
}
