# MAGNET - one sponsored sprint pulls its entry fees: 1 bounty, $0.75 entry, 3 paid places

[![rank](https://make.fun/badge/bounty-contributed-daily-20261219-0800/CodingRangga22/bounty-magnet-contributed/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261219-0800)
[![reward](https://make.fun/badge/bounty-contributed-daily-20261219-0800/CodingRangga22/bounty-magnet-contributed/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261219-0800)
[![bounty](https://make.fun/badge/bounty-contributed-daily-20261219-0800.svg)](https://make.fun/bounty/bounty-contributed-daily-20261219-0800)

This repository is an entry in make.fun's
[money-contributed bounty, 19 December edition](https://make.fun/bounty/bounty-contributed-daily-20261219-0800).
It names exactly one sponsored bounty of mine, the
[Pump.fun Paper Trading Sprint](https://make.fun/bounty/u-ranswebthree-pump-fun-paper-trading-sprint-b1f350ec).

That sprint started with a $10 prize pool that grows as people enter.
Each entry costs $0.75, and the three paid places take $5, $3, and $2
from the starting pool. Every entrant's bot is replayed over the same
fresh six hours of pump.fun data, and the highest net PnL wins.
Entries opened on 2026-12-17 at 16:00 WIB, and the final replay begins
on 2026-12-21 at 01:30 WIB.

The list in `BOUNTY.json` is the whole entry. When the grader runs
`main.ts`, the program checks that list and copies it unchanged into
the output directory. make.fun then reads the named bounty's counted
entrants and paid entry fees from its own records, so nothing this
repository prints or writes can inflate the score.

To run the same step locally with Node 22 or newer:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

After that command, `out/BOUNTY.json` matches this repository's
`BOUNTY.json` byte for byte.
