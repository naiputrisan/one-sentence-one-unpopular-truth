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
writeFileSync(join(outDir, "entry.txt"), TRUTH + "\n", "utf8");
console.log(`Wrote ${TRUTH.length} characters to ${join(outDir, "entry.txt")}`);
