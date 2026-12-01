// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes one unapologetic sentence from a housecat to /output/entry.txt.
// Pure Node standard library only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I'm not sorry \u2014 your mug was squatting on the warmest keys of my keyboard, so I tipped it over to reclaim my bed.";

function selfCheck(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${trimmed.length}`);
  }
  // Exactly one sentence: a single terminal period and no other sentence-ending punctuation.
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !trimmed.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending with a period");
  }
  if (/\s{2,}/.test(trimmed)) {
    throw new Error("entry contains a run of whitespace");
  }
}

selfCheck(SENTENCE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");

// Read the file back and confirm it matches what we intended to write.
const written = readFileSync("/output/entry.txt", "utf8");
if (written.trim() !== SENTENCE) {
  throw new Error("verification failed: /output/entry.txt does not match the sentence");
}
selfCheck(written);
console.log(`Wrote and verified ${SENTENCE.length} characters to /output/entry.txt`);
