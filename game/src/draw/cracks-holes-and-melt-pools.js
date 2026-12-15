// Cracks spider wider as ice fails; broken tiles are black water.
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { text } from '../ui/text-styles-for-every-panel.js';
import { ell, seg } from './unit-body-coat-belt-and-boots.js';
export function drawCracks(ctx, tile, time) {
  const c = tileCenter(tile.x, tile.y);
  if (tile.ice <= 0) {
    ell(ctx, c.x, c.y, 46, 22, '#0a3d55'); ell(ctx, c.x, c.y, 32, 15, '#052638');
    ctx.strokeStyle = '#e8f6fc'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.ellipse(c.x, c.y, 46, 22, 0, 0, Math.PI * 2); ctx.stroke();
    const ripple = 16 + Math.sin(time * 2.4 + tile.crackSeed) * 5;
    ctx.strokeStyle = 'rgba(160,220,240,0.75)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(c.x, c.y, ripple + 10, (ripple + 10) / 2, 0, 0, Math.PI * 2); ctx.stroke();
    return;
  }
  const sev = tile.ice < 30 ? 3 : tile.ice < 50 ? 2 : tile.ice < 72 ? 1 : 0;
  if (tile.terrain === 'melt-pool') ell(ctx, c.x, c.y, 30, 14, 'rgba(64,165,205,0.6)');
  if (!sev) return;
  const ink = sev === 3 ? 'rgba(10,36,66,0.97)' : sev === 2 ? 'rgba(22,66,104,0.88)' : 'rgba(44,100,142,0.5)';
  const arms = 2 + sev * 2;
  // Two passes: a pale halo first, then the dark core on top, so a
  // crack reads as one sharp line on clean glass at thumbnail size.
  for (const pass of [0, 1]) {
    const tone = pass === 0 ? 'rgba(240,250,255,0.75)' : ink;
    const grow = pass === 0 ? 2.2 : 0;
    for (let i = 0; i < arms; i++) {
      const ang = i / arms * Math.PI * 2 + (tile.crackSeed % 10) / 6;
      const len = 17 + sev * 11 + ((tile.crackSeed + i * 37) % 14);
      const ex = c.x + Math.cos(ang) * len, ey = c.y + Math.sin(ang) * len * 0.5;
      const mx = (c.x + ex) / 2 + 4, my = (c.y + ey) / 2 - 3;
      seg(ctx, c.x, c.y, mx, my, (sev === 3 ? 3.2 : 2.1) + grow, tone);
      seg(ctx, mx, my, ex, ey, (sev === 3 ? 2.6 : 1.8) + grow, tone);
      if (sev >= 2) seg(ctx, (c.x + ex) / 2, (c.y + ey) / 2,
        (c.x + ex) / 2 + Math.cos(ang + 0.95) * 15,
        (c.y + ey) / 2 + Math.sin(ang + 0.95) * 7.5, 1.8 + grow, tone);
    }
  }
  if (sev === 3) text(ctx, `${tile.ice}%`, c.x, c.y + 19, 12, '#c1442e', 'center', 900);
}
