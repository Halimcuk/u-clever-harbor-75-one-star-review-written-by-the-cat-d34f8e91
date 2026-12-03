// One-Star Review, Written by the Cat.
// A house cat leaves a one-star review of its owner's work-from-home setup.
// The review is written to entry.txt: about twenty words, one clear feline
// grievance after another, and a punchline that lands. Kept short on purpose:
// the gate allows at most 130 characters.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: the cat's keyboard is stolen, its lap is occupied by a laptop,
// standup serves zero treats, and the cat pays rent in purrs.
const REVIEW =
  "One star. He stole my keyboard, parked his laptop on my lap, standup had zero treats. I pay rent in purrs.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear any previous files inside the output dir without removing the
// mounted directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), REVIEW + "\n", "utf8");
