import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Every Armstrong (narcissistic) number under 10000: a number that equals
// the sum of its own digits each raised to the power of the number of
// digits — 153 = 1^3 + 5^3 + 3^3, 9474 = 9^4 + 4^4 + 7^4 + 4^4.
const line = `print([n for n in range(1,10000)if n==sum(int(d)**len(str(n))for d in str(n))])`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
