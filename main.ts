import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Best one line of Python: it finds every Armstrong (narcissistic)
// number under 10000 — a number equal to the sum of its own digits,
// each raised to the power of the number of digits, e.g. 153 = 1^3 +
// 5^3 + 3^3, and 9474 = 9^4 + 4^4 + 7^4 + 4^4. The program writes a
// single Python line that prints that list (as a list literal) when run.
const line = `print([n for n in range(1,10000)if n==sum(int(d)**len(str(n))for d in str(n))])`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");

// Verified output range: the printed list runs from 1 to 9474 (16 numbers).
