# Renderer notes

Canvas 2D draws one sunset lake as a physical place: banded sky, low sun,
faceted ridges, open water, shore pines, camp props, and a thick floe.
Still world and board layers are cached offscreen and blitted; units,
snow, rings, particles, and panels stay live at sixty frames.

## Cover anatomy

The floe owns the frame. Five ice strata, icicles, foam, mineral grain,
frozen bubbles, melt pools, cracks, and warm sun sheen make one material.
Tile colour and ice percentage show where weight is safe or fatal.
Crew and foes stand large with contact shadows, class silhouettes, faces,
fur, weapons, and HP labels. The right rail prints portrait, forecast,
combo, consequence chain, every foe intent, and the battle log. The
mechanic banner, catalogue, five ability cards, and END TURN consequence
close the decision loop without covering the board.

## Frames

Codex puts twelve distinct classes before detail, then five abilities and
an ice forecast. Atlas shows six lakes and thirty real terrain thumbnails
with boss endpoints. Ledger prints campaign totals, all thirty results,
the named crew, and lake progress. Screenshot order is cover, codex,
atlas, ledger: play, catalogue proof, campaign map, campaign memory.
