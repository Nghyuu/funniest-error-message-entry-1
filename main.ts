// Funniest Error Message for Real Life — entry 1.
//
// Writes a single-sentence error message to /output/entry.txt:
// a deadpan "200 OK" for a group chat that read the message and
// answered with silence. One sentence, 21 words, 104 characters,
// no trailing newline.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Error 200 OK: Your message was seen by all twelve people in the group chat and answered by none of them.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  chmodSync(outPath, 0o644);
}

main();
