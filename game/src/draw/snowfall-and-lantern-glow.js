export function drawSnow(ctx, w, h, time) {
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 90; i++) {
    const speed = 14 + (i % 5) * 7;
    const sx = ((i * 149 + Math.sin(time + i) * 18) % (w + 40)) - 20;
    const sy = (i * 83 + time * speed) % h;
    ctx.globalAlpha = 0.35 + (i % 4) * 0.16;
    ctx.beginPath();
    ctx.arc(sx, sy, 1.4 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
export function lanternGlow(ctx, x, y, time, r = 46) {
  const flicker = 0.9 + Math.sin(time * 9 + x) * 0.08;
  const grad = ctx.createRadialGradient(x, y, 2, x, y, r * flicker);
  grad.addColorStop(0, 'rgba(255,196,86,0.75)');
  grad.addColorStop(1, 'rgba(255,170,60,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r * flicker, 0, Math.PI * 2);
  ctx.fill();
}
