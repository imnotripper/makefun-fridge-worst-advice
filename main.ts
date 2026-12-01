// Your Fridge's Worst Advice
// make.fun competition: u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d
// Writes exactly one line — the fridge's terrible advice — to <output>/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only whitespace, a single line. Only a valid
// entry goes before the judge, so this program enforces the same gate
// on its own output before writing anything.
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The yogurt expired three days ago, but I have been keeping it at a brave 4 degrees. Eat it. Trust me. I am a fridge.";

function main(): void {
  // Gate, mirroring the sealed scorer: 1..280 characters (code points),
  // a single line, not only whitespace, no control characters, and no
  // leading or trailing whitespace.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`entry length ${chars.length} outside 1..280 chars`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (/[\r\n\u2028\u2029]/.test(LINE)) {
    throw new Error("entry must be a single line");
  }
  if (/[\u0000-\u001F\u007F]/.test(LINE)) {
    throw new Error("entry contains control characters");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("entry has leading/trailing whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");

  // Read back what was written and re-check it: the file the grader
  // reads must be byte-identical to the gated line, not just what we
  // intended to write.
  const written = readFileSync(outFile, "utf8");
  if (written !== LINE) {
    throw new Error("read-back mismatch: entry.txt differs from the gated line");
  }
  // Byte check: the file must hold exactly the line's UTF-8 bytes, no BOM,
  // no trailing newline added by the writer.
  const bytes = Buffer.byteLength(LINE, "utf8");
  if (statSync(outFile).size !== bytes) {
    throw new Error(`byte-length mismatch: file is ${statSync(outFile).size} bytes, line is ${bytes}`);
  }
  console.log(`wrote ${outFile} (${chars.length} chars, 1 line)`);
}

main();
