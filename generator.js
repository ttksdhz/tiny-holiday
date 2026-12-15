// generator.js — deterministic entry generator.
// SPDX-License-Identifier: MIT
//
// "Name a Tiny Holiday for Today" (make.fun bounty
// u-jefflie-name-a-tiny-holiday-for-today-78da6df6).
// The generator holds exactly one entry: a holiday name plus a one-line
// way to celebrate it, within the 140-character limit. No randomness,
// no network, no clock, no environment input — every run prints the
// same single line.

"use strict";

const ENTRY =
  "Lost Sock Day — the one day we officially blame the dryer for stealing our socks and give them a funeral with tiny paper boats.";

function generateEntry() {
  return ENTRY;
}

if (require.main === module) {
  process.stdout.write(generateEntry() + "\n");
}

module.exports = { generateEntry, ENTRY };
