import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line to Your Boss You'd Never Send — make.fun micro entry.
// One mechanism only: the 2:07am "quick tweak?" that became the boss's
// final_v7_REAL by 9:04, with the credit claimed in front of Marta.
// The twist lands last and costs Dave: his "team" was asleep.

const SETUP =
  "At 2:07am your 'quick tweak?' had me rebuilding slide 9; by 9:04 you'd renamed it final_v7_REAL and told Marta 'my team did this'";

const PUNCH = " — Dave, your team was asleep and still did it.";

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
