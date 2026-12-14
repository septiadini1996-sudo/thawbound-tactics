import { G, tileAt, unitAt } from './game-state-holds-the-whole-lake.js';
import { neighbours } from './isometric-grid-math-for-the-lake.js';
import { terrainById } from '../data/catalog-foes-bosses-lakes.js';
export function tilePassable(x, y, mover) {
  const t = tileAt(x, y);
  if (!t || t.ice <= 0 || t.prop) return false;
  const occ = unitAt(x, y);
  if (occ && occ.id !== mover.id) return false;
  return terrainById(t.terrain).moveCost < 9;
}
export function moveRange(unit) {
  const best = new Map();
  const key = (x, y) => `${x},${y}`;
  best.set(key(unit.x, unit.y), 0);
  const queue = [{ x: unit.x, y: unit.y, cost: 0 }];
  while (queue.length) {
    const cur = queue.shift();
    for (const n of neighbours(cur.x, cur.y)) {
      if (!tilePassable(n.x, n.y, unit)) continue;
      const cost = cur.cost + terrainById(tileAt(n.x, n.y).terrain).moveCost;
      if (cost > unit.move) continue;
      if (best.has(key(n.x, n.y)) && best.get(key(n.x, n.y)) <= cost) continue;
      best.set(key(n.x, n.y), cost);
      queue.push({ x: n.x, y: n.y, cost });
    }
  }
  best.delete(key(unit.x, unit.y));
  return [...best.entries()].map(([k, cost]) => {
    const [x, y] = k.split(',').map(Number);
    return { x, y, cost };
  });
}
export function stepToward(unit, goal, steps) {
  let moved = 0;
  while (moved < steps) {
    const options = neighbours(unit.x, unit.y)
      .filter((n) => tilePassable(n.x, n.y, unit))
      .sort((a, b) => (Math.abs(a.x - goal.x) + Math.abs(a.y - goal.y))
        - (Math.abs(b.x - goal.x) + Math.abs(b.y - goal.y)));
    if (!options.length) break;
    const next = options[0];
    const nowDist = Math.abs(unit.x - goal.x) + Math.abs(unit.y - goal.y);
    const nextDist = Math.abs(next.x - goal.x) + Math.abs(next.y - goal.y);
    if (nextDist >= nowDist && moved > 0) break;
    unit.x = next.x; unit.y = next.y; moved++;
    if (nextDist <= 1) break;
  }
  return moved;
}
export { G };
