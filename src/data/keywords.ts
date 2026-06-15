/**
 * KEYWORDS — researched primary set + programmatically generated long-tail.
 * ───────────────────────────────────────────────────────────────────────────
 * This file is the SEO source of truth for keyword strategy. The primary set is
 * curated; the long-tail set is generated from {course}×{audience}×{country}
 * patterns to comfortably exceed 100 targets. Use these to inform page copy,
 * metadata and future blog topics. (Not all need their own page — many are
 * naturally covered by course + blog content in the topic-cluster model.)
 */

export const primaryKeywords: string[] = [
  "online Quran classes",
  "learn Quran online",
  "online Quran teacher",
  "online Quran academy",
  "Quran classes for kids",
  "Quran tutor online",
  "Hifz course online",
  "Quran memorization online",
  "Tajweed classes online",
  "Noorani Qaida online",
  "online Arabic classes",
  "learn Arabic online",
  "Islamic studies online",
  "Quran classes for adults",
  "female Quran teacher online",
  "online Quran classes USA",
  "online Quran classes UK",
  "online Quran classes Canada",
  "online Quran classes Australia",
  "online Quran classes UAE",
  "Quran tutor USA",
  "Quran tutor UK",
  "Quran for beginners online",
  "Quran translation course online",
  "Tafseer course online",
  "Ijazah online",
  "Quran classes for sisters",
  "revert Muslim Quran classes",
  "one-on-one Quran classes",
  "best online Quran academy",
  "Quran reading for kids",
  "spoken Arabic online",
  "Quranic Arabic course",
  "Seerah course online",
  "Hadith course online",
  "Salah and Dua course",
  "family Quran classes",
  "online Quran classes for ladies",
  "Quran classes near me online",
  "affordable online Quran classes",
  "certified Quran teachers online",
  "Quran classes with Tajweed",
  "online madrasa",
  "Quran academy for kids",
  "learn Quran with Tajweed online",
  "Quran lessons online",
  "Quran teacher for kids",
  "advanced Tajweed certification",
  "Ramadan Quran course",
];

// Generation inputs ----------------------------------------------------------

const topics = [
  "Quran classes",
  "Tajweed classes",
  "Hifz program",
  "Noorani Qaida",
  "Arabic classes",
  "Quran memorization",
  "Islamic studies",
  "Quran reading",
];

const audiences = ["kids", "adults", "sisters", "beginners", "reverts", "families"];

const countries = ["USA", "UK", "Canada", "Australia", "UAE"];

/**
 * Generate long-tail keywords by combining topic × audience × country.
 * e.g. "Tajweed classes for kids in USA".
 */
export function generateLongTailKeywords(): string[] {
  const out = new Set<string>();
  for (const topic of topics) {
    for (const audience of audiences) {
      out.add(`${topic} for ${audience} online`);
      for (const country of countries) {
        out.add(`${topic} for ${audience} in ${country}`);
      }
    }
    for (const country of countries) {
      out.add(`online ${topic} in ${country}`);
    }
  }
  return Array.from(out);
}

export const longTailKeywords = generateLongTailKeywords();

/** All keywords combined and de-duplicated (100+ total). */
export const allKeywords: string[] = Array.from(
  new Set([...primaryKeywords, ...longTailKeywords])
);
