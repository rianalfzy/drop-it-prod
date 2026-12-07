// Deterministic entry: one fixed excuse line, identical on every run.
// Revised after a local kit check; the excuse line itself is unchanged.
// No network, randomness, clock, or input is used; the line never changes.
// The program only creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I deduplicated production as requested: the duplicate key was existence itself, so we now have perfect uniqueness, zero rows, and a restore ETA I am describing as 'character-building'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
