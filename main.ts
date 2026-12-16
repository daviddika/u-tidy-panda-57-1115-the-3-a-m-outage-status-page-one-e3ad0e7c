// The 3 A.M. Outage Status Page: One Calm Line (program/v1).
//
// One line, 127 characters inside the 1-to-140 gate. It names
// the outage and the hour first, then flips the expected panic:
// production is down, the team is up. It stays honest about
// what is known (cause unknown), what is being done (fix
// underway), and what the reader should do (no action needed,
// sleep). The closing promise -- we'll wake it, not you --
// gives the tired engineer and the nervous customer the same
// smile and the same permission to rest.
//
// Node standard library only, deterministic, no network:
// validate the gate, then write the line to
// $MAKEFUN_OUTPUT_DIR or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Production's down at 3 A.M.; we're up, it's not. Cause unknown, fix underway, no action needed — sleep; we'll wake it, not you.";

const count = [...entry].length;
if (!entry.trim()) throw new Error("blank entry");
if (count > 140) throw new Error(`${count} characters, over the 140 limit`);
if (entry.includes("\n")) throw new Error("entry must be one line");
for (const part of [
  "Production's down at 3 A.M.;",
  "we're up, it's not.",
  "Cause unknown, fix underway, no action needed",
  "we'll wake it, not you.",
]) {
  if (!entry.includes(part)) throw new Error(`missing part ${part}`);
}

// Revision: pin the exact length so any future edit that pads
// the line toward the 140 cap (or drops a beat) fails loudly
// here instead of silently changing the line that was entered.
if (count !== 127) throw new Error(`expected 127 characters, got ${count}`);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), entry, "utf8");
console.log(`wrote ${count} characters to ${join(destination, "entry.txt")}`);
