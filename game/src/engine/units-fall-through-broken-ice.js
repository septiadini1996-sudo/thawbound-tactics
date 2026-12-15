import { G, tileAt, addLog } from './game-state-holds-the-whole-lake.js';
import { fallThreshold } from './small-numbers-clamped-and-formatted.js';
import { spawnShards, addFloater } from './crack-the-ice-and-spread-the-damage.js';
import { sfx } from './sound-toggle-and-lake-noises.js';
export function checkFall(unit) {
  if (!unit.alive) return false;
  const tile = tileAt(unit.x, unit.y);
  if (!tile) return false;
  if (tile.ice <= fallThreshold(unit.weight)) {
    unit.alive = false;
    unit.fallT = 0.04;
    tile.ice = 0;
    unit.hp = 0;
    spawnShards(unit.x, unit.y, 26, '#bfe6f5');
    addFloater(unit.x, unit.y, 'THROUGH THE ICE', '#ffd166');
    sfx.splash();
    G.shake = 7;
    if (unit.side === 'foe') { G.stats.drowned++; G.stats.score += unit.boss ? 500 : 120; }
    addLog(`${unit.name} goes through the ice at ${tile.ice}%.`);
    return true;
  }
  return false;
}
export function checkAllFalls() {
  let fell = 0;
  for (const unit of [...G.units]) if (checkFall(unit)) fell++;
  return fell;
}
