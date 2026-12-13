import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line to your boss you'd never send.
// The comedy is in the receipts: a huge print job, a tiny bit of it
// actually read, and a blank page that the boss created himself.
// Keeping the setup and the punch as separate constants makes the
// turn at the em dash easy to see and easy to keep honest — the
// first half only reports what happened, the second half names why.

const SETUP =
  "You made me print the 214-page deck for the 9:00 board, then read slide 3 off your phone and asked why page 214 was blank";

const PUNCH = "Dave, it was the appendix you deleted at 8:47.";

// Join the two halves with the pause the sentence earns. A spaced
// em dash is the beat where the employee stops reporting and starts
// accusing, so it lives here rather than inside either constant.
function buildLine(setup: string, punch: string): string {
  return `${setup} — ${punch}`;
}

// The brief is strict about shape: exactly one line, at most 200
// characters. Fail loudly here rather than shipping a line that a
// grader would reject for form before anyone reads the joke.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`gate: expected 1-200 chars, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: expected a single line, found a line break");
  }
}

const line = buildLine(SETUP, PUNCH);
assertGate(line);

// The grader reads entry.txt from the output directory it provides
// through MAKEFUN_OUTPUT_DIR; /output is the fallback when that
// variable is absent. One trailing newline terminates the line
// without adding a second one.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
