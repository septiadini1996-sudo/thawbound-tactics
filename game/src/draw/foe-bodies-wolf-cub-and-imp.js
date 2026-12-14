import { shadeColor } from './unit-body-coat-belt-and-boots.js';
export function drawBeast(ctx, x, y, s, unit, silhouette) {
  const fur = silhouette ? '#241a3e' : unit.color;
  const dark = silhouette ? fur : shadeColor(unit.color, -44);
  const cub = unit.kind === 'cub';
  // Beast spans fit one tile of air, so neighbours never merge.
  const bodyW = (cub ? 26 : 34) * s;
  const bodyH = (cub ? 19 : 23) * s;
  const bodyY = y - (cub ? 25 : 31) * s;
  ctx.strokeStyle = dark; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - bodyW, bodyY);
  ctx.quadraticCurveTo(x - bodyW - 16 * s, bodyY - 8 * s, x - bodyW - 18 * s, bodyY + 8 * s);
  ctx.stroke();
  ctx.fillStyle = dark;
  for (const dx of [-bodyW + 8 * s, -bodyW + 20 * s, bodyW - 20 * s, bodyW - 8 * s]) {
    ctx.fillRect(x + dx - 3.4 * s, bodyY + bodyH - 6 * s, 7 * s, y - bodyY - bodyH + 4 * s);
  }
  ctx.beginPath(); ctx.ellipse(x, bodyY, bodyW, bodyH, 0, 0, Math.PI * 2);
  ctx.fillStyle = fur; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + bodyW * 0.35, bodyY + 3 * s, bodyW * 0.62, bodyH * 0.8, 0, 0, Math.PI * 2);
  ctx.fillStyle = dark; ctx.globalAlpha = 0.55; ctx.fill(); ctx.globalAlpha = 1;
  const hx = x + bodyW + 6 * s;
  const hy = bodyY - 12 * s;
  ctx.beginPath(); ctx.arc(hx, hy, (cub ? 14 : 16) * s, 0, Math.PI * 2);
  ctx.fillStyle = fur; ctx.fill();
  for (const dx of [-9, 7]) {
    ctx.beginPath();
    ctx.moveTo(hx + dx * s - 5 * s, hy - 11 * s);
    ctx.lineTo(hx + dx * s, hy - 24 * s);
    ctx.lineTo(hx + dx * s + 6 * s, hy - 10 * s);
    ctx.closePath(); ctx.fillStyle = dark; ctx.fill();
  }
  ctx.beginPath(); ctx.ellipse(hx + 15 * s, hy + 5 * s, 11 * s, 7.4 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = silhouette ? fur : shadeColor(unit.color, 26); ctx.fill();
  if (!silhouette) {
    ctx.fillStyle = '#26221e';
    ctx.beginPath(); ctx.arc(hx + 24 * s, hy + 3 * s, 3 * s, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(hx + 5 * s, hy - 3 * s, 2.4 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c1442e';
    ctx.fillRect(hx - 14 * s, hy + 9 * s, 22 * s, 5 * s);
  }
}
export function drawImp(ctx, x, y, s, unit, silhouette, time) {
  const body = silhouette ? '#241a3e' : unit.color;
  const cy = y - 44 * s + Math.sin(time * 4 + unit.bobSeed) * 4 * s;
  ctx.fillStyle = silhouette ? body : 'rgba(255,150,70,0.85)';
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x, cy - 8 * s);
    ctx.quadraticCurveTo(x + dir * 34 * s, cy - 30 * s, x + dir * 38 * s, cy - 4 * s);
    ctx.quadraticCurveTo(x + dir * 20 * s, cy + 2 * s, x, cy + 4 * s);
    ctx.fill();
  }
  ctx.beginPath(); ctx.ellipse(x, cy + 12 * s, 15 * s, 19 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = body; ctx.fill();
  ctx.beginPath(); ctx.arc(x, cy - 14 * s, 13 * s, 0, Math.PI * 2); ctx.fill();
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + dir * 8 * s, cy - 24 * s);
    ctx.lineTo(x + dir * 15 * s, cy - 38 * s);
    ctx.lineTo(x + dir * 15 * s, cy - 20 * s);
    ctx.closePath();
    ctx.fillStyle = silhouette ? body : '#7a2c14'; ctx.fill();
  }
  if (!silhouette) {
    ctx.fillStyle = '#ffe9b8';
    ctx.beginPath(); ctx.arc(x - 4.6 * s, cy - 15 * s, 2.2 * s, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 4.6 * s, cy - 15 * s, 2.2 * s, 0, Math.PI * 2); ctx.fill();
  }
}
