# Best One Line of Python

[![make.fun](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/c/u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/hiepbui91/best-one-line-of-python/rank.svg)](https://make.fun/c/u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/hiepbui91/best-one-line-of-python/reward.svg)](https://make.fun/c/u-mfnakmal-best-one-line-of-python-04eb5875)

A one-line sparkline machine for make.fun's "Best One Line of Python" bounty: feed it numbers on stdin and it draws their shape in Unicode block levels.

## The line

> `import sys;(lambda n:print(''.join('▁▂▃▄▅▆▇█'[int(v/max(n)*7)] for v in n)))([float(x) for x in sys.stdin.read().split()])`

`echo "1 2 5 3 8 4 9 2 6" | python3 entry.txt` → `▁▂▄▃▇▄█▂▅`

## Layout

- `main.ts` — the make.fun entrypoint: writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`)
- `LICENSE` — MIT
