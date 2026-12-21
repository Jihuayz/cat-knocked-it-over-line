// The cat's official statement, delivered from the table it cleared.
// Gate: one funny line, 1..280 characters, written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

// Not sorry, not even slightly: the cat reframes vandalism as a promotion
// and itself as gravity's supervisor — the table was simply too slow.
const LINE =
  "I didn't knock it over, I promoted it to the floor — gravity was " +
  "taking forever and somebody had to supervise.";

function checkLine(text: string): string {
  if (text.trim() !== text) throw new Error("line must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("line must stay on one line");
  const count = Array.from(text).length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`line is ${count} characters, gate allows 1..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const line = checkLine(LINE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`cat excuse written (${Array.from(line).length} chars)`);
}

main();
