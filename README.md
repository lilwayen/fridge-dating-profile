# Your Fridge Writes Your Dating Profile

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d/lilwayen/fridge-dating-profile/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d/lilwayen/fridge-dating-profile/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d)

Entry for the make.fun bounty
[Your Fridge Writes Your Dating Profile](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d):
a small program that writes one line — the dating profile a
fridge would write about its owner, based on what is inside it —
to `/output/entry.txt`.

## The line

> Commitment-ready: the curry tub at my back has outlasted three relationships.

## Why this one

The brief weighs the punchline first, then specific and
surprising fridge observations, then a fridge voice that reads
like an earnest dating profile, in one sentence and one breath.
Five directions were drafted (see the comments in `main.ts`):
a wrapped half-onion as the "other half", an expired yogurt
that never gets ghosted, twelve condiments with nothing to put
them on, cheese that already grew old, and a leftover tub that
outlasted relationships. The tub won, then got sharpened:
"commitment-ready" is exactly how a real profile talks, curry
gives the tub a smell and a stain, and three relationships
exaggerates harder than two. The evidence — a tub sitting at
the fridge's back, outlasting relationships — is testimony
only the fridge could give, in one sentence and 77 characters.

## Run it

```sh
node main.ts
```

Writes `/output/entry.txt`. For a local test, point
`MAKEFUN_OUTPUT_DIR` at a scratch directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-out node main.ts
cat /tmp/fridge-out/entry.txt
```

The output is deterministic: every run writes the same line.
