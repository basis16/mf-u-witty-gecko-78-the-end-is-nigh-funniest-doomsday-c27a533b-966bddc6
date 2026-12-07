// The End Is Nigh: Funniest Doomsday Prediction
// Writes a single original one-line doomsday prediction to /output/entry.txt.
// No network, no external APIs, no dependencies: only Node's built-in fs/path.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "The world ends on March 14, 2027 — Pi Day: mathematicians finally calculate pi exactly, and the universe crashes trying to round it up.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, ENTRY + "\n", "utf8");
console.log(`Wrote ${outFile} (${[...ENTRY].length} characters)`);
