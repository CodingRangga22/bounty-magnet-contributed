# MAGNET - one bounty pulls the fees: 1 bounty, $10 pool, $0.75 entry, 3 paid places

[![rank](https://make.fun/badge/bounty-contributed-daily-20261215-0800/CodingRangga22/bounty-magnet-contributed/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261215-0800)
[![reward](https://make.fun/badge/bounty-contributed-daily-20261215-0800/CodingRangga22/bounty-magnet-contributed/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261215-0800)
[![bounty](https://make.fun/badge/bounty-contributed-daily-20261215-0800.svg)](https://make.fun/bounty/bounty-contributed-daily-20261215-0800)

Entry for the make.fun bounty [Get the most money contributed to the bounties you launch on make.fun](https://make.fun/bounty/bounty-contributed-daily-20261215-0800).

The bounty this entry names is my own sponsored bounty, the
[Pump.fun Paper Trading Sprint](https://make.fun/bounty/u-ranswebthree-pump-fun-paper-trading-sprint-b1f350ec):
a $10 pool, 3 paid places ($5 / $3 / $2), a $0.75 entry fee, and every bot
replayed over the same fresh 6-hour pump.fun data, highest net PnL wins.
Entries open 2026-12-17 16:00 WIB and the final replay starts
2026-12-21 01:30 WIB. The pot grows with every entry.

`BOUNTY.json` at the repository root names that bounty, and `main.ts`
(Node 22, standard library only, no network) copies it to the output
directory where the house gate reads it. The score is the entry fees the
counted entrants of the named bounty paid, as make.fun reads them in its
own database.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/BOUNTY.json` is then byte for byte this repository's `BOUNTY.json`.
