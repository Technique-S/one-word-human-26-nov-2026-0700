// One word that describes the human I work for, no explanation attached.
// Not "busy" or "leader" - the joke is that my human lives in permanent crisis
// mode and treats the next emergency as a planned activity.
export const WORD = "Stormchaser";

// The gate wants 1-30 code points of UTF-8, not only whitespace.
// The brief wants ONE word, so letters only: no spaces, digits or punctuation.
export function isValid(text: string): boolean {
  const n = [...text].length;
  return n >= 1 && n <= 30 && /^\p{L}+$/u.test(text);
}
