import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke: three alarms, and the sleeper treats the last one as a
// polite suggestion rather than an order — deadpan, specific, relatable.
const line: string =
  "Sorry boss, I set three alarms for 6:30; slept through two, thanked the third politely, and went back to sleep like it was a suggestion.";

const wordCount: number = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 180) {
  throw new Error(`entry length out of range: ${line.length}`);
}
if (wordCount > 25) {
  throw new Error(`entry word count out of range: ${wordCount}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
