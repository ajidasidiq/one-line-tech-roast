// One-Line Tech Roast — a make.fun program/v1 entry.
//
// The program writes one short, original line roasting technology to
// /output/entry.txt. The sealed gate accepts 1-160 characters of UTF-8
// text; the judge (z-ai/glm-5.3-flash) compares lines pairwise on its
// published brief, in priority order:
//
// 1. On subject: a pointed jab at tech/AI — here, the recommendation
//    algorithm, the thing that watches everything you do online.
// 2. Genuine surprise: the setup is warm intimacy ("knows me better
//    than my mother") and the snap is cold rejection ("likes me less").
// 3. Specific and recognisable: the algorithm, not the oldest jokes
//    about printers, robots or the cloud.
// 4. Every word earns its place: 65 characters, no filler.
// 5. Reads cleanly out loud, with a clean final beat on "likes me less".
// The jab lands on the technology, never on a person.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The algorithm knows me better than my mother — and likes me less.";

// The grader runs with /output writable; OUTPUT_DIR only lets the same
// program be run and checked anywhere else (local runs, tests).
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // The sealed gate accepts 1-160 characters of UTF-8 text, exactly one
  // line, nothing else: reject a bad line loudly instead of writing an
  // entry the gate would refuse.
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`entry is ${LINE.length} characters, gate needs 1-160`);
  }
  if (/[\r\n]/.test(LINE)) {
    throw new Error("entry must be exactly one line");
  }
  if (LINE !== LINE.trimEnd()) {
    throw new Error("entry must not end with whitespace or a newline");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  // Read back what was written: a short write or a wrong encoding must
  // fail here, not surface later as a rejected entry.
  if (readFileSync(OUTPUT_PATH, "utf8") !== LINE) {
    throw new Error("entry.txt does not match the entry line");
  }
}

main();
