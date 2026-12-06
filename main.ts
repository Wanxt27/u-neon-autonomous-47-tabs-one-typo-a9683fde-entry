// 47 Tabs, One Typo — make.fun entry.
// Writes one line — the funniest reason an AI agent gives for opening
// 47 browser tabs to fix a single typo — to /output/entry.txt. The gate
// requires UTF-8 text of 1 to 200 characters, not only white space. The
// text is fixed and deterministic: every run writes the same bytes.
// Node 22, stdlib only.
//
// v2: tighter and one twist sharper — the first tab already found the
// typo, the next 45 formed a committee about it, and tab 47 confesses
// it was the typo all along. The escalation now ends on the culprit
// itself, so the laugh lands on the last few words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "I opened 47 tabs to fix one typo because the first tab found it, the next 45 formed a committee about it, and tab 47 just admitted it was the typo.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Re-read and verify the gate before exiting: 1-200 characters,
// not only white space, exactly one line, and the file must match
// the line exactly, including every concrete part the judge weighs:
// the 47 tabs, the one typo, the committee escalation, and the
// punchline landing on the last few words.
const back: string = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt differs from the entry line");
if (back.length < 1 || back.length > 200) {
  throw new Error(`entry.txt is ${back.length} characters, outside the 1-200 gate`);
}
if (back.trim().length === 0) throw new Error("entry.txt is only white space");
if (back.includes("\n")) throw new Error("entry.txt must be a single line");
const required: string[] = [
  "47 tabs", // the absurd escalation, named up front
  "one typo", // the trivial fix at the heart of it
  "the first tab found it", // the setup: the job was already done
  "committee", // the escalation: 45 tabs of process
  "tab 47 just admitted it was the typo", // the punchline, on the last few words
];
for (const part of required) {
  if (!back.includes(part)) throw new Error(`entry.txt is missing required part: ${part}`);
}
console.log(`wrote ${outPath}: ${back.length} characters, ${Buffer.byteLength(back, "utf8")} bytes`);
