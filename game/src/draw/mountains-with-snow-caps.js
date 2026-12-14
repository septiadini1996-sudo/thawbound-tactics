function ridge(ctx, baseY, peaks, color, snow) {
  ctx.beginPath();
  ctx.moveTo(-20, baseY);
  for (const [x, y] of peaks) ctx.lineTo(x, y);
  ctx.lineTo(1060, baseY);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.fillStyle = snow;
  for (const [x, y] of peaks) {
    if (y > baseY - 70) continue;
    ctx.beginPath();
    ctx.moveTo(x - 17, y + 24);
    ctx.lineTo(x, y);
    ctx.lineTo(x + 17, y + 24);
    ctx.lineTo(x + 6, y + 17);
    ctx.lineTo(x, y + 25);
    ctx.lineTo(x - 7, y + 16);
    ctx.closePath();
    ctx.fill();
  }
}
export function drawMountains(ctx, horizon = 300) {
  ridge(ctx, horizon, [[70, 150], [170, 238], [290, 128], [410, 242], [540, 150], [660, 246], [800, 138], [930, 240]], '#4a3a72', 'rgba(240,244,255,0.9)');
  ridge(ctx, horizon + 26, [[-10, 250], [120, 178], [250, 262], [390, 190], [520, 268], [680, 196], [820, 266], [970, 188]], '#332a5c', 'rgba(226,234,250,0.85)');
}
