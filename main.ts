// Entry program for "SOL Tomorrow: The Sharpest Call Wins".
// Deterministic copier: reads the authored call from call.txt next to
// this file and writes it byte-for-byte to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const call = readFileSync(join(dir, "call.txt"), "utf8");
// Fail loudly instead of shipping an entry the gate would refuse:
// the call must be non-blank and within the 1-300 character gate.
const chars = [...call].length;
if (call.trim().length === 0 || chars < 1 || chars > 300) {
  throw new Error(`call.txt must be 1-300 characters, got ${chars}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");
