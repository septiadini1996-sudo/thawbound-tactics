# Engine notes

One state object (`game-state-holds-the-whole-lake.js`) is read by every
scene and mutated by the engine: forecast, crack both tiles, fall check,
enemy intents, enemy turn, thaw, win/lose. Battles are seeded, so the same
battle always builds the same lake. Misses explain themselves with the
base chance, modifiers, and the roll.
