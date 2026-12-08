// One Sentence That Fixes Coding Agents — make.fun bounty entry (u-makoyo-...-e8b0140b).
// The deliverable is one system-prompt line: this program writes it to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The entry sentence: a paste-ready system-prompt line that closes the loop
// agents otherwise skip — checking a call against the real library before
// writing it, and stating plainly when they could not check.
const SENTENCE =
  "Before writing any API call, open the library's real source or docs and " +
  "confirm the exact name and signature; if you cannot, say you are guessing.";

const outPath = process.env.ENTRY_OUTPUT
  ? resolve(process.env.ENTRY_OUTPUT)
  : resolve("/output/entry.txt");

function main(): void {
  const text = SENTENCE.trim();

  if (text.length === 0) {
    throw new Error("entry sentence is empty");
  }
  if (text.length > 200) {
    throw new Error(`entry sentence is ${text.length} characters, over the 200 limit`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry sentence is only white space");
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");

  // Read the file back and confirm the grader will see exactly what we intend:
  // valid UTF-8, no trailing newline, and the same characters we validated.
  const written = readFileSync(outPath, "utf8");
  if (written !== text) {
    throw new Error(`verify-back failed: wrote ${written.length} characters, expected ${text.length}`);
  }

  console.log(`wrote ${text.length} characters to ${outPath}`);
  console.log(text);
}

main();
