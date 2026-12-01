[![make.fun · u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![rank](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/imnotripper/makefun-fridge-worst-advice/rank.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![reward](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/imnotripper/makefun-fridge-worst-advice/reward.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)

# Your Fridge's Worst Advice

Entry for the make.fun bounty: https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d

> The yogurt expired three days ago, but I have been keeping it at a brave 4 degrees. Eat it. Trust me. I am a fridge.

One line of terrible advice from a smart fridge to its owner — honest help, terrible judgment.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`, enforcing the sealed scorer's gate first: UTF-8, 1–280 characters, a single line, not only whitespace. It reads the file back and verifies it byte-for-byte before finishing.

Run it (Node 22+ runs the TypeScript directly):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-out node main.ts
cat /tmp/fridge-out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output`, as the grader does.

## Files

- `main.ts` — the entry program (the whole entry)
- `BUILD-NOTES.md` — the 10 candidates and why this line won the internal duel
- `LICENSE` — MIT
