// Entry for the make.fun competition "The Dog Reviews the Mailman".
// Writes the dog's one-line review to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback "out"), then reads it back and verifies it byte-for-byte.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

function line(): string {
  return "One star. He slides my letters under the gate with a stick now, knowing I am legally required to chase sticks. I chased it. The letters got in. He wins this round, Gary.";
}

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length >= MAX_CHARS) throw new Error(`entry must be under ${MAX_CHARS} characters, got ${text.length}`);
  if (/[\n\r\t]/.test(text)) throw new Error("entry must be a single line with no tabs or line breaks");
  if (text.trim() !== text) throw new Error("entry must not have leading/trailing whitespace");
  if (!text.endsWith(".")) throw new Error("entry must end with a full stop, like a proper review");
}

function main(): void {
  const text = line();
  validate(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== text) throw new Error("read-back mismatch");
  const sha = createHash("sha256").update(back, "utf8").digest("hex");
  console.log(`entry.txt written (${back.length} chars) sha256=${sha}`);
}

main();
