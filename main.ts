// The Self-Checkout Is Judging You — entry program.
// Reads the single funny line from line.txt, validates it against the
// gate (one line, 1-200 characters, not only whitespace), and writes it
// to entry.txt in the output directory.
//
// Output directory resolution: MAKEFUN_OUTPUT_DIR is preferred. The
// grader's MAKEFUN_BOT_DIR is read-only, so it is only a fallback, and a
// local ./output directory is the last resort. Node 22 stdlib only.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const linePath = join(here, "line.txt");

const raw = readFileSync(linePath, "utf8");

// The entry must be exactly one line. A single trailing newline at the
// end of the file is harmless and does not make it two lines.
const text = raw.endsWith("\n") ? raw.slice(0, -1) : raw;
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("line.txt must contain exactly one line, but it contains more");
}

// Control characters would break the plain-text gate, so reject them.
if (/[\u0000-\u001f\u007f]/.test(text)) {
  throw new Error("entry line must not contain control characters");
}

const line = text;

// Gate: 1 to 200 characters, and not only whitespace.
if (line.length < 1 || line.length > 200) {
  throw new Error(
    `entry line must be 1-200 characters, but it is ${line.length} characters`,
  );
}
if (line.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_BOT_DIR ||
  join(here, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length}-character entry to ${join(outputDir, "entry.txt")}`);
