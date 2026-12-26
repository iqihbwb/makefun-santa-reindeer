import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_ENTRY_CHARS = 160;
const ENTRY_FILENAME = "entry.txt";
const ENTRY_TEXT =
  "Tarmac—Santa's standby reindeer who only deploys when Blitzen pulls a hammy, de-ices his own antlers with cheap bourbon, and never waives the holiday surcharge.";

function validateEntry(text: string): void {
  const charCount = [...text].length;
  if (text.trim().length === 0 || charCount > MAX_ENTRY_CHARS) {
    throw new Error(
      `Entry length out of range (1-${MAX_ENTRY_CHARS}): ${charCount}`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line without CR/LF characters");
  }
}

function resolveOutputDir(): string {
  if (process.platform !== "win32" && existsSync("/output")) {
    return "/output";
  }
  const baseDir =
    import.meta.dirname ?? dirname(fileURLToPath(import.meta.url));
  return join(baseDir, "output");
}

function main(): void {
  validateEntry(ENTRY_TEXT);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, ENTRY_FILENAME), ENTRY_TEXT, "utf8");
}

main();
