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

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The algorithm knows me better than my mother — and likes me less.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // The sealed gate accepts 1-160 characters of UTF-8 text, nothing else.
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`entry is ${LINE.length} characters, gate needs 1-160`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();
