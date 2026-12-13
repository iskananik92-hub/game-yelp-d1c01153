import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★★☆☆☆ Would not be controlled again: saved 38 times before one jump, missed it, reloaded like it never happened — the save file forgot all 38 falls. I didn't.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
