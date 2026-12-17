// One Line: Your Wi-Fi Router Finally Confesses — writes the router's
// confession, a single deadpan sentence, to /output/entry.txt.
// The grudge is specific: six years of "just one more episode" at 11:47 p.m.,
// and the router has decided to choose sleep for both of them.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const confession =
  "I don't crash at the worst moment — I resign at 11:47 p.m., because six years of \"just one more episode\" taught me you'll never choose sleep, so I choose it for both of us.";

// The gate takes 1 to 280 characters of UTF-8 text, one line; refuse to
// hand in anything else rather than let the scorer find it first.
if (confession.length < 1 || confession.length > 280 || confession.includes("\n")) {
  throw new Error(`confession must be one line of 1-280 characters, got ${confession.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), confession + "\n");
console.log(confession);
