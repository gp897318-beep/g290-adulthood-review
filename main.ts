import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence store review of adulthood. Chosen from 8 candidates in variants.md:
// sleep is the one adult experience everyone recognises, and the review voice
// (One star + a billing complaint) keeps it a store review, not a diary line.
// Revision: tightened the second beat — the alarm now "bills me for the dream",
// which keeps the store-review complaint voice instead of ending on a plain alarm.
// Revision: kept both exact times (3 a.m. and 6:57) — the precise numbers are
// what make the universal sleep complaint land as a specific, lived truth.
const ENTRY =
  "One star: sleep only works at 3 a.m. on work nights, then the alarm rings at 6:57 and bills me for the dream.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const size = [...ENTRY].length;
const wordCount = ENTRY.trim().split(/\s+/).length;
if (size < 1 || size > 160) throw new Error(`entry is ${size} chars, gate is 1-160`);
if (wordCount > 25) throw new Error(`entry is ${wordCount} words, gate is max 25`);
if (!ENTRY.trim()) throw new Error("entry is only white space");
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${size}-character, ${wordCount}-word entry to ${join(outputDir, "entry.txt")}`);
