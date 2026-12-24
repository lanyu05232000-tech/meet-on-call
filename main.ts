// Naming the standby reindeer after the most dreaded work
// arrangement: permanently harnessed, pager-ready, and forever
// five minutes away. The 1987 start date is the punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const ceiling = 160;
const introduction =
  "Meet On-Call, Santa's backup reindeer: harness on since Nov 1, pager on his antler, 0 flights logged, '5 minutes away' every Eve since 1987.";

if (introduction.length > ceiling) {
  throw new Error(`introduction exceeds ${ceiling} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", introduction + "\n", "utf8");
console.log(introduction);
console.log(`character count: ${introduction.length}/${ceiling}`);
