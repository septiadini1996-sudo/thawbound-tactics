// Breaking snow: fractures, shards, black water.
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { text } from '../ui/text-styles-for-every-panel.js';
import { ell, seg, poly } from './unit-body-coat-belt-and-boots.js';

function jaggedRing(c, rx, ry, seed, grow) {
  const pts = [];
  for (let i = 0; i < 11; i++) {
    const a = i / 11 * Math.PI * 2;
    const k = grow * (0.78 + ((seed + i * 29) % 10) / 26);
    pts.push([c.x + Math.cos(a) * rx * k, c.y + Math.sin(a) * ry * k]);
  }
  return pts;
}

export function drawCracks(ctx, tile, time) {
  const c = tileCenter(tile.x, tile.y);
  const seed = tile.crackSeed;
  if (tile.ice <= 0) {
    poly(ctx, jaggedRing(c, 52, 27, seed, 1.12), '#f4fbff');
    poly(ctx, jaggedRing(c, 47, 24, seed + 7, 1), '#0b4a68');
    poly(ctx, jaggedRing(c, 34, 17, seed + 13, 1), '#04283e');
    const ripple = 15 + Math.sin(time * 2.4 + seed) * 4;
    ctx.strokeStyle = 'rgba(170,225,245,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, ripple + 9, (ripple + 9) / 2, 0, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const a = seed + i * 1.32;
      const x = c.x + Math.cos(a) * 48, y = c.y + Math.sin(a) * 24;
      poly(ctx, [[x - 8, y + 3], [x + 2, y - 8], [x + 10, y + 4]],
        '#ffffff', 'rgba(20,70,105,0.85)', 1.6);
    }
    return;
  }
  if (tile.terrain === 'melt-pool') ell(ctx, c.x, c.y, 31, 15, 'rgba(38,130,175,0.65)');
  const sev = tile.ice < 34 ? 3 : tile.ice < 58 ? 2
    : tile.terrain === 'thin-ice' ? 1 : 0;
  if (!sev) return;
  const arms = 4 + sev * 2;
  for (let i = 0; i < arms; i++) {
    const a = i / arms * Math.PI * 2 + (seed % 10) / 7;
    const len = 30 + sev * 9 + ((seed + i * 37) % 13);
    const bend = ((seed + i * 17) % 9) - 4;
    const p1 = [c.x + Math.cos(a) * len * 0.42 + bend,
      c.y + Math.sin(a) * len * 0.21 - 3];
    const p2 = [c.x + Math.cos(a + 0.16) * len * 0.74 - bend,
      c.y + Math.sin(a + 0.16) * len * 0.37 + 2];
    const p3 = [c.x + Math.cos(a) * len, c.y + Math.sin(a) * len * 0.5];
    for (const [w, tone] of [[7.5, 'rgba(255,255,255,0.95)'],
      [3.6, sev === 3 ? '#0a2c4e' : '#174d78']]) {
      seg(ctx, c.x, c.y, p1[0], p1[1], w, tone);
      seg(ctx, p1[0], p1[1], p2[0], p2[1], w * 0.82, tone);
      seg(ctx, p2[0], p2[1], p3[0], p3[1], w * 0.58, tone);
      if (sev >= 2) {
        seg(ctx, p2[0], p2[1], p2[0] + Math.cos(a + 1) * 17,
          p2[1] + Math.sin(a + 1) * 8.5, w * 0.55, tone);
        seg(ctx, p1[0], p1[1], p1[0] + Math.cos(a - 1.1) * 13,
          p1[1] + Math.sin(a - 1.1) * 6.5, w * 0.5, tone);
      }
    }
  }
  ell(ctx, c.x, c.y, 7 + sev * 2, 4 + sev, '#0d3d5f');
  ell(ctx, c.x - 2, c.y - 2, 5 + sev, 2.6 + sev * 0.6, '#ffffff');
  if (sev >= 2) {
    for (let i = 0; i < sev + 2; i++) {
      const a = seed * 0.7 + i * 1.57;
      const x = c.x + Math.cos(a) * (15 + sev * 4);
      const y = c.y + Math.sin(a) * (8 + sev * 2);
      poly(ctx, [[x - 10, y + 4], [x + 1, y - 11 - sev * 2], [x + 11, y + 5]],
        '#ffffff', 'rgba(18,66,100,0.9)', 1.8);
      poly(ctx, [[x + 1, y - 11 - sev * 2], [x + 11, y + 5], [x + 2, y + 5]],
        'rgba(150,205,235,0.85)');
    }
  }
  if (sev === 3) text(ctx, `${tile.ice}%`, c.x, c.y + 21, 12, '#c1442e', 'center', 900);
}
