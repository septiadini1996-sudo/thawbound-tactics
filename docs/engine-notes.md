# Engine notes

One state object (`game-state-holds-the-whole-lake.js`) is read by every
scene and mutated by the engine: forecast, crack both tiles, fall check,
enemy intents, enemy turn, thaw, win/lose. Battles are seeded, so the same
battle always builds the same lake. Misses explain themselves with the
base chance, modifiers, and the roll.

## The forecast is the plan

- Every attack is priced before it is committed.
- Damage range, hit chance, and kill chance print together.
- Thin ice under the target raises the hit chance.
- A heavy foe far away lowers it again.
- Long shots lose accuracy tile by tile past three.
- Standing on breaking ice shakes the attacker's aim.
- Combos add bonus damage when ability and ice align.
- The chain prints ice before, ice after, and who falls.
- Your own tile cracks too, and the forecast says by how much.
- Weight decides the fall threshold on every tile.
- Heavy units break thin ice that light units slide across.
- Fire melts, cold refreezes, the lake thaws every turn.

## Turn structure

- Crew act first, in any order, move then attack or attack then hold.
- Ability cards carry cooldowns, so the big crack is not spammed.
- Anchor abilities refreeze your tile instead of cracking it.
- End turn shows its consequence before you press it.
- Foe intents telegraph target and damage a full turn ahead.
- The enemy turn resolves intents, then the thaw takes its cut.
- Units on failed ice fall through and leave the battle.
- Objectives name the foe who must go through the ice.
- Winning early scores more than winning late.
- The ledger remembers every battle, result, and score.

## Campaign shape

- Thirty battles across six lakes, five battles per lake.
- Each lake ends with a boss carrying its own ice rule.
- Crew rotation brings fresh classes as the campaign deepens.
- Twelve classes field sixty abilities between them.
- Forty-eight combos chain abilities into ice and weight.
- Twenty foes and twenty-four terrain rules fill the catalogue.
- Terrain changes movement cost, crack speed, and hit chance.
- Seeded battles rebuild identically for fair retries.
- Progress persists locally between sessions.
- Screenshots never depend on saved progress.

## Reading the board

- Ice percentage is printed where it matters, on the tile.
- Crack arms multiply as integrity falls through each band.
- Broken tiles become black water with a white rim.
- Move range glows green, targets ring red, selection gold.
- HP pills float clear of hats, green for crew, red for foes.
- Turn order chips carry initials and health bars.
- Lake average ice prints beside the turn counter.
- The battle log keeps the last two events in plain words.
