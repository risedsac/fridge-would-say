import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), "Opening me again at 2 a.m. won't spawn new food — I'm a fridge, not a loot box.\n");
