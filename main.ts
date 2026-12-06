// Understudy — a four-line game pitch for the Hundred-Play Pitch Jam.
// Writes the entry to the output directory and validates the limits:
// exactly 4 lines, at most 120 words, at most 800 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)));

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env === undefined || env === "") return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const LINES = [
  "Understudy",
  "Hook: The lead actor never shows up, so every night you — the understudy — must improvise a whole play from three cards the audience shouts at you, and one bad scene can get you booed off the stage.",
  "Core loop: A card flips — genre, prop, disaster — and in thirty seconds you pick a line, a gesture and a prop, then watch the crowd meter swing before the next scene starts.",
  "Why replay: No two nights share a play: 12 genres, 40 props and 18 disasters shuffle into new scenes, the crowd remembers your worst flub and heckles you for it, and a flawless night unlocks a costume that changes how the crowd reads you.",
];

const entry = LINES.join("\n") + "\n";

const words = entry.trim().split(/\s+/).length;
const chars = entry.length;
if (LINES.length !== 4) throw new Error(`expected 4 lines, got ${LINES.length}`);
if (words > 120) throw new Error(`too many words: ${words} > 120`);
if (chars > 800) throw new Error(`too many characters: ${chars} > 800`);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
console.log(`wrote ${join(dir, "entry.txt")} (${LINES.length} lines, ${words} words, ${chars} chars)`);
