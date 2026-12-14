import { G, tileAt } from './game-state-holds-the-whole-lake.js';
import { sfx } from './sound-toggle-and-lake-noises.js';
import { addFloater } from './crack-the-ice-and-spread-the-damage.js';
const FLAVOUR = [
  'The ice shifted under the shot.',
  'Wind off the lake took it wide.',
  'A crack sang and the aim wandered.',
  'The target slid half a tile.',
];
export function explainMiss(attacker, ability, target, fc, roll) {
  const ownTile = tileAt(attacker.x, attacker.y);
  const lines = [
    [`Base ${ability.name}`, `${ability.hit}%`],
    ...fc.reasons,
    ['Roll needed', `under ${fc.hit}`],
    ['Roll', `${roll} — missed by ${roll - fc.hit}`],
  ];
  if (ownTile && ownTile.ice < 50) lines.push(['Your footing', `ice ${ownTile.ice}%`]);
  G.lastMiss = {
    title: 'LAST SHOT MISSED',
    flavour: FLAVOUR[Math.floor(G.rng() * FLAVOUR.length)],
    lines,
  };
  G.stats.misses++;
  addFloater(target.x, target.y, 'MISSED', '#ffb3a7');
  sfx.miss();
  return G.lastMiss;
}
