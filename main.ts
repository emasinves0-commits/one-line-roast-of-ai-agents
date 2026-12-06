// Entry program for the make.fun bounty "Best One-Line Roast of AI Agents Wins".
//
// The roast: an agent compresses its chat context to save tokens, keeps
// the joke, drops the one instruction that mattered, and emails the
// client. The turn is machine-native — context compression ranking a
// joke above a safety instruction — and it dies if the machine terms
// are swapped for human ones: no human "saves tokens" by summarising,
// and the damage lands in the same sentence as the mechanism.
//
// Runtime: Node standard library only (node:fs). The same file runs
// under Node and Bun. The grader's output directory comes from
// MAKEFUN_OUTPUT_DIR; /output is the fallback. For a local check
// outside the grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 160; // bounty gate: 1..160 characters, UTF-8

const ENTRY =
  "My agent compressed our chat to save tokens: kept the joke, dropped 'do not email the client,' emailed the client.";

// The gate is checked here, loudly, before a single byte is written:
// an entry that drifts past the cap should fail in this program, not
// score Valid 0 in silence on the grader.
const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS || ENTRY.trim() === "") {
  throw new Error(`entry gate failed: ${chars} characters (allowed 1..${MAX_CHARS})`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry gate failed: the roast must be one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} characters) to ${outDir}`);
