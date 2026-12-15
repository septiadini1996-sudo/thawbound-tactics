// Snowfield first, fractures over white snow.
import { tileCorners, tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { terrainById } from '../data/catalog-foes-bosses-lakes.js';
import { shadeColor, poly, ell, seg } from './unit-body-coat-belt-and-boots.js';

export function drawTileTop(ctx, tile) {
  const [t, r, b, l] = tileCorners(tile.x, tile.y);
  const c = tileCenter(tile.x, tile.y);
  const base = terrainById(tile.terrain).color;
  const seed = tile.crackSeed;
  const drift = ((tile.x * 7 + tile.y * 13) % 5 - 2) * 3;
  const weak = tile.terrain === 'thin-ice' || tile.ice < 58;
  poly(ctx, [[t.x, t.y], [r.x, r.y], [b.x, b.y], [l.x, l.y]],
    shadeColor(base, weak ? 34 : 52));
  poly(ctx, [[t.x, t.y], [c.x, c.y], [l.x, l.y]],
    shadeColor(base, drift + (weak ? 48 : 68)));
  poly(ctx, [[c.x, c.y], [r.x, r.y], [b.x, b.y]],
    shadeColor(base, drift + (weak ? 12 : 30)));
  const inset = (p, k) => [c.x + (p.x - c.x) * k, c.y + (p.y - c.y) * k];
  poly(ctx, [inset(t, 0.82), inset(r, 0.82), inset(b, 0.82), inset(l, 0.82)],
    weak ? 'rgba(232,246,252,0.88)' : 'rgba(255,255,255,0.94)');
  ell(ctx, c.x + 8, c.y + 7, 30, 12,
    weak ? 'rgba(30,105,150,0.34)' : 'rgba(120,180,215,0.28)');
  ell(ctx, c.x - 14, c.y - 6, 24, 9, 'rgba(255,255,255,0.9)');
  const sx = c.x - 34 + ((seed * 13) % 20), sy = c.y - 8 + (seed % 6);
  seg(ctx, sx, sy, sx + 44, sy - 9, 3, 'rgba(255,176,100,0.34)');
  for (let i = 0; i < 4; i++) {
    const x = c.x - 30 + ((seed + i * 23) % 58);
    const y = c.y - 9 + ((seed + i * 11) % 18);
    ell(ctx, x, y, 2.2, 1.1, 'rgba(255,255,255,0.95)');
  }
  poly(ctx, [[t.x, t.y], [r.x, r.y], [b.x, b.y], [l.x, l.y]],
    'rgba(255,182,104,0.04)', 'rgba(16,58,92,0.78)', 2);
  seg(ctx, l.x, l.y, t.x, t.y, 2.4, 'rgba(255,255,255,0.98)');
  seg(ctx, t.x, t.y, r.x, r.y, 2.4, 'rgba(255,255,255,0.98)');
}
