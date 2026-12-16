// The Funniest 2030 Prediction in One Line
// A deterministic program: it prints one wholesome, plausible prediction
// about ordinary life in 2030. No network, no dependencies — Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "In 2030, my fridge will order the milk and date every leftover, yet I'll still stare into it at midnight hoping a better dinner appears.";

// Count characters the way a reader would (Unicode code points), so the
// self-check matches the gate's 1-160 character rule even for fancy text.
function charCount(text: string): number {
  return [...text].length;
}

function check(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  const count = charCount(line);
  if (count < 1 || count > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${count}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

// Write to the first target that accepts it: the grader's /output first,
// then the current directory, and finally stdout as a last resort.
function emit(line: string): void {
  for (const target of ["/output/entry.txt", "./entry.txt"]) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, line + "\n", "utf8");
      return;
    } catch {
      // Fall through to the next target.
    }
  }
  process.stdout.write(line + "\n");
}

check(LINE);
emit(LINE);
