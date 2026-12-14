export function drawWater(ctx, w, h, water, time) {
  const horizon = 300;
  const grad = ctx.createLinearGradient(0, horizon, 0, h);
  grad.addColorStop(0, water);
  grad.addColorStop(1, '#0a3448');
  ctx.fillStyle = grad;
  ctx.fillRect(0, horizon, w, h - horizon);
  // Golden reflection path under the sun.
  for (let i = 0; i < 34; i++) {
    const yy = horizon + 12 + i * 9;
    const spread = 26 + i * 3.4;
    const xx = w * 0.36 + Math.sin(time * 1.6 + i * 1.9) * spread * 0.4;
    const len = 16 + ((i * 37) % 44);
    ctx.strokeStyle = `rgba(255,${176 + (i % 4) * 12},92,${0.5 - i * 0.011})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(xx - len / 2, yy);
    ctx.lineTo(xx + len / 2, yy);
    ctx.stroke();
  }
  // Small drifting floes and ripple strokes.
  ctx.fillStyle = 'rgba(220,240,248,0.85)';
  for (let i = 0; i < 22; i++) {
    const fx = (i * 211 + 60 + Math.sin(time * 0.4 + i) * 6) % w;
    const fy = horizon + 26 + ((i * 83) % 300);
    ctx.beginPath();
    ctx.ellipse(fx, fy, 10 + (i % 4) * 5, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(160,215,235,0.35)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 26; i++) {
    const rx = (i * 167 + 30) % w;
    const ry = horizon + 18 + ((i * 61) % 320);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + 22 + (i % 3) * 12, ry);
    ctx.stroke();
  }
}
