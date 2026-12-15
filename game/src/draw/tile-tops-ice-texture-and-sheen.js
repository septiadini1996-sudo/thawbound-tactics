// Deep lake ice: dark glass heart, sunset skin, snow only where it fell.
import { tileCorners, tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { terrainById } from '../data/catalog-foes-bosses-lakes.js';
import { shadeColor, poly, ell, seg } from './unit-body-coat-belt-and-boots.js';
export function drawTileTop(ctx, tile, time) {
  const [t, r, b, l] = tileCorners(tile.x, tile.y), c = tileCenter(tile.x, tile.y);
  const base = terrainById(tile.terrain).color, seed = tile.crackSeed;
  const v = ((tile.x * 7 + tile.y * 13) % 5 - 2) * 7;
  const thin = tile.terrain === 'thin-ice' || tile.ice < 55;
  // Four facets, one low sun: lit NW face, deep SE face, glass heart.
  poly(ctx, [[t.x, t.y], [c.x, c.y], [l.x, l.y]], shadeColor(base, v + 30));
  poly(ctx, [[t.x, t.y], [r.x, r.y], [c.x, c.y]], shadeColor(base, v + 10));
  poly(ctx, [[l.x, l.y], [c.x, c.y], [b.x, b.y]], shadeColor(base, v - 12));
  poly(ctx, [[c.x, c.y], [r.x, r.y], [b.x, b.y]], shadeColor(base, v - 30));
  ell(ctx, c.x, c.y + 3, 30, 13, thin ? 'rgba(10,60,98,0.42)' : 'rgba(20,84,126,0.22)');
  ell(ctx, c.x - 6, c.y - 2, 20, 8, 'rgba(205,236,250,0.34)');
  // Sunset skin: warm streaks raking across the glass toward the sun.
  for (let i = 0; i < 3; i++) {
    const yy = c.y - 12 + i * 11 + (seed + i * 17) % 5, xx = c.x - 26 + ((seed + i * 41) % 30);
    seg(ctx, xx, yy, xx + 30 + i * 9, yy - 7, 2.6 - i * 0.5, `rgba(255,${168 + i * 18},92,${0.34 - i * 0.07})`);
  }
  // Snow drifts: small, wind-combed, never a white blanket.
  ell(ctx, c.x + (seed % 37) - 18, c.y + (seed % 13) - 6, 13, 4.6, 'rgba(255,255,255,0.55)');
  ell(ctx, c.x - (seed % 29) + 8, c.y - (seed % 11) + 4, 8, 3.2, 'rgba(255,255,255,0.4)');
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; // frozen bubbles rising in the glass
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(c.x + ((seed + i * 57) % 61) - 30, c.y + ((seed + i * 31) % 25) - 12, 1.4 + (i % 3) * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(220,244,252,0.55)'; ctx.lineWidth = 1.3; // white fracture veins
  for (let i = 0; i < 2; i++) {
    const sx = c.x + ((seed + i * 131) % 45) - 22, sy = c.y + ((seed + i * 47) % 19) - 9;
    ctx.beginPath(); ctx.moveTo(sx - 19, sy + 6);
    ctx.quadraticCurveTo(sx, sy - 5, sx + 21, sy + 4); ctx.stroke();
  }
  poly(ctx, [[t.x, t.y], [r.x, r.y], [b.x, b.y], [l.x, l.y]], 'rgba(255,176,96,0.04)',
    'rgba(16,58,92,0.65)', 1.6);
  ctx.strokeStyle = 'rgba(255,240,210,0.85)'; ctx.lineWidth = 1.8; // sunlit top edge
  ctx.beginPath(); ctx.moveTo(l.x, l.y); ctx.lineTo(t.x, t.y); ctx.lineTo(r.x, r.y); ctx.stroke();
}
