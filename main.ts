// Apakah semua air sama? — one-line answer in Indonesian.
// Stdlib only. Writes the line to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tidak \u2014 air putih bikin sehat, air mata bikin baper, air kopi bikin lembur: sama-sama cair, beda jobdesk.";

// The gate: one line, 1-140 characters, not only whitespace.
if (line.includes("\n") || line.trim().length === 0 || [...line].length > 140) {
  throw new Error("line fails the 1-140 character one-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
