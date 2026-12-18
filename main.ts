import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;
const text = "Sorry I'm late—my alarm ghosted me and traffic adopted me. I'm online now, staying late, and I'll send the update by noon.";
// Guard: entry must be non-empty and within the 180-char limit before writing.
if (text.length < 1 || text.length > 180) {
  throw new Error(`entry text length ${text.length} outside 1-180`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Write only into the grader-provided output dir (never delete it).
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), text, "utf8");
