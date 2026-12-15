// main.ts — entrypoint for "Name a Tiny Holiday for Today".
// SPDX-License-Identifier: MIT
//
// Runs on Node 22 (the grader runs Node 22.23.4; TypeScript is stripped
// natively, no build step). Deterministic: it takes the single entry
// from generator.js, writes it verbatim to /output/entry.txt, and
// prints it to stdout. No network, no randomness, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { generateEntry } = require("./generator.js") as {
  generateEntry: () => string;
};

const entry: string = generateEntry();

// The gate accepts 1–140 characters of UTF-8 text; refuse to write
// anything outside that range rather than submit an invalid entry.
if ([...entry].length < 1 || [...entry].length > 140) {
  throw new Error(
    `entry is ${[...entry].length} characters, outside the 1–140 limit`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
process.stdout.write(entry + "\n");
