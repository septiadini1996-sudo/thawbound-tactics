// Clean snow first: white field, soft drifts, faint grid.
import { tileCorners, tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { ell, seg, poly } from './unit-body-coat-belt-and-boots.js';

export function drawTileTop(ctx, tile) {
  const [t, r, b, l] = tileCorners(tile.x, tile.y);
  const c = tileCenter(tile.x, tile.y);
  const seed = tile.crackSeed;
  const weak = tile.terrain === 'thin-ice' || tile.ice < 58;
  poly(ctx, [[t.x, t.y], [r.x, r.y], [b.x, b.y], [l.x, l.y]],
    weak ? '#eef6fa' : '#fcfdff');
  ell(ctx, c.x + 6, c.y + 13, 42, 13, 'rgba(165,205,232,0.20)');
  ell(ctx, c.x - 18, c.y - 8, 34, 11, 'rgba(255,255,255,0.95)');
  for (let i = 0; i < 3; i++) {
    const x = l.x + 18 + ((seed + i * 31) % 62);
    const y = b.y - 6 - ((seed + i * 7) % 8);
    ell(ctx, x, y + 2, 17, 5, 'rgba(170,210,235,0.35)');
    ell(ctx, x, y, 17, 5, '#ffffff');
  }
  for (let i = 0; i < 11; i++) {
    const x = c.x - 42 + ((seed * 3 + i * 19) % 84);
    const y = c.y - 15 + ((seed + i * 13) % 30);
    ell(ctx, x, y, 1.7, 0.9,
      i % 3 ? 'rgba(255,255,255,0.98)' : 'rgba(190,225,248,0.8)');
  }
  poly(ctx, [[t.x, t.y], [r.x, r.y], [b.x, b.y], [l.x, l.y]],
    'rgba(255,255,255,0)', 'rgba(150,190,215,0.38)', 1);
  seg(ctx, l.x + 3, l.y, t.x, t.y + 2, 2, 'rgba(255,255,255,0.98)');
  seg(ctx, t.x, t.y + 2, r.x - 3, r.y, 2, 'rgba(255,255,255,0.9)');
}
