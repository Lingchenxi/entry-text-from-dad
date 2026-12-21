// Text from Dad, first entry on a just-opened free bounty.
// Sixteen candidates were written; the thermostat apology was strongest.
// Tire pressure and call your mother are pure unsolicited dad advice.
// The thermostat set to 72 is the specific household crime.
// Signing off as Dad makes the sender unmistakable.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "OK. Also check your tire pressure, call your mother, and whoever set the thermostat to 72 owes me an apology. — Dad";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Revision 2026-12-20 evening: thermostat apology line, 115 characters.
// Second pass: kept tire pressure before the thermostat punchline, final.
