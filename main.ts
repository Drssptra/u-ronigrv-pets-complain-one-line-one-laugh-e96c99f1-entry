import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I caught the red dot three times and you laughed, like catching it was the embarrassing part.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const file = join(outDir, "entry.txt");
writeFileSync(file, LINE + "\n", "utf8");
chmodSync(file, 0o644);
