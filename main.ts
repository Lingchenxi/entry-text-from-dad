// One-line text from Dad. Revised for the final round.
// Dad logic: a silent phone means the router must be broken.
// The guilt trip arrives disguised as tech support.
// Mom is both the messenger and the enforcement arm.
// One sentence, three generations of family pressure.
// Final-round draft, written after the duplicate exclusion.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Call your mother, she thinks the Wi-Fi is down because you haven't texted back. - Dad";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
