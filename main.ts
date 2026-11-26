// Five Seconds to Explain the Glass — make.fun entry.
// Writes the cat's one-sentence defence to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It sat in my sunbeam judging my life choices, so I demoted it to floor duty \u2014 you\u2019re welcome.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Self-checking gate: UTF-8 text, 1-200 characters, not only whitespace,
// single line, and the file on disk must round-trip byte-identical.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  console.error(`gate failed: entry is ${chars} characters (must be 1-200)`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("gate failed: entry is only whitespace");
  process.exit(1);
}
if (/[\r\n]/.test(ENTRY)) {
  console.error("gate failed: entry must be a single line");
  process.exit(1);
}
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  console.error("gate failed: entry.txt does not round-trip byte-identical");
  process.exit(1);
}

console.log(ENTRY);
console.log(`gate ok: ${chars} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
