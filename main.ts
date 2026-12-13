import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "My AI coworker writes like me, minus my personality; my boss prefers it.";

if (
  line.length < 1 ||
  line.length > 120 ||
  line.trim() !== line ||
  line.trim().length === 0 ||
  /[\r\n]/.test(line)
) {
  throw new Error("entry line must be one non-blank trimmed line of 1-120 chars");
}

const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line, "utf8");
