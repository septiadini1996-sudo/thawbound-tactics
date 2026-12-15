# Catalogue

All numbers come from data files under `game/src/data/` and are checked by
`tools/selftest.mjs`:

- 36 battles across 6 lakes, six per lake, boss last
- 16 classes, five abilities each: 80 abilities
- 96 combos pairing an ability with a situation (weight, thin ice, melt)
- 30 foes and 12 bosses, each boss with an ice rule
- 6 lakes with falling base ice, 48 terrain rules

Depth is a decision, not a list: deploy 4 of 16 classes under a weight
cap, read the forecast (damage, hit, FALLS) before committing, and let
96 combos and 48 terrain rules change what the same tile means.
