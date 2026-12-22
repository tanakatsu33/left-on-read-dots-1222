import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const sentence = "I read it, started typing, saw your three dots appear too, and we've been in a standoff ever since: whoever sends first has to keep talking.";

const characterCount = [...sentence].length;
// Reject Unicode line separators as well as CR/LF before touching the output.
if (characterCount === 0 || characterCount > 240 || /[\r\n\u2028\u2029]/u.test(sentence)) {
  throw new Error("The sentence must be 1–240 characters with no line breaks.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${sentence}\n`, "utf8");
