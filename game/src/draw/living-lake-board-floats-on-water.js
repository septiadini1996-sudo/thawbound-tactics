// The lake is alive: moving water carries the whole ice board.
// Weight and broken ice change how the floe rides; units ride with it.
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export function floatState(G, time) {
  let east = 0, west = 0, load = 0, weak = 0;
  for (const u of G.units || []) {
    if (!u.alive) continue;
    const lean = (u.weight || 1) * (u.x - u.y);
    if (lean > 0) east += lean; else west -= lean;
    load += u.weight || 1;
  }
  for (const t of (G.tiles || []).flat()) if (t.ice < 58) weak += (58 - t.ice) / 58;
  const side = clamp((east - west) / 26, -1, 1);
  const sink = clamp(load / 22, 0, 1) * 2.2 + clamp(weak / 9, 0, 1) * 1.6;
  return {
    x: Math.sin(time * 0.55) * 1.6 + side * 1.2,
    y: Math.sin(time * 0.9) * 2.6 + Math.sin(time * 1.7 + 1.3) * 0.9 + sink,
    rot: side * 0.006 + Math.sin(time * 0.72 + 0.6) * 0.0035,
    side, sink, weak,
  };
}
export function withFloatingBoard(ctx, G, time, paint, rotScale = 1) {
  const f = floatState(G, time);
  ctx.save();
  ctx.translate(352 + 28 + f.x, 291 + 28 + f.y);
  ctx.rotate(f.rot * rotScale);
  ctx.translate(-352 - 28, -291 - 28);
  paint(f);
  ctx.restore();
  return f;
}
function ripple(ctx, x, y, rx, ry, alpha, width = 1.6) {
  ctx.strokeStyle = `rgba(190,232,246,${alpha})`;
  ctx.lineWidth = width;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0.12, Math.PI - 0.12); ctx.stroke();
}
export function drawLivingLake(ctx, w, h, G, time) {
  const f = floatState(G, time);
  ctx.lineCap = 'round';
  // Perspective wave bands drift toward the viewer; spacing grows near us.
  for (let i = 0; i < 10; i++) {
    const p = ((i / 10) + (time * 0.018)) % 1;
    const y = 164 + 21 + p * p * 445;
    const drift = Math.sin(time * 0.8 + i * 2.17) * (8 + p * 24);
    const len = 26 + p * 92;
    const x = ((i * 173 + drift + time * (5 + p * 13)) % (w + 180)) - 90;
    ripple(ctx, x, y, len, 2 + p * 6, 0.1 + p * 0.24, 1 + p * 1.5);
    if (i % 3 === 0) ripple(ctx, w - x, y + 7, len * 0.62, 2 + p * 4, 0.12 + p * 0.18);
  }
  // Sunset road: broken gold dashes shimmer and wander on the moving surface.
  for (let i = 0; i < 16; i++) {
    const p = i / 16, y = 164 + 24 + p * p * 432;
    const spread = 18 + p * 150;
    const x = w * 0.34 + Math.sin(time * 1.45 + i * 1.83) * spread * 0.42;
    const len = 10 + p * 54 + Math.sin(time * 2.2 + i) * 7;
    ctx.strokeStyle = `rgba(255,${176 + (i % 4) * 14},92,${0.5 - p * 0.28})`;
    ctx.lineWidth = 1.4 + p * 2.2;
    ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x + len, y + Math.sin(time + i) * 1.6); ctx.stroke();
  }
  // Small floes drift and bob past the board, nearer ones larger and faster.
  for (let i = 0; i < 7; i++) {
    const p = (i % 6) / 5, speed = 4 + p * 13;
    const x = ((i * 211 + time * speed) % (w + 160)) - 80;
    const y = 164 + 41 + ((i * 67) % 400) + Math.sin(time * 1.15 + i * 1.7) * (1.5 + p * 2.5);
    const s = 0.55 + p * 1.25;
    ctx.fillStyle = 'rgba(214,240,248,0.88)';
    ctx.beginPath();
    ctx.moveTo(x - 22 * s, y); ctx.lineTo(x - 9 * s, y - 7 * s); ctx.lineTo(x + 15 * s, y - 6 * s);
    ctx.lineTo(x + 25 * s, y + s); ctx.lineTo(x + 8 * s, y + 7 * s); ctx.lineTo(x - 14 * s, y + 6 * s);
    ctx.closePath(); ctx.fill();
    ripple(ctx, x, y + 7 * s, 30 * s, 5 * s, 0.2);
  }
  // Water laps the floe edge: foam breathes with the same motion as the board.
  const cx = 352 + 28 + f.x, cy = 291 + 28 + f.y;
  for (let k = 0; k < 2; k++) {
    const pulse = (time * 0.32 + k / 2) % 1;
    ctx.strokeStyle = `rgba(225,248,252,${0.34 * (1 - pulse)})`;
    ctx.lineWidth = 2.2 - pulse;
    ctx.beginPath();
    ctx.moveTo(cx - 344 - 26 - pulse * 26, cy - 13 + pulse * 10);
    ctx.lineTo(cx + 28, cy + 143 + 26 + pulse * 18);
    ctx.lineTo(cx + 344 + 26 + pulse * 24, cy + 13 + pulse * 10);
    ctx.stroke();
  }
  for (let i = 0; i < 8; i++) {
    const a = i / 8, side = i % 2 ? 1 : -1;
    const x = cx + side * (44 + a * 312) + Math.sin(time * 1.3 + i * 2.4) * 5;
    const y = cy + 134 + 26 - a * 140 + Math.cos(time * 1.1 + i) * 3;
    ripple(ctx, x, y, 13 + (i % 4) * 5, 3.2, 0.2 + 0.12 * Math.sin(time * 1.8 + i * 1.9));
  }
  return f;
}
