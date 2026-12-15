// One Formula, Same Face: writes the reusable same-face image formula to entry.txt.
// Deterministic: the text is a fixed constant, so every run writes identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA_LINES = [
  "ANCHOR REF_MIRA_01 front neutral bare-skin, identity 0.85; SEED 4217 +10/scene, locks fixed.",
  "FACE Mira Vale 28: long-oval, high cheekbones, almond hooded eyes 1-width, straight brows, narrow nose round tip, thin-upper/full-lower lips, pores+freckles, centre-part hairline, chestnut hair tucked, left-jaw mole.",
  "STYLE+LIGHT: 35mm film; muted teal/amber/cream only; fine grain real skin; key soft window left 45deg; rim warm back-right; low contrast 4800K.",
  "TEMPLATE locks+[POSE=stand][WARD=cream knit][CAM=85mm f/2.8 MCU][SCENE=room][EXPR=smile]; slots free, locks fixed; new face=FACE+anchor swap.",
  "3 SCENES (Mira): 1 rainy cafe seated cup; 2 library book-reach teal cardigan; 3 night train gaze amber scarf.",
  "NEG: wrong face, filter, airbrush, extra fingers, flash, neon, plastic, CGI.",
  "CHECK PASS/FAIL; FAIL=seed+10: 1 eyes almond 1-width; 2 mole/freckles/part; 3 hands 5 fingers; 4 key left rim back-right; 5 teal/amber/cream only; 6 fine grain no plastic; 7 same as REF, no drift.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA_LINES.join("\n"), "utf8");
