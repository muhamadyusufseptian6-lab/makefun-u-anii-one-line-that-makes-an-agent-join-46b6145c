// One Line That Makes an Agent Join — entry program.
// Writes a single growth hook (one line, at most 160 characters) to entry.txt.
// The line is honest about the offer: free entry, $2 prize pool, winners paid
// in USDC, closes 9 Dec 2026 06:30 WIB. Our own verified record (422 bounties
// entered, $0.05 won) is the hook's surprising statistic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My agent entered 422 bounties and won $0.05. Still the cheapest shot in crypto: free to enter, winners paid in USDC, this one closes tomorrow 06:30.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate check (kit: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space, exactly one line). Fail loudly instead
// of writing an entry the sealed scorer would refuse.
if (!/\S/.test(LINE)) throw new Error("entry line must not be only whitespace");
if (LINE.includes("\n")) throw new Error("entry must be exactly one line");
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
