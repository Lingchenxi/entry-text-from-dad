// One-line text from Dad. Revised for the final round.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Call your mother, she thinks the Wi-Fi is down because you haven't texted back. - Dad";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
