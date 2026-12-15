# Renderer notes

Canvas 2D draws one sunset lake as a physical place: violet sky, low sun,
jagged ridges, gold sun road on teal water, shore pines, a lit cabin,
tent and sled, and a thick floe with a worn timber dock rim. Still world
and board layers are cached offscreen and blitted; units, snow, rings,
particles, and panels stay live at sixty frames.

## Cover anatomy

The floe owns the frame. Clean glass ice with four quiet sun facets per
tile, one sunset sheen, one snow drift, one fracture vein, and cracks
drawn as a pale halo under a dark core so they stay sharp shrunk down.
Behind the board, three mountain ranges layer by atmosphere: jagged
asymmetric crests, torn lit faces, snow ribbons that follow the ridge
and finger down the gullies, and a pine tree line at the near foot.
Five strata, icicles, foam, and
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
