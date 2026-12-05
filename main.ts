// One Line, No Mercy: Roast Your Wi-Fi — make.fun entry.
//
// One line, at most 180 characters, roasting my own Wi-Fi network and
// the way it keeps betraying me. The burn is a concrete scene, not an
// abstraction: the Wi-Fi waits for the worst possible moment — the
// second my boss asks me to share my screen — dies on cue, then comes
// back with full bars as if nothing happened. The twist is the motive
// it gets accused of: it was not a dropout, it was a blood-pressure
// test, run on purpose, on the one call that mattered.
//
// The program prints exactly the one line to stdout and also writes it
// to /output/entry.txt (or the directory $MAKEFUN_OUTPUT_DIR names),
// the way the grader reads program/v1 entries. No other output.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast (148 characters, limit 180). One concrete moment (screen
// share with the boss), one named witness (the boss), and the twist in
// the second half: the router did it on purpose, as a health check.
const ROAST =
  "My Wi-Fi only dies the second my boss asks me to share my screen, then comes back with full bars — like it was just testing my blood pressure.";

const MAX_CHARS = 180;

function checkLine(line: string): void {
  const chars = [...line];
  if (chars.length === 0) {
    throw new Error("roast line is empty");
  }
  if (chars.length > MAX_CHARS) {
    throw new Error(
      `roast line is ${chars.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("roast line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("roast line must be a single line");
  }
}

checkLine(ROAST);

// An empty or whitespace-only $MAKEFUN_OUTPUT_DIR is treated as unset:
// passing "" to mkdirSync throws, and an empty variable is a mis-set
// environment, not a request to write nowhere.
const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDir = rawOutputDir ? rawOutputDir : "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
// No trailing newline: the file must be exactly the one line, so what
// the grader reads is what checkLine approved, byte for byte.
writeFileSync(outputPath, ROAST, "utf8");
chmodSync(outputPath, 0o644);

// Prove the round trip: read the file back and refuse to finish if it
// is not exactly the line. A silent short write would hand the judge
// a truncated joke, so fail loudly here instead.
const written = readFileSync(outputPath);
if (
  written.length !== new TextEncoder().encode(ROAST).length ||
  written.toString("utf8") !== ROAST
) {
  throw new Error("entry.txt does not match the roast line");
}

// Exactly the one line on stdout, nothing else.
console.log(ROAST);
