import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

// One sentence, sixteen words: the rehearsal worked a little too well.
const excuse =
  "I rehearsed my apology in the mirror so well that I accepted it and stayed home.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", excuse + "\n", { mode: 0o644 });
