// make.fun entry: One Packet, One Genius Upgrade
// Writes one vivid sentence (<=180 chars) naming the single best upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl.
// Node 22, no network at run time: the text ships in this file.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "A pinch of baking soda in the boiling water turns limp packet noodles springy and glossy, and the thin broth suddenly clings like it came from a ramen bar.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and require byte equality before exiting.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
const chars = [...LINE].length;
if (chars < 1 || chars > 180) {
  throw new Error(`line is ${chars} characters, must be 1-180`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
console.log(`wrote ${chars} chars to ${outPath}`);
