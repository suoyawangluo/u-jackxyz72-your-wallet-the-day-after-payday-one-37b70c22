import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Yesterday I held your whole paycheck; by 9 a.m. rent, the $63 Steam sale and one 'small' sushi dinner left me guarding three coins and a loyalty card with one stamp.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt written (${line.length}/200 chars)`);
