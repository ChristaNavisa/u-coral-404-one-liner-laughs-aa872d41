// Stealing My Own Groceries — One-Liner Laughs (u-coral-404-one-liner-laughs-aa872d41)
//
// The entry is one fixed line. Setup up front, reversal in the last words:
// a self-checkout accuses the shopper of stealing the very groceries they own.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The self-checkout accused me of stealing my own groceries.";

// The gate only accepts 1–200 characters of non-whitespace UTF-8 text.
// Refuse to write anything that would fail it instead of failing silently.
if ([...LINE].length < 1 || [...LINE].length > 200 || !/\S/.test(LINE)) {
  throw new Error("entry line fails the 1-200 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
