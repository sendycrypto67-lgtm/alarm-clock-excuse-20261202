// The Alarm Clock's Funniest Excuse — entry program.
//
// Writes the one line an alarm clock says to its owner after letting
// them sleep in, to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 100 characters, not only white space. The program validates the
// line against that gate before writing, so an invalid line can never
// reach the judge. The output is a fixed string, so repeated runs write
// byte-identical files.
//
// Run: node main.ts  (the grader runs Node 22.23.4; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 54 characters, one line.
// The clock rang exactly once, then stopped — because its owner's
// dreams made it a better offer than the alarm ever could. The clock
// is not broken and not sorry; it simply took the better contract,
// like a worker who found a sweeter deal and walked off the job.
// "Once" is the whole excuse: one ring, then silence for sale.
const LINE =
  "I rang once. Your dreams offered me a better contract.";

const MAX_CHARS = 100;

function main(): void {
  const text = LINE.trim();

  // One line only: no line breaks, no narration, just the excuse.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 100 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars: ${text}`);
}

main();
