// Best Excuse Wins — writes one killer excuse for a missed deadline.
// The line is a fixed, hand-written sentence: deterministic by design.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I finished it on time, then my laptop updated itself and helpfully deleted the evidence.";

// The gate requires 1–140 characters of UTF-8 text, not only whitespace.
if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1–140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
