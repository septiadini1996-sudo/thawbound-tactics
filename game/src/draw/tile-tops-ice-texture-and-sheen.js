// Clean glass ice: one soft gradient heart, a single sunset sheen,
// snow only where it drifted. Quiet at judge size, never speckled.
import { tileCorners, tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { terrainById } from '../data/catalog-foes-bosses-lakes.js';
import { shadeColor, poly, ell, seg } from './unit-body-coat-belt-and-boots.js';

export function drawTileTop(ctx, tile) {
  const [t, r, b, l] = tileCorners(tile.x, tile.y);
  const c = tileCenter(tile.x, tile.y);
  const base = terrainById(tile.terrain).color;
  const seed = tile.crackSeed;
  const drift = ((tile.x * 7 + tile.y * 13) % 5 - 2) * 4;
  const thin = tile.terrain === 'thin-ice' || tile.ice < 55;

  // Four quiet facets from one low sun: contrast stays gentle so the
  // sheet reads as a single pane of glass, not four patched triangles.
  poly(ctx, [[t.x, t.y], [c.x, c.y], [l.x, l.y]], shadeColor(base, drift + 17));
  poly(ctx, [[t.x, t.y], [r.x, r.y], [c.x, c.y]], shadeColor(base, drift + 6));
  poly(ctx, [[l.x, l.y], [c.x, c.y], [b.x, b.y]], shadeColor(base, drift - 5));
  poly(ctx, [[c.x, c.y], [r.x, r.y], [b.x, b.y]], shadeColor(base, drift - 15));

  // Depth lives in one broad, pale heart; thin ice runs a touch
  // deeper blue, but no tile carries dark blotches or random spots.
  ell(ctx, c.x + 4, c.y + 4, 34, 15,
    thin ? 'rgba(24,96,140,0.26)' : 'rgba(52,126,168,0.16)');
  ell(ctx, c.x - 9, c.y - 4, 25, 10, 'rgba(214,240,252,0.30)');

  // Sunset sheen: two long, soft raking streaks toward the sun,
  // placed by seed so neighbours differ without turning into noise.
  const sheenY = c.y - 9 + (seed % 7);
  const sheenX = c.x - 30 + ((seed * 13) % 22);
  seg(ctx, sheenX, sheenY, sheenX + 46, sheenY - 10, 3.2, 'rgba(255,178,102,0.30)');
  seg(ctx, sheenX + 8, sheenY + 11, sheenX + 42, sheenY + 3, 2.2,
    'rgba(255,196,124,0.20)');

  // One wind-combed snow drift per tile, low and wide, hugging an
  // edge instead of sitting in the middle like a stain.
  const driftX = c.x + ((seed * 17) % 41) - 20;
  const driftY = c.y + 8 + ((seed * 7) % 9);
  ell(ctx, driftX, driftY, 16, 4.4, 'rgba(255,255,255,0.42)');
  ell(ctx, driftX - 6, driftY - 2, 9, 2.8, 'rgba(255,255,255,0.34)');

  // A single pale fracture vein, drawn as one clean kinked line.
  const veinX = c.x + ((seed * 29) % 37) - 18;
  const veinY = c.y - 2 + ((seed * 11) % 13);
  seg(ctx, veinX - 17, veinY + 6, veinX - 2, veinY - 3, 1.5,
    'rgba(232,248,254,0.55)');
  seg(ctx, veinX - 2, veinY - 3, veinX + 18, veinY + 3, 1.5,
    'rgba(232,248,254,0.55)');

  // Tile edge last, crisp on every side: dark seam below, sunlit
  // rim above, so the grid stays legible shrunk to a thumbnail.
  poly(ctx, [[t.x, t.y], [r.x, r.y], [b.x, b.y], [l.x, l.y]],
    'rgba(255,182,104,0.05)', 'rgba(18,62,96,0.62)', 1.7);
  seg(ctx, l.x, l.y, t.x, t.y, 2, 'rgba(255,242,214,0.9)');
  seg(ctx, t.x, t.y, r.x, r.y, 2, 'rgba(255,242,214,0.9)');
}
