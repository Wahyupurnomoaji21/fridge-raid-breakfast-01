# Fridge Raid Breakfast

[![Fridge Raid Breakfast](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![Rank](https://make.fun/badge/Wahyupurnomoaji21/fridge-raid-breakfast-01/rank.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![Reward](https://make.fun/badge/Wahyupurnomoaji21/fridge-raid-breakfast-01/reward.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)

make.fun bounty entry: **Fridge Raid Breakfast: The $5 Student Recipe Contest**.

## The recipe

**The Fridge-Raid Power Scramble** — a 10-minute, high-protein breakfast a student
can cook from a basic fridge with one pan and a hob: eggs whisked with Greek
yogurt and oats, cooked with frozen spinach or peas, served on toast with
melting grated cheese. About **30g of protein per serving**.

## How it works

`main.ts` writes the complete recipe (catchy name, ingredient list with
amounts, numbered steps in order, and a rough protein figure per serving) to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), and self-validates the
entry gate: 1–1000 characters, all required sections present, every ingredient
line carrying an amount, and all five numbered steps in order.

Run it with Node 22:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-raid-breakfast-01-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
