import { WORD, isValid } from "./word.ts";

// Print the single word to stdout; the harness copies stdout into /output/entry.txt.
// v2: the gate also refuses whitespace-only text and any control character, and
// a one-word portrait must not sneak in a trailing period as punctuation.
if (!isValid(WORD)) {
  throw new Error("entry failed the 1-30 character gate");
}
if (WORD !== WORD.trim() || /[\u0000-\u001f\u007f\u2028\u2029]/.test(WORD)) {
  throw new Error("one word means no surrounding space or control characters");
}
console.log(WORD);
