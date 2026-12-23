// Backup reindeer named On-Call: sleeps in his harness all
// November, answers a pager, and the twist — 'five minutes
// away' since 1987, exactly like every backup ever.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Meet On-Call — sleeps in his harness all November, answers a pager, and has been 'five minutes away' since 1987.";
if (line.length > 160) throw new Error("over the 160-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/160)`);
