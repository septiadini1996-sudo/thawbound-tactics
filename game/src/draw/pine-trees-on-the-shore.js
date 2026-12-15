// Snow pines at building scale: layered boughs, warm rim, snow shelves.
import { poly, seg } from './unit-body-coat-belt-and-boots.js';
export function drawPine(ctx, x, y, s, tone = '#1c4a36') {
  ctx.fillStyle = 'rgba(8,34,52,0.4)';
  ctx.beginPath(); ctx.ellipse(x + 9 * s, y + 3 * s, 32 * s, 7 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3220'; ctx.fillRect(x - 3.6 * s, y - 15 * s, 7.2 * s, 17 * s);
  seg(ctx, x - 2 * s, y - 14 * s, x - 2 * s, y, 2 * s, '#6e4a26');
  for (const [w, dy] of [[40, 0], [32, -29], [23, -56], [14, -80], [7, -100]]) {
    poly(ctx, [[x - w * s, y + dy * s], [x - w * 0.45 * s, y + (dy - 16) * s], [x, y + (dy - 36) * s],
      [x + w * 0.45 * s, y + (dy - 16) * s], [x + w * s, y + dy * s],
      [x + w * 0.5 * s, y + (dy + 5) * s], [x, y + (dy + 2) * s], [x - w * 0.5 * s, y + (dy + 5) * s]], tone);
    poly(ctx, [[x, y + (dy - 36) * s], [x + w * 0.45 * s, y + (dy - 16) * s], [x + w * s, y + dy * s],
      [x + w * 0.5 * s, y + (dy + 5) * s], [x, y + (dy + 2) * s]], '#123528');
    seg(ctx, x - w * 0.72 * s, y + (dy - 8) * s, x - w * 0.2 * s, y + (dy - 22) * s, 2.4 * s, 'rgba(255,190,120,0.55)');
    poly(ctx, [[x - w * 0.52 * s, y + (dy - 17) * s], [x, y + (dy - 36) * s], [x + w * 0.4 * s, y + (dy - 19) * s],
      [x, y + (dy - 24) * s]], 'rgba(244,250,255,0.85)');
  }
}
export function drawPineShore(ctx) {
  drawPine(ctx, 26, 400, 1.5); drawPine(ctx, 86, 332, 1.12); drawPine(ctx, 10, 302, 0.92);
  drawPine(ctx, 746, 336, 1.26); drawPine(ctx, 714, 274, 0.88); drawPine(ctx, 698, 458, 1.46);
}
