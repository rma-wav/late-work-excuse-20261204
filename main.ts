// The Late-for-Work Excuse — make.fun entry.
// Writes one line — the funniest excuse for being late to work — to
// /output/entry.txt. Deterministic: no input, no randomness, no network,
// no clock. Stdlib only, Node 22.
//
// The line: said straight-faced at the office door. The morning scramble
// is real (car keys, getting out the door), then the twist escalates:
// the cat is not asleep on the keys by accident, it is running a sit-in
// and negotiating. One concrete detail (the car keys) sells it, the
// punchline ("renegotiated breakfast") pays off the setup in a breath,
// and it is nowhere near the traffic / alarm / flat-tyre routine.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my cat staged a sit-in on my car keys and refused to move until I renegotiated breakfast.";

// Gate self-check: the entry must be 1-120 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-120 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the line, so its length is
// the line's length and the gate counts what the judge reads. Verify the
// write round-trips byte-identical before exiting.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
