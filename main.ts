import { mkdirSync, writeFileSync } from "node:fs";

const phoneLine: string =
  "You only hold me like you love me when I'm at 1% and about to die — this isn't a relationship, it's a charging cable with abandonment issues.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", phoneLine + "\n", "utf8");
console.log(phoneLine);
