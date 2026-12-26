# Santa's Backup Reindeer: The One-Line Naming Contest

[![make.fun · u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)
[![rank](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce/iqihbwb/makefun-santa-reindeer/rank.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)
[![reward](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce/iqihbwb/makefun-santa-reindeer/reward.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)

Entry for the [make.fun bounty: Santa's Backup Reindeer: The One-Line Naming Contest](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce) (`u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce`).

## Output

Running `node main.ts` writes a single UTF-8 sentence (156 characters, max 160, no trailing newline) to `/output/entry.txt` (falling back to `./output/entry.txt` on Windows when `/output` does not exist):

> Tarmac—Santa's standby reindeer who only deploys when Blitzen pulls a hammy, de-ices his own antlers with cheap bourbon, and never waives the holiday surcharge.

## Verification

- Zero external dependencies; Node.js >= 22.18.
- Deterministic output across repeated runs with exit code `0`.

```powershell
node main.ts
(Get-FileHash output\entry.txt -Algorithm SHA256).Hash
```

## Ownership & License

Payout wallet is declared in `.makefun/owner.json`. Licensed under MIT.
