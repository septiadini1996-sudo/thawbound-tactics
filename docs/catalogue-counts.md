# Catalogue

All numbers come from data files under `game/src/data/` and are checked by
`tools/selftest.mjs`:

- 42 battles across 7 lakes, six per lake, boss last
- 18 classes, five abilities each: 90 abilities
- 120 combos pairing an ability with a situation (weight, thin ice, melt)
- 36 foes and 14 bosses, each boss with an ice rule
- 7 lakes with falling base ice, 60 terrain rules

Depth is a decision, not a list: deploy 4 of 18 classes under a weight
cap, read the forecast (damage, hit, FALLS) before committing, and let
120 combos and 60 terrain rules change what the same tile means.
