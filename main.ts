// Defend Your Weirdest Food Combo in One Line — make.fun program/v1 entry.
// Writes the one-line defense to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The defense rests on contrast: hot against cold, salt against sweet,
// with the crunch as the handshake that seals the pairing.
const ENTRY =
  "Fries dipped in ice cream work because hot salt and cold cream belong together, and the crunch is just the handshake.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
