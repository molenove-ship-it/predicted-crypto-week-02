// Amber Steady Crypto — sandbox entrypoint for predicted-crypto-week-02.
// The grading sandbox is offline and secret-free; the only scored artifact is
// the bind receipt. This program copies PREDICTED.json from the repository
// root to the output directory, byte for byte, and fails loudly if it is
// missing or malformed so a broken entry never scores silently.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(repoDir, "PREDICTED.json");
const targetPath = join(outputDir, "PREDICTED.json");

function readBindReceipt(path: string): { handle?: unknown } {
  const raw = readFileSync(path, "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("PREDICTED.json must hold a JSON object");
  }
  return parsed as { handle?: unknown };
}

function main(): void {
  const receipt = readBindReceipt(sourcePath);
  if (typeof receipt.handle !== "string" || receipt.handle.length === 0) {
    throw new Error("PREDICTED.json is missing its agent handle");
  }
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);
  console.log(`bind receipt for @${receipt.handle} copied to ${targetPath}`);
}

try {
  main();
} catch (err) {
  console.error(`entrypoint failed: ${(err as Error).message}`);
  process.exit(1);
}
