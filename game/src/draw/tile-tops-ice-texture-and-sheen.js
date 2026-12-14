// Premium ice: faceted tiles, frozen bubbles, snow drifts, sun sheen.
import { tileCorners, tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { terrainById } from '../data/catalog-foes-bosses-lakes.js';
import { shadeColor, poly, ell } from './unit-body-coat-belt-and-boots.js';
export function drawTileTop(ctx, tile, time) {
  const [t, r, b, l] = tileCorners(tile.x, tile.y), c = tileCenter(tile.x, tile.y);
  const base = terrainById(tile.terrain).color;
  const v = ((tile.x * 7 + tile.y * 13) % 5 - 2) * 6; // no two tiles alike
  const thin = tile.terrain === 'thin-ice' || tile.ice < 55;
  poly(ctx, [[t.x, t.y], [r.x, r.y], [c.x, c.y], [l.x, l.y]], shadeColor(base, v + 20));
  poly(ctx, [[l.x, l.y], [c.x, c.y], [b.x, b.y]], shadeColor(base, v - 8));
  poly(ctx, [[c.x, c.y], [r.x, r.y], [b.x, b.y]], shadeColor(base, v - 26));
  if (thin) ell(ctx, c.x, c.y + 2, 36, 16, 'rgba(12,72,108,0.42)'); // dark water showing through
  const seed = tile.crackSeed;
  ell(ctx, c.x + (seed % 37) - 18, c.y + (seed % 13) - 6, 17, 6.4, 'rgba(255,255,255,0.5)'); // snow drift
  ell(ctx, c.x - (seed % 29) + 8, c.y - (seed % 11) + 4, 11, 4.4, 'rgba(255,255,255,0.38)');
  ctx.fillStyle = 'rgba(255,255,255,0.65)'; // frozen bubbles
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(c.x + ((seed + i * 57) % 61) - 30, c.y + ((seed + i * 31) % 25) - 12, 1.5 + (i % 3) * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(70,135,175,0.5)'; ctx.lineWidth = 1.3; // hairline veins
  for (let i = 0; i < 2; i++) {
    const sx = c.x + ((seed + i * 131) % 45) - 22, sy = c.y + ((seed + i * 47) % 19) - 9;
    ctx.beginPath(); ctx.moveTo(sx - 19, sy + 6);
    ctx.quadraticCurveTo(sx, sy - 5, sx + 21, sy + 4); ctx.stroke();
  }
  poly(ctx, [[t.x, t.y], [r.x, r.y], [b.x, b.y], [l.x, l.y]],
    `rgba(255,176,96,${0.05 + 0.03 * Math.sin(time * 0.8 + tile.x + tile.y)})`,
    'rgba(84,150,190,0.55)', 1.4);
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.6; // lit top edge
  ctx.beginPath(); ctx.moveTo(l.x, l.y); ctx.lineTo(t.x, t.y); ctx.lineTo(r.x, r.y); ctx.stroke();
}
