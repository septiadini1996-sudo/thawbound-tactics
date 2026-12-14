import { makeRng } from '../engine/seeded-random-keeps-battles-fair.js';
export function drawMiniBoard(ctx, cx, cy, battle, won) {
  const rng = makeRng(battle.seed * 31 + 7);
  const tw = 8;
  const th = 4;
  ctx.beginPath();
  ctx.moveTo(cx - 6 * tw, cy);
  ctx.lineTo(cx, cy + 6 * th);
  ctx.lineTo(cx + 6 * tw, cy);
  ctx.lineTo(cx + 6 * tw, cy + 11);
  ctx.lineTo(cx, cy + 6 * th + 11);
  ctx.lineTo(cx - 6 * tw, cy + 11);
  ctx.closePath();
  ctx.fillStyle = '#5ea6c6';
  ctx.fill();
  for (let y = 0; y < 6; y++) {
    for (let x = 0; x < 7; x++) {
      const px = cx + (x - y) * tw;
      const py = cy - 5 * th + (x + y) * th;
      const roll = rng();
      const color = roll < 0.14 ? '#a8d0e6' : roll < 0.22 ? '#8fc0da' : roll < 0.3 ? '#e6f2f8' : '#c4e0ee';
      ctx.beginPath();
      ctx.moveTo(px, py - th);
      ctx.lineTo(px + tw, py);
      ctx.lineTo(px, py + th);
      ctx.lineTo(px - tw, py);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(90,150,180,0.55)';
      ctx.lineWidth = 0.7;
      ctx.stroke();
      if (roll < 0.1) {
        ctx.strokeStyle = 'rgba(30,80,120,0.8)';
        ctx.beginPath();
        ctx.moveTo(px - 8, py + 3);
        ctx.lineTo(px, py);
        ctx.lineTo(px + 9, py + 4);
        ctx.stroke();
      }
    }
  }
  ctx.strokeStyle = '#4a3826';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 5 * th);
  ctx.lineTo(cx, cy - 5 * th - 13);
  ctx.stroke();
  ctx.fillStyle = won ? '#5fd68a' : '#e4572e';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 5 * th - 13);
  ctx.lineTo(cx + 14, cy - 5 * th - 9);
  ctx.lineTo(cx, cy - 5 * th - 5);
  ctx.closePath();
  ctx.fill();
}
