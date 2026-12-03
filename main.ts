import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Fridge Raid Breakfast — one complete 10-minute, high-protein recipe.
// The entry text is written to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// Paths are built from import.meta.url so the grader can run this from anywhere.

const __dirname = dirname(fileURLToPath(import.meta.url));

const ENTRY = `THE FRIDGE-RAID POWER SCRAMBLE
Serves 1 · 10 minutes · 1 pan · ~30g protein

Ingredients
- 2 eggs
- 100g Greek yogurt
- 1 slice bread
- 30g oats
- 60g frozen spinach or peas
- 20g grated cheese
- 1 tsp oil or butter
- Salt, pepper and 1 pinch of paprika

Steps
1. Heat the oil in a pan over medium heat. Add the frozen veg and cook 2 minutes until thawed.
2. Whisk the eggs with the yogurt, oats, salt, pepper and paprika in a bowl.
3. Pour the egg mix into the pan. Stir gently for 2-3 minutes until just set and creamy.
4. Toast the bread while the eggs cook.
5. Spoon the scramble onto the toast, scatter the cheese on top so it melts, and eat straight away.

Protein: ~30g per serving (eggs 12g, yogurt 10g, cheese 5g, bread and oats 3g).`;

function main(): void {
  const text = ENTRY.trim();
  // Gate: UTF-8 text of 1 to 1000 characters, not only white space.
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} is outside the 1-1000 character gate`);
  }
  if (!text.trim()) {
    throw new Error("entry is only white space");
  }
  // Required sections: catchy name, ingredients with amounts, numbered steps, protein figure.
  const required = ["Ingredients", "Steps", "Protein:"];
  for (const section of required) {
    if (!text.includes(section)) {
      throw new Error(`entry is missing required section: ${section}`);
    }
  }
  for (let n = 1; n <= 5; n++) {
    if (!text.includes(`${n}. `)) {
      throw new Error(`entry is missing numbered step ${n}`);
    }
  }
  if (!/~\d+g protein/i.test(text)) {
    throw new Error("entry is missing a protein figure per serving");
  }

  // Every ingredient line must carry an amount (a number).
  const ingredientLines = text
    .split("\n")
    .filter((line) => line.startsWith("- "));
  if (ingredientLines.length < 5) {
    throw new Error(`entry has only ${ingredientLines.length} ingredient lines`);
  }
  for (const line of ingredientLines) {
    if (!/\d/.test(line)) {
      throw new Error(`ingredient line has no amount: ${line}`);
    }
  }
  if (!/10 minutes/i.test(text) || !/1 pan/i.test(text)) {
    throw new Error("entry must state 10 minutes and 1 pan");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars) from ${__dirname}`);
}

main();
