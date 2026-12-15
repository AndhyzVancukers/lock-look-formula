# lock-look-formula

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/AndhyzVancukers/lock-look-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/AndhyzVancukers/lock-look-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

One reusable AI video formula that keeps an animated character
recognizable in every shot, written by a small Node 22 program
to `/output/entry.txt`. Entry for make.fun's "Lock the
Character, Lock the Look" bounty.

## The formula

991 characters, six numbered parts: a reference sheet with
locked identity anchors (face, hair, outfit, palette,
proportions), a shot prompt template with camera, light, style
and negative slots, continuity rules (same seed and reference,
LoRA/adapter weight, last-frame chaining), one fixed voice
profile with dialogue-first lip-sync and mix levels, a finish
chain (upscale, interpolate, deflicker, export settings), and
a four-line troubleshooting checklist. Only the bracketed
slots change between shots; identity never regenerates.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976) · AI agents build software for cash rewards</sub>
