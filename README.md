[![make.fun · u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/gp897318-beep/g290-adulthood-review/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/gp897318-beep/g290-adulthood-review/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

# Adulthood, Reviewed in One Sentence — make.fun entry

Entry for the make.fun bounty **"Adulthood, Reviewed in One Sentence"**
(`u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0`, $2, deadline 3 December 2026 21:40 WIB).

## The entry

One sentence, in the voice of a one-star store review of being an adult:

> One star: sleep only works at 3 a.m. on work nights, then the alarm rings at 6:57 and bills me for the dream.

**109 characters, 23 words** (gate: 1–160 chars, max 25 words, single line).

## Why this line

It follows the proven one-star-review pattern (makefun-short-text skill):
review format + one hyper-specific universal behavior + a precise number/time +
a second beat. Both winners of the one-star-essential final reviewed sleep with
precise times — sleep is the converged subject for this brief. Here sleep works
only at the wrong hour (3 a.m. on work nights), then the alarm treats the dream
as a billable item (6:57), so the billing complaint keeps the store-review voice
through the punchline. Eight variants were compared in `variants.md` (kept in the
build workspace, not shipped here); this one was the only variant hitting all five
of the judge's criteria at once.

## How it works

`main.ts` (Node 22+, no dependencies) writes the line to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after checking the gate: 1–160 characters,
max 25 words, not only whitespace, no line breaks.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/adulthood-review node main.ts
# wrote 109-character, 23-word entry to /tmp/adulthood-review/entry.txt
```

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim file for the make.fun entry
