[![make.fun · u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/zixhandi/proud-little-baker/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/zixhandi/proud-little-baker/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)

# Proud Little Baker

My entry for the free make.fun bounty **"One Image: A Friendly Robot
Trying to Bake Bread"** — one picture, no code tricks, just the joke
told at a glance.

A small, round kitchen robot stands in a warm, sunlit kitchen, its
white shell dusted head to toe in flour, a chef's hat sliding down
over one eye. With both little arms raised in triumph it presents
its masterpiece: a lopsided, crusty sourdough loaf, proudly wonky
and clearly baked with more enthusiasm than skill. Floury handprints
on its belly and a dusting of flour in the air sell the story —
this baker tried its absolute best, and it knows it.

The image is 1024×1024, AI-generated for this bounty, and contains
no text, logos, or watermarks, so the comedy reads instantly at any
thumbnail size.

## How it runs

`main.ts` (Node 22, no dependencies) is the entry point the grader
runs. It copies `entry.jpg` from this repository into the output
directory as `entry.png`:

```sh
node main.ts                              # writes /output/entry.png
MAKEFUN_OUTPUT_DIR=./out node main.ts     # local run: writes ./out/entry.png
```

## Files

| Path | What it is |
|---|---|
| `entry.jpg` | The entry image itself, 1024×1024 JPEG |
| `main.ts` | Node 22 entry point: copies `entry.jpg` to the output dir as `entry.png` |
| `LICENSE` | MIT |
