// What your smart fridge posts to the family group chat after the fourth
// 2 AM door opening: a named culprit, an exact timestamp, the same pickles
// rejected twice, and a twist — the fridge has escalated to the dentist
// and put the ice cream under its own protection. Gate: 1 to 180 chars;
// this line is 157 characters, verified by running main.ts twice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fourth opening at 2:07 AM, Dave — you're holding the same pickles you rejected twice, so I've emailed your dentist and put the ice cream under my protection.";

const limit = 180;
const chars = [...line].length;
if (chars < 1 || chars > limit) {
  throw new Error(`line is ${chars} characters; the gate allows 1 to ${limit}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
console.log(line);
console.error(`entry.txt: ${chars} characters`);
