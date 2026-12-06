import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A one-line sparkline machine: feed it numbers on stdin and it draws
// their shape in eight Unicode block levels — a tiny data-viz CLI in 138
// characters, no dependencies, no flags, just a pipeline. Verified by hand:
// "1 2 5 3 8 4 9 2 6" becomes ▁▂▄▃▇▄█▂▅, and 10..100 steps up ▁▂▃▃▄▅▅▆▇█.
const line =
  "import sys;(lambda n:print(''.join('▁▂▃▄▅▆▇█'[int(v/max(n)*7)] for v in n)))([float(x) for x in sys.stdin.read().split()])";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
