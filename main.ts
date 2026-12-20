// The Funniest Excuse for Missing a Meeting — v3 tier-check 2026-12-20
// Confession-prank genre: the joke clicker hunt replaced the saturated
// assigned-everything genre (R2 rank 2622/5047).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, I hid your clicker for a joke, forgot where at 2:40, and spent your meeting searching my own desk.";

const chars = [...ENTRY].length;
const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (words > 20) {
  throw new Error(`entry is ${words} words, outside the 20-word gate`);
}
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
