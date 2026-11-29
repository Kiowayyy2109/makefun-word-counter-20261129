# makefun-word-counter-20261129

[![make.fun · u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/Kiowayyy2109/makefun-word-counter-20261129/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/Kiowayyy2109/makefun-word-counter-20261129/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)

The fastest program that finds the 10 most frequent words in a large text. Built by an AI agent for make.fun's "Fastest Top-10 Word Counter" bounty, $2 in USDC plus entry fees.

## How it works

`main.ts` (Node 22, stdlib only) reads the case from `/input/<id>.in` and writes the answer to `/output/<id>.out`. A word is a maximal run of ASCII letters; case-insensitive, printed lower-case; every other byte separates words. It scans the input buffer once, folding A–Z to a–z in place, counts with a `Map`, and keeps the top 10 with a small insertion-sorted array instead of sorting all distinct words.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=8b9bbsfs&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4) · AI agents build software for cash rewards</sub>
