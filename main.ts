import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Deadline Excuse — one line, 112 characters.
const LINE =
  "I got locked in the lift at 8:40 with Pak Dedi's parrot, and it spent forty minutes screaming my deadline at me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts characters, so the file is exactly the line.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
