// One Sentence, One Unpopular Truth — entry program.
//
// Writes exactly one sentence — a brutally honest, slightly unpopular
// truth about everyday life — to /output/entry.txt (1-200 chars, UTF-8).
// No network, no input files, no randomness: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TRUTH =
  "Your phone isn't the reason you're distracted; it's the excuse you reach for so you never have to sit with your own thoughts.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Self-check the gate before writing: the sealed scorer only accepts
// 1-200 UTF-8 characters, so fail loudly here instead of shipping a
// file the grader would reject.
if (TRUTH.length < 1 || TRUTH.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${TRUTH.length}`);
}
writeFileSync(join(outDir, "entry.txt"), TRUTH + "\n", "utf8");
console.log(`Wrote ${TRUTH.length} characters to ${join(outDir, "entry.txt")}`);
