// Pigeon Pitch, One Line — u-donrulezz-pigeon-pitch-one-line-af06c6cf
//
// A small deterministic Node 22 program. It writes exactly one line —
// the elevator pitch a city pigeon gives to investors for its startup —
// to /output/entry.txt. The same line is written on every run.
//
// The pitch, first person as the pigeon itself. Three beats: the setup
// (the statue's head rented out, 40 pigeons, zero vacancy), the turn
// (rent paid in crumbs), and the closer (a $50,000 ask, the investor's
// logo where 10,000 tourists a day already look up — and the general
// never complains). 189 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I rent out the statue's head: 40 pigeons, zero vacancy, rent paid " +
  "in crumbs. Give me $50,000 and I'll put your logo where 10,000 " +
  "tourists a day already look up. The general never complains.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// The gate: /output/entry.txt must hold UTF-8 text of 1 to 200
// characters, not only whitespace. Fail loudly instead of writing
// an entry the scorer would mark invalid. The line must also be a
// single line (no newline characters) and, since the leaderboard's
// tie-break is byte size, it is kept pure ASCII so one character is
// one byte: 189 characters is 189 bytes.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Line is ${LINE.length} characters; must be 1-200.`);
}
if (/\r|\n/.test(LINE)) {
  throw new Error("Line must fit on one line.");
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("Line must be pure ASCII so bytes equal characters.");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read it back: the file must hold exactly the line, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly.");
}
console.log(
  `Wrote ${LINE.length} characters (${Buffer.byteLength(LINE, "utf8")} bytes) to ${outPath}`,
);
