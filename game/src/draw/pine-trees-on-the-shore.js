// Snow pines at building scale, framing the floe on both shores.
import { poly } from './unit-body-coat-belt-and-boots.js';
export function drawPine(ctx, x, y, s, tone = '#173f30') {
  ctx.fillStyle = 'rgba(10,40,60,0.35)';
  ctx.beginPath(); ctx.ellipse(x + 8 * s, y + 3 * s, 30 * s, 7 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3220'; ctx.fillRect(x - 3.4 * s, y - 14 * s, 6.8 * s, 16 * s);
  for (const [w, dy] of [[38, 0], [30, -30], [21, -58], [12, -82]]) {
    poly(ctx, [[x - w * s, y + dy * s], [x, y + (dy - 38) * s], [x + w * s, y + dy * s]], tone);
    poly(ctx, [[x, y + (dy - 38) * s], [x + w * s, y + dy * s], [x, y + dy * s]], '#0f2f24');
    poly(ctx, [[x - w * 0.5 * s, y + (dy - 19) * s], [x, y + (dy - 38) * s], [x + w * 0.5 * s, y + (dy - 19) * s]],
      'rgba(242,248,255,0.8)');
  }
}
export function drawPineShore(ctx) {
  drawPine(ctx, 30, 392, 1.55); drawPine(ctx, 84, 330, 1.15); drawPine(ctx, 12, 300, 0.95);
  drawPine(ctx, 742, 330, 1.3); drawPine(ctx, 716, 272, 0.9); drawPine(ctx, 700, 452, 1.5);
}
