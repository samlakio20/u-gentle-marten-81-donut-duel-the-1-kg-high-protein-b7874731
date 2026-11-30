// Donut Duel: The 1 kg High-Protein Recipe — brown-butter vanilla donuts.
// Writes one complete donut recipe to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the same bytes on every run. Stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Brown-Butter Vanilla Donuts, 1 kg High-Protein Flour

DOUGH (24 donuts): 1000g high-protein flour, 14g instant yeast, 90g caster sugar, 18g fine salt, 4 large eggs (about 200g), 420ml warm whole milk, 120g brown butter, 2 tsp vanilla extract.
1. Whisk flour, yeast, sugar and salt. Add eggs, milk and vanilla; knead 10 min until smooth. Work in brown butter; knead 8 min more to windowpane.
2. Rest 15 min (strong flour needs it), proof 60-75 min at 26C until doubled.
3. Roll 1.5cm thick, cut 8cm rings, rest 30 min until puffy.
4. Fry at 175C, 60-75 sec a side, until deep golden. Drain on a rack 2 min.
GLAZES: (1) Malted milk -- 200g icing sugar, 60ml warm milk, 2 tbsp malt powder, pinch of salt. (2) Cinnamon sugar -- 150g caster sugar + 2 tsp cinnamon; toss the donuts while warm.
TIPS: 1. Hold oil at 170-180C; cooler oil makes greasy donuts. 2. Never over-proof: puffy, not collapsed, or they drink oil. 3. Glaze while just warm so it sets glossy, never soggy.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
