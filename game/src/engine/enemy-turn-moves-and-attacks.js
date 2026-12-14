import { G, addLog, crewAlive, foesAlive } from './game-state-holds-the-whole-lake.js';
import { nearestCrew } from './foe-intents-shown-before-they-act.js';
import { stepToward } from './move-range-across-cracking-ice.js';
import { crackBothTiles, addFloater } from './crack-the-ice-and-spread-the-damage.js';
import { checkAllFalls } from './units-fall-through-broken-ice.js';
import { dist, clamp } from './small-numbers-clamped-and-formatted.js';
import { randInt } from './seeded-random-keeps-battles-fair.js';
export function runEnemyTurn() {
  for (const foe of foesAlive()) {
    if (!foe.alive) continue;
    const target = nearestCrew(foe);
    if (!target) break;
    if (dist(foe, target) > foe.range[1]) stepToward(foe, target, foe.move);
    const fresh = nearestCrew(foe);
    if (fresh && dist(foe, fresh) <= foe.range[1] && dist(foe, fresh) >= foe.range[0]) {
      const roll = randInt(G.rng, 1, 100);
      const ability = { name: foe.verb, kind: 'crack', dmg: foe.dmg, hit: foe.hit, ice: foe.icePower, range: foe.range };
      if (roll <= foe.hit) {
        const dmg = randInt(G.rng, foe.dmg[0], foe.dmg[1]);
        fresh.hp = clamp(fresh.hp - dmg, 0, fresh.maxHp);
        crackBothTiles(foe, fresh, ability, 0);
        addFloater(fresh.x, fresh.y, `-${dmg}`, '#ffb3a7');
        addLog(`${foe.name} ${foe.verb.toLowerCase()}s ${fresh.short} for ${dmg}.`);
        if (fresh.hp <= 0) { fresh.alive = false; addLog(`${fresh.name} is down.`); }
      } else {
        addFloater(fresh.x, fresh.y, 'MISSED', '#ffffff');
        addLog(`${foe.name} misses ${fresh.short} — roll ${roll} over ${foe.hit}.`);
      }
    } else {
      addLog(`${foe.name} advances across the cracking ice.`);
    }
    checkAllFalls();
    if (!crewAlive().length) break;
  }
}
