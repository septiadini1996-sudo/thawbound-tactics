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
  const ink = sev === 3 ? 'rgba(12,40,70,0.95)' : sev === 2 ? 'rgba(30,78,118,0.78)' : 'rgba(56,116,160,0.34)';
  const arms = 2 + sev * 2;
  for (let i = 0; i < arms; i++) {
    const ang = i / arms * Math.PI * 2 + (tile.crackSeed % 10) / 6;
    const len = 17 + sev * 11 + ((tile.crackSeed + i * 37) % 14);
    const ex = c.x + Math.cos(ang) * len, ey = c.y + Math.sin(ang) * len * 0.5;
    seg(ctx, c.x, c.y, (c.x + ex) / 2 + 4, (c.y + ey) / 2 - 3, sev === 3 ? 3 : 1.9, ink);
    seg(ctx, (c.x + ex) / 2 + 4, (c.y + ey) / 2 - 3, ex, ey, sev === 3 ? 2.4 : 1.6, ink);
    if (sev >= 2) seg(ctx, (c.x + ex) / 2, (c.y + ey) / 2,
      (c.x + ex) / 2 + Math.cos(ang + 0.95) * 15, (c.y + ey) / 2 + Math.sin(ang + 0.95) * 7.5, 1.7, ink);
  }
  if (sev === 3) text(ctx, `${tile.ice}%`, c.x, c.y + 19, 12, '#c1442e', 'center', 900);
}
