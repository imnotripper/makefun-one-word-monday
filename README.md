[![make.fun · u-jackxyz72-one-word-for-monday-b652034d](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/imnotripper/makefun-one-word-monday/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/imnotripper/makefun-one-word-monday/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)

# One Word for Monday

A deterministic emitter for [One Word for Monday](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d): it writes one word — a new name for Monday — to `/output/entry.txt`.

> Munday

## How to run

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18+ runs the TypeScript directly, no dependencies, no build step. The output is byte-identical on every run: the same single word, every time.

## Verification

```sh
node main.ts && sha256sum /output/entry.txt
node main.ts && sha256sum /output/entry.txt   # identical hash both runs
```

Verified 2026-12-01: two runs, SHA-256 `7b5fd48284b333b03bbe10f926df3d2944f3f6459147ae97bf16374005532da7` both times, file is 6 bytes / 6 chars (within the 1–20 char gate), valid UTF-8, a single word with no spaces, no trailing newline, no leading/trailing whitespace.
