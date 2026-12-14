export function drawPine(ctx, x, y, s, tone = '#1d4a3a') {
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(x - 3 * s, y - 12 * s, 6 * s, 14 * s);
  const layers = [[34, 0], [27, -26], [19, -50]];
  for (const [w, dy] of layers) {
    ctx.beginPath();
    ctx.moveTo(x - w * s, y + dy * s);
    ctx.lineTo(x, y + (dy - 34) * s);
    ctx.lineTo(x + w * s, y + dy * s);
    ctx.closePath();
    ctx.fillStyle = tone;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - w * 0.45 * s, y + (dy - 17) * s);
    ctx.lineTo(x, y + (dy - 34) * s);
    ctx.lineTo(x + w * 0.45 * s, y + (dy - 17) * s);
    ctx.closePath();
    ctx.fillStyle = 'rgba(240,248,255,0.75)';
    ctx.fill();
  }
}
export function drawPineShore(ctx, horizon = 318) {
  const spots = [[26, 1.1], [64, 0.8], [104, 1.25], [700, 0.9], [742, 1.2], [690, 0.7]];
  for (const [x, s] of spots) drawPine(ctx, x, horizon + 66, s);
  drawPine(ctx, 716, horizon + 150, 1.35);
  drawPine(ctx, 30, horizon + 158, 1.2);
}
