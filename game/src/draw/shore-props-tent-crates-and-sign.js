import { text } from '../ui/text-styles-for-every-panel.js';
export function drawTent(ctx, x, y, s = 1) {
  ctx.beginPath();
  ctx.moveTo(x - 46 * s, y);
  ctx.lineTo(x, y - 58 * s);
  ctx.lineTo(x + 46 * s, y);
  ctx.closePath();
  ctx.fillStyle = '#e8dcc0';
  ctx.fill();
  ctx.strokeStyle = '#8a6d45';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 14 * s, y);
  ctx.lineTo(x, y - 40 * s);
  ctx.lineTo(x + 14 * s, y);
  ctx.closePath();
  ctx.fillStyle = '#5d4a30';
  ctx.fill();
  ctx.fillStyle = '#c1442e';
  ctx.beginPath();
  ctx.moveTo(x, y - 58 * s);
  ctx.lineTo(x + 18 * s, y - 52 * s);
  ctx.lineTo(x, y - 46 * s);
  ctx.closePath();
  ctx.fill();
}
export function drawCrate(ctx, x, y, s = 1) {
  ctx.fillStyle = '#b07a45';
  ctx.fillRect(x - 15 * s, y - 26 * s, 30 * s, 26 * s);
  ctx.strokeStyle = '#6e4a26';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 15 * s, y - 26 * s, 30 * s, 26 * s);
  ctx.beginPath();
  ctx.moveTo(x - 15 * s, y - 26 * s); ctx.lineTo(x + 15 * s, y);
  ctx.moveTo(x + 15 * s, y - 26 * s); ctx.lineTo(x - 15 * s, y);
  ctx.stroke();
}
export function drawBarrel(ctx, x, y, s = 1) {
  ctx.beginPath();
  ctx.ellipse(x, y - 16 * s, 14 * s, 17 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#8f5a2a';
  ctx.fill();
  ctx.strokeStyle = '#5d3a18';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = '#3a3a42';
  for (const dy of [-26, -16, -6]) {
    ctx.beginPath();
    ctx.ellipse(x, y + dy * s, 14 * s, 4 * s, 0, 0, Math.PI);
    ctx.stroke();
  }
}
export function drawThinIceSign(ctx, x, y) {
  ctx.fillStyle = '#6e4a26';
  ctx.fillRect(x - 3, y - 34, 6, 36);
  ctx.fillStyle = '#a8763e';
  ctx.fillRect(x - 34, y - 58, 68, 26);
  ctx.strokeStyle = '#5d3a18';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 34, y - 58, 68, 26);
  text(ctx, 'THIN ICE', x, y - 45, 12, '#2e1f0e', 'center', 900);
}
export function drawSled(ctx, x, y) {
  ctx.strokeStyle = '#7a4a26';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 34, y); ctx.lineTo(x + 30, y);
  ctx.quadraticCurveTo(x + 44, y - 2, x + 42, y - 14);
  ctx.stroke();
  ctx.fillStyle = '#a8763e';
  ctx.fillRect(x - 30, y - 16, 58, 8);
  ctx.fillStyle = '#c1442e';
  ctx.fillRect(x - 22, y - 30, 34, 14);
}
