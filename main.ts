// The Funniest Excuse for Missing a Meeting
// The focus status he faked became an authority he dared not interrupt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, I set my status to 'in a meeting' for focus, then believed it and didn't dare interrupt myself.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 150 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-150 gate`);
}
const sentenceEnds = ENTRY.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
if (ENTRY.includes("\n") || ENTRY !== ENTRY.trim()) {
  throw new Error("entry must be one trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
