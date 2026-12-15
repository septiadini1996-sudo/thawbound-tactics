// Figure cel finish: one clean sunset rim and snow dust at the boots,
// so every figure reads as a flat cartoon shape with a firm dark contour
// instead of small busy detail. Additive over the v29 figure stack; the
// board, the flat ice sheet and every number stay exactly as they were.
export function drawCelFinish(ctx, x, y, s, unit, sil) {
  if (sil || !unit.alive) return;
  const bulk = unit.bulk || 1;
  // Warm rim light down the sunset side of the coat: one broad soft
  // stroke, never a scribble of thin lines.
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = '#ffb36b';
  ctx.lineWidth = Math.max(2, 4.6 * s);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 30 * s * bulk, y - 96 * s);
  ctx.quadraticCurveTo(x - 38 * s * bulk, y - 58 * s, x - 30 * s * bulk, y - 22 * s);
  ctx.stroke();
  // Cool bounce on the shadow side keeps the two-tone cel read.
  ctx.globalAlpha = 0.28;
  ctx.strokeStyle = '#9fd8f2';
  ctx.lineWidth = Math.max(1.6, 3.4 * s);
  ctx.beginPath();
  ctx.moveTo(x + 30 * s * bulk, y - 92 * s);
  ctx.quadraticCurveTo(x + 37 * s * bulk, y - 56 * s, x + 29 * s * bulk, y - 24 * s);
  ctx.stroke();
  ctx.restore();
  // Snow dust kicked up around the boots grounds the figure on the sheet.
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (const [dx, dy, r] of [[-26, -2, 5], [-12, 1, 4], [14, 1, 4.4], [27, -2, 5.2]]) {
    ctx.beginPath();
    ctx.ellipse(x + dx * s * bulk, y + dy * s, r * s, r * 0.42 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
// Deep-water veil behind the codex list panel: the low sun of the world
// backdrop must never peek past the panel corner into the catalogue.
export function veilCodexSun(ctx, w, h) {
  const g = ctx.createLinearGradient(0, 300, 0, h);
  g.addColorStop(0, 'rgba(10,44,66,0.92)');
  g.addColorStop(1, 'rgba(6,30,48,0.97)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 306, w, h - 306);
}
