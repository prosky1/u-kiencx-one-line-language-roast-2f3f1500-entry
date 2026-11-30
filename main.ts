import { mkdirSync, writeFileSync } from "node:fs";

const ROAST = "JavaScript is the only language where [] + {} counts as a personality and a production incident.";

function assertSingleLineRoast(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("roast must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("roast must be a single line");
  }
  const length = [...text].length;
  if (length < 1 || length > 160) {
    throw new Error(`roast length ${length} outside 1..160`);
  }
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";

assertSingleLineRoast(ROAST);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ROAST, "utf8");
