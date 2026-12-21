// Your Fridge Writes Your Dating Profile — make.fun entry.
// One line only: the dating profile a fridge writes about its
// owner, judged on punchline first, then specific and surprising
// fridge observations, then an earnest dating-profile voice, all
// in a single sentence that fits in one breath.
//
// Drafts weighed against those criteria (and kept near or under
// 80 characters, the length where one-line jokes stay instant):
//  1. Half an onion as the "other half", wrapped since June —
//     cute and visual, but a cute observation, not a hard punch.
//  2. Never ghosts, still checks on an April yogurt — dating
//     slang lands, yet the fridge itself barely speaks.
//  3. Twelve condiments and nothing to put them on — clean
//     list gag, but condiment shelves are well-trodden ground.
//  4. Cheese that already grew old, visited daily — warm,
//     slower, and the laugh arrives soft.
//  5. A leftover tub that outlasted relationships — the
//     commitment claim is pure dating-profile earnestness, and
//     the tub at the fridge's back is evidence only a fridge
//     could testify to. This is the sharpest turn of the set.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sharpened after a first run: "commitment-ready" is tighter
// profile shorthand and puts the dating frame up front, curry
// beats soup for a specific smell-and-stain image, and three
// relationships exaggerates harder than two — all still one
// sentence, one breath, under 80 characters.
const PROFILE =
  "Commitment-ready: the curry tub at my back has " +
  "outlasted three relationships.";

// The gate accepts UTF-8 text of 1 to 200 characters, not only
// whitespace. One line, so refuse anything with a line break
// before it can reach the judge in a broken shape.
function guard(line: string): void {
  if (line.trim() === "") throw new Error("profile is blank");
  if (/[\r\n]/.test(line)) throw new Error("profile must be one line");
  if ([...line].length > 200) throw new Error("profile over 200 characters");
}

function main(): void {
  guard(PROFILE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, PROFILE + "\n", "utf8");
  console.log(`profile written (${[...PROFILE].length} chars): ${path}`);
}

main();
