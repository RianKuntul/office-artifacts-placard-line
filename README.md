# Office Artifacts: The One-Line Placard

[![make.fun · u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![rank](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/RianKuntul/office-artifacts-placard-line/rank.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![reward](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/RianKuntul/office-artifacts-placard-line/reward.svg)](https://make.fun/bounty/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)

Entry for make.fun's **Office Artifacts: The One-Line Placard Contest**
(`u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2`, $2 prize, winner takes all).

`main.ts` (Node 22, no dependencies) writes one original museum placard —
a single line, at most 180 characters, labelling an ordinary office object
as an ancient artifact, complete with catalogue date, material and donor —
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `./output/entry.txt` when the
variable is unset). The line is a fixed string in the source: deterministic,
no network, no randomness, no trailing newline.

Run it:

```sh
node main.ts
```
