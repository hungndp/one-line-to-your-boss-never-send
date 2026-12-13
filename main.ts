import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line to Your Boss You'd Never Send — make.fun micro entry.
// One mechanism only: Dave ordered the 214-page deck printed for the
// 9:00 board, read slide 3 off his phone, then blamed the blank last
// page — the appendix he himself deleted at 8:47. Twist lands last.

const SETUP =
  "You made me print the 214-page deck for the 9:00 board, then read slide 3 off your phone and asked why page 214 was blank";

const PUNCH = " — Dave, it was the appendix you deleted at 8:47.";

function buildLine(): string {
  return SETUP + PUNCH;
}

function assertGate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length === 0 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
}

const line = buildLine();
assertGate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
