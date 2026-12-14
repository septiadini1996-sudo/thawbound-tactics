# Renderer notes

Canvas 2D, layered: sunset sky and sun, snow-capped mountains, lake water
with a golden reflection path, pine shore and props, the volumetric ice
board (strata sides, icicles, veined tile tops, cracks, holes), cel-shaded
units with class silhouettes, snow, particles, then UI panels.

The board is a physical object in a world, not a diagram: thickness,
waterline shadow, and one consistent sunset light.

## Anatomy of the cover frame

- The floe spans most of the frame width, seven by six tiles.
- Tile tops are faceted into three tones, lit from the sunset side.
- Frozen bubbles, snow drifts, and hairline veins texture every tile.
- Thin ice shows dark water through the surface before it breaks.
- Board sides carry five strata bands with vertical fracture seams.
- Icicles hang along the waterline, foam marks where floe meets lake.
- A snow rim crowns the floe so the board edge reads at a glance.
- Contact shadows ground every unit, prop, and beast on the ice.
- The aim callout pins damage and hit chance to the target tile.
- A dashed line ties the callout to the ring around the target.
- The right panel stacks portrait, forecast, intents, log, end turn.
- The portrait is the selected unit herself, not an icon.
- Forecast numbers print at display size: damage, hit, kill.
- Reasons under the numbers explain every modifier in plain words.
- The combo pill names the combo and its bonus before commit.
- The chain pill runs hit, ice, fall, objective done, in order.
- Intent rows carry a colour chip, foe name, move, and damage.
- The banner states the mechanic in one repeatable sentence.
- The catalogue line counts battles, lakes, classes, abilities.
- Ability cards print damage, hit, ice cost, and cooldown.

## Unit silhouettes

- Bulk and height vary per class, so no two outlines match.
- The scout is slim with a streaming scarf and a whirling sling.
- The frostbow is tall, hooded, quiver on her back, longbow drawn.
- The lanternkeeper is tallest, bent point hat, lantern on a pole.
- The icebreaker is broadest, horned helm, maul like a millstone.
- The netcaster carries the cast net billowing from one hand.
- The mender wears the herb satchel with its red cross.
- The sledrunner stands on wide runners that spread her weight.
- The bellringer swings a hand bell big as a bucket.
- The stonehaul carries the millstone on his back.
- The hookhand coils rope at his hip under the boat hook.
- The coalcook carries the ember pot, steam curling off it.
- The spearwarden plants a kite shield like a door.
- Faces carry brows, nose, mouth, and beard colour per man.
- Hoods frame the face with a fur rim, never cover it.
- The brute is wider than he is tall, tusks over the beard.
- The hag's grey hair explodes around a long-nosed face.
- The wolf runs long and low, mane spiked, jaws open on teeth.
- The cub is round: round ears, stub snout, big paws.
- The imp flies on scalloped bat wings with a spade tail.

## World layers

- Sky bands from indigo through magenta to amber at the horizon.
- Cloud bands catch light underneath and stay dark on top.
- Gulls cross as two-stroke wings, stars come out up high.
- Two mountain ridges facet lit and shadow faces per peak.
- Snow caps sit only on peaks tall enough to hold them.
- Open water darkens with depth away from the horizon.
- The sun glitter path widens as it reaches the viewer.
- Drifting floes carry thickness and a lit rim.
- Pines frame both shores at building scale, snow on each tier.
- The shore camp holds tent, sled, crates, barrels, warning sign.
- Still scenery paints once offscreen and blits every frame.
- Units, overlays, and panels stay live above the cached layers.
- That split is what holds sixty frames in every scene.
