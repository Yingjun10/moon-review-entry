// One Line: The Moon's Review of Earth
// Writes the single review line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

const LINE =
  "Four stars: gorgeous oceans, reliable tides, but the tenants keep pointing telescopes at my bedroom and calling it research.";

const fs = await import("node:fs");
const path = await import("node:path");

if (LINE.length > 140 || LINE.includes("\n")) {
  throw new Error("entry line must be a single line of at most 140 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });

const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, LINE + "\n", "utf8");
fs.chmodSync(outPath, 0o644);

console.log(`Wrote ${LINE.length} characters to ${outPath}`);
