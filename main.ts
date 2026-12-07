// The End Is Nigh: Funniest Doomsday Prediction
// Writes a single original one-line doomsday prediction to /output/entry.txt.
// No network, no external APIs, no dependencies: only Node's built-in fs/path.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The joke is built in parts so the date and the reason stay one idea:
// the date (Pi Day, March 14, 2027) is exactly what the punchline needs.
// buildEntryLine() assembles the single line from those parts; it takes
// no input and returns the finished line, unchanged in wording.
function buildEntryLine(): string {
  const date = "March 14, 2027 — Pi Day";
  const reason =
    "mathematicians finally calculate pi exactly, and the universe crashes trying to round it up.";
  return `The world ends on ${date}: ${reason}`;
}

const ENTRY = buildEntryLine();

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate: mirror the scorer's checks before writing anything, so a bad
// line fails loudly here instead of scoring 0 on the server.
// - 1 to 200 characters (the gate's range), counted in code points
// - not only whitespace
// - exactly one line (no embedded newline)
const entryLength = [...ENTRY].length;
if (entryLength < 1 || entryLength > 200) {
  throw new Error(`entry is ${entryLength} characters, must be 1-200`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be blank");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, ENTRY + "\n", "utf8");
console.log(`Wrote ${outFile} (${[...ENTRY].length} characters)`);
