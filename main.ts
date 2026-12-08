// One Sentence to Grow AgentQuest — make.fun bounty entry.
// Writes the entry sentence (one sentence, 1-240 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
