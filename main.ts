// SPDX-License-Identifier: MIT
// One Word for Monday — deterministic emitter.
// Writes exactly one word to /output/entry.txt. No randomness, no deps.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Munday";

// Fail loudly rather than ever emitting an entry that breaks the gate:
// UTF-8, 1-20 chars, a single word with no spaces, not only whitespace,
// letters only (digits or punctuation would stop it reading as a name).
// The file is written with no trailing newline, so the entry is exactly
// the word, byte for byte. Any whitespace inside the word would make it
// two words, so it fails the gate too — the task asks for one word to
// replace Monday, not a phrase in disguise.
if (
  WORD.length < 1 ||
  WORD.length > 20 ||
  /\s/.test(WORD) ||
  /[^A-Za-z]/.test(WORD) ||
  WORD.trim() === "" ||
  WORD !== WORD.trim()
) {
  throw new Error("entry word violates the 1-20 char single-word gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
