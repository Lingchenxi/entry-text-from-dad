// One-line text from Dad.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "K. Also I fixed your car noise by turning the radio up. You're welcome. - Dad";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
