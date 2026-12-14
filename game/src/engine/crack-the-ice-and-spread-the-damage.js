import { G, tileAt } from './game-state-holds-the-whole-lake.js';
import { neighbours, tileCenter } from './isometric-grid-math-for-the-lake.js';
import { clamp } from './small-numbers-clamped-and-formatted.js';
import { sfx } from './sound-toggle-and-lake-noises.js';
export function spawnShards(x, y, count, color = '#dff3fb') {
  const c = tileCenter(x, y);
  for (let i = 0; i < count; i++) {
    G.particles.push({
      x: c.x + (G.rng() - 0.5) * 60, y: c.y - G.rng() * 18,
      vx: (G.rng() - 0.5) * 130, vy: -40 - G.rng() * 90,
      life: 0.7 + G.rng() * 0.5, size: 2 + G.rng() * 4, color,
    });
  }
}
export function addFloater(x, y, text, color = '#ffffff') {
  const c = tileCenter(x, y);
  G.floaters.push({ x: c.x, y: c.y - 96, text, color, life: 1.6 });
}
export function crackTile(x, y, amount, spread = true) {
  const tile = tileAt(x, y);
  if (!tile || amount === 0) return 0;
  const before = tile.ice;
  tile.ice = clamp(tile.ice - amount, 0, 100);
  if (amount > 0) {
    spawnShards(x, y, Math.min(16, 4 + amount / 2));
    if (before > 0 && tile.ice === 0) G.stats.iceBroken++;
    if (spread && tile.ice < 50 && tile.ice > 0) {
      const weak = neighbours(x, y).map((n) => tileAt(n.x, n.y))
        .filter((t) => t && t.ice > 0).sort((a, b) => a.ice - b.ice)[0];
      if (weak) weak.ice = clamp(weak.ice - Math.round(amount / 3), 0, 100);
    }
  }
  return before - tile.ice;
}
export function crackBothTiles(attacker, target, ability, bonus = 0) {
  const dealt = crackTile(target.x, target.y, ability.ice + bonus * 2);
  const ownAmount = Math.round(attacker.weight * 3 + Math.max(0, ability.ice) / 3);
  crackTile(attacker.x, attacker.y, ownAmount);
  if (ability.ice > 0) { sfx.crack(); G.shake = Math.min(6, 2 + ability.ice / 8); }
  return dealt;
}
