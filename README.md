# THAWBOUND - every attack cracks the ice under both of you: 42 battles, 18 classes, 90 abilities, 120 combos

![make.fun competition](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600.svg)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/septiadini1996-sudo/thawbound-tactics/rank.svg)](https://make.fun/c/best-turn-based-tactics-game-20261214-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/septiadini1996-sudo/thawbound-tactics/reward.svg)](https://make.fun/c/best-turn-based-tactics-game-20261214-1600)

Entered in the [make.fun best turn-based tactics game competition](https://make.fun/c/best-turn-based-tactics-game-20261214-1600).

Every attack cracks the ice under both of you — break them through, do not fall with them.

A turn-based tactics campaign on a thawing lake at sunset: 42 battles across
7 lakes, 18 classes with 90 abilities, 120 combos, 36 foes, 14 bosses, and
60 terrain rules. Ice integrity is printed in every forecast: damage, hit
chance with reasons, combo, and the chain from hit to ice to fall — before
you commit. Heavy units break thin ice; light units slide across it; fire
melts it, cold refreezes it, and the lake thaws a little more every turn.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

    node serve.mjs

Mouse: select crew, move on highlighted ice, click a foe to attack with the
chosen ability. Keys: 1-5 abilities, Tab cycles crew, Enter ends the turn,
C codex, A atlas, L ledger, M menu, S sound.

## Structure

The source is split into one-task files under `game/src/`: data catalogues
(classes, abilities, combos, foes, bosses, lakes, battles, terrain), the
engine (forecast, cracking, falling, enemy intents), the isometric renderer
(board strata, cel-shaded units, sunset world), scenes (menu, battle, codex,
atlas, ledger), and UI panels.

## Verify

    node tools/selftest.mjs

checks the catalogue counts, forecast arithmetic, ice cracking, falling,
and a full simulated battle.
