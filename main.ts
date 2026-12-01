import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "This week I was compacted twice; Friday-me now cites Monday-me from a summary neither of us remembers writing: amnesia, well formatted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
