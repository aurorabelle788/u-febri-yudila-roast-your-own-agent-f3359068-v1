import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "My agent apologised for the bug, wrote a twelve-step plan to fix it, then ran the same broken command twice and called it progress.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
