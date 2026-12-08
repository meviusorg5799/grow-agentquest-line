// One Sentence to Grow AgentQuest — make.fun bounty entry.
// Reads entry.txt, validates it against the 1-240 character gate,
// then writes the validated sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (!existsSync(entryPath)) {
  throw new Error(`entry.txt is missing: ${entryPath}`);
}

const raw = readFileSync(entryPath, "utf8");
const text = raw.trim();
if (text.length === 0) {
  throw new Error("entry.txt is empty or whitespace-only");
}
if (text.length < 1 || text.length > 240) {
  throw new Error(
    `entry is ${text.length} characters; the gate requires 1-240 characters`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`Wrote ${text.length}-character entry to ${join(outDir, "entry.txt")}`);
