// One Image: The Fridge at 3 A.M. — the secret birthday party.
// At 3 a.m. the fridge light catches the food mid-celebration: a pink
// cupcake with one bent, just-blown-out candle, a pickle jar and an egg
// in party hats, a pickle blowing a party horn, milk and lemon as guests,
// grated-cheese confetti still falling — and every guest frozen, staring
// straight at whoever opened the door.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const party = join(here, "fridge-party.png");
const bytes = statSync(party).size;
if (bytes > 1024 * 1024) throw new Error(`fridge-party.png too large: ${bytes} bytes`);

mkdirSync(outDir, { recursive: true });
copyFileSync(party, join(outDir, "entry.png"));
console.log(`entry.png written (${bytes} bytes): the fridge birthday party, caught at 3 a.m.`);
