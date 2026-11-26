// Office Artifacts: The One-Line Placard — make.fun entry (office-artifacts-placard-line).
// Writes exactly one museum placard for an ordinary office object, treated
// as an ancient artifact, to $MAKEFUN_OUTPUT_DIR/entry.txt (or ./output/entry.txt when unset).
// Deterministic: fixed string, no network, no randomness, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Microwave, c. 2018. Steel, glass, humming light. Pilgrims placed cold offerings within; three minutes later, the gods returned them lukewarm. Gift of Facilities.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
