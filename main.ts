import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pitch a Game in One Line — entry: one line, <=140 chars, pitching an
// original game idea to a publisher. The program writes exactly that line
// to /output/entry.txt, nothing else.
const LINE =
  "LOOPHOLE: a detective who can only rewind 10 seconds — solve the murder by dying in the same hallway 47 times.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");

// Gate: the entry must be 1–140 characters of non-blank UTF-8 text.
// Refuse to write anything outside it instead of submitting a dead entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} chars, outside the 1-140 gate`);
}
writeFileSync(file, LINE, "utf8");
chmodSync(file, 0o644);

// Read back and assert: content identical, world-readable.
import { readFileSync, statSync } from "node:fs";
if (readFileSync(file, "utf8") !== LINE) {
  throw new Error("entry.txt read-back mismatch");
}
if ((statSync(file).mode & 0o777) !== 0o644) {
  throw new Error("entry.txt is not mode 0644");
}
