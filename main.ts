import { mkdirSync, writeFileSync } from "node:fs";

// One line turning $25 into more in 7 days: the split of the $25,
// the price, the target figure, a first step for tomorrow morning,
// and what to do if nobody books.
const entry =
  "Spend $12 on a bucket, sponge and soap, $8 on 50 flyers, keep $5 spare: wash cars at $15 each from tomorrow morning \u2014 four cars is $60, your $25 back by lunch. If nobody books, first wash free, second wash full price.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
