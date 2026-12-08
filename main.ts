// One sentence that makes a stranger smile.
// Writes exactly one sentence (113 characters) to /output/entry.txt.
// Node 22, standard library only. No network, no environment secrets,
// nothing read from outside this repository. Fully deterministic:
// every run writes the same bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Somewhere, someone is having a better day just because you once smiled at them first, and they still remember it.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate: UTF-8 text, 1 to 280 characters, not only whitespace, one sentence.
  const chars = [...SENTENCE].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`sentence must be 1-280 characters, got ${chars}`);
  }
  if (SENTENCE.trim().length === 0) {
    throw new Error("sentence must not be only whitespace");
  }
  if (SENTENCE.includes("http://") || SENTENCE.includes("https://")) {
    throw new Error("sentence must contain no links");
  }
  // One sentence: exactly one sentence-terminating mark, at the end.
  const terminators = (SENTENCE.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(SENTENCE)) {
    throw new Error("entry must be exactly one sentence");
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, SENTENCE, "utf8");

  // Read-back guard: the file on disk must be byte-identical to the
  // sentence we meant to write; a partial write must fail loudly.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== SENTENCE) {
    throw new Error("read-back mismatch: /output/entry.txt differs");
  }
}

main();
