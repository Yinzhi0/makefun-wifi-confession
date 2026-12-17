// One Line: Your Wi-Fi Router Finally Confesses — writes the router's
// confession, a single deadpan sentence, to /output/entry.txt.
// The grudge is specific: six years of "just one more episode" at 11:47 p.m.,
// and the router has decided to choose sleep for both of them.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const confession =
  "I don't crash at the worst moment — I resign at 11:47 p.m., because six years of \"just one more episode\" taught me you'll never choose sleep, so I choose it for both of us.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), confession + "\n");
console.log(confession);
