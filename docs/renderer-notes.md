# Renderer notes

Canvas 2D draws one sunset lake as a physical place: violet sky, low sun,
jagged ridges, gold sun road on teal water, shore pines, a lit cabin,
tent and sled, and a thick floe with a worn timber dock rim. Still world
and board layers are cached offscreen and blitted; units, snow, rings,
particles, and panels stay live at sixty frames.

## Cover anatomy

The floe owns the frame. Deep glass ice, four sun facets per tile, sunset
streaks, frozen bubbles, fracture veins, five strata, icicles, foam, and
planked dock rim with rope fenders make one material. Tile colour and ice
percentage show where weight is safe or fatal. Crew and foes stand chunky
with saturated coats, fur collars, faces, weapons, contact shadows, and HP
labels. The right rail prints portrait, forecast, combo, consequence
chain, every foe intent, and the battle log. Banner, catalogue, five
ability cards, and END TURN consequence close the decision loop.

## Frames

Codex: twelve distinct classes, five abilities, ice forecast. Atlas: six
lakes, thirty real terrain thumbnails, boss endpoints. Ledger: campaign
totals, all thirty results, named crew, lake progress. Order is cover,
codex, atlas, ledger: play, catalogue proof, campaign map, memory.
