import { poly, seg } from './unit-body-coat-belt-and-boots.js';
export function drawPine(ctx, x, y, s, tone = '#21543f') {
  ctx.fillStyle = 'rgba(8,34,52,0.4)';
  ctx.beginPath(); ctx.ellipse(x + 9 * s, y + 3 * s, 32 * s, 7 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3220'; ctx.fillRect(x - 3.6 * s, y - 15 * s, 7.2 * s, 17 * s);
  seg(ctx, x - 2 * s, y - 14 * s, x - 2 * s, y, 2 * s, '#6e4a26');
  for (const [w, dy] of [[40, 0], [32, -29], [23, -56], [14, -80], [7, -100]]) {
    poly(ctx, [[x - w * s, y + dy * s], [x - w * 0.45 * s, y + (dy - 16) * s], [x, y + (dy - 36) * s],
      [x + w * 0.45 * s, y + (dy - 16) * s], [x + w * s, y + dy * s],
      [x + w * 0.5 * s, y + (dy + 5) * s], [x, y + (dy + 2) * s], [x - w * 0.5 * s, y + (dy + 5) * s]], tone);
    poly(ctx, [[x, y + (dy - 36) * s], [x + w * 0.45 * s, y + (dy - 16) * s], [x + w * s, y + dy * s],
      [x + w * 0.5 * s, y + (dy + 5) * s], [x, y + (dy + 2) * s]], '#173f30');
    seg(ctx, x - w * 0.72 * s, y + (dy - 8) * s, x - w * 0.2 * s, y + (dy - 22) * s, 2.4 * s, 'rgba(255,190,120,0.55)');
    poly(ctx, [[x - w * 0.52 * s, y + (dy - 17) * s], [x, y + (dy - 36) * s], [x + w * 0.4 * s, y + (dy - 19) * s],
      [x, y + (dy - 24) * s]], 'rgba(244,250,255,0.85)');
  }
}
export function drawPineShore(ctx) {
  // Pines stand on the far shore strip, small and distant like Cio's sketch;
  // none float in the open water in front of the board.
  const shoreY = 148 + 18;
  for (const [x0, x1] of [[-10, 196], [606, 806]]) {
    poly(ctx, [[x0, shoreY + 2], [x0 + 30, shoreY - 13], [x1 - 34, shoreY - 13],
      [x1, shoreY + 2], [x1 - 18, shoreY + 9], [x0 + 16, shoreY + 9]], '#e8f3fa');
    poly(ctx, [[x0 + 16, shoreY + 9], [x1 - 18, shoreY + 9], [x1 - 30, shoreY + 15],
      [x0 + 28, shoreY + 15]], 'rgba(140,190,225,0.75)');
  }
  drawPine(ctx, 24, shoreY, 0.4); drawPine(ctx, 96, shoreY - 1, 0.34);
  drawPine(ctx, 132, shoreY, 0.44); drawPine(ctx, 668, shoreY - 1, 0.36);
  drawPine(ctx, 748, shoreY, 0.42); drawPine(ctx, 706, shoreY - 1, 0.32);
}
