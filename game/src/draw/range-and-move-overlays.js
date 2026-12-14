import { tileCorners, tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
function diamond(ctx, x, y, grow = 0) {
  const corners = tileCorners(x, y, grow);
  ctx.beginPath();
  corners.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.closePath();
}
export function drawMoveOverlay(ctx, tiles, time) {
  for (const t of tiles) {
    diamond(ctx, t.x, t.y, -4);
    ctx.fillStyle = `rgba(80,220,160,${0.12 + 0.04 * Math.sin(time * 4 + t.x + t.y)})`;
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,200,140,0.55)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
}
export function drawRangeOverlay(ctx, tiles) {
  for (const t of tiles) {
    diamond(ctx, t.x, t.y, -6);
    ctx.strokeStyle = 'rgba(255,120,90,0.85)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}
export function drawHoverTile(ctx, tile) {
  if (!tile) return;
  diamond(ctx, tile.x, tile.y, -2);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
}
export function drawSelectionRing(ctx, unit, time, color = '#ffd166') {
  const c = tileCenter(unit.x, unit.y);
  const r = 34 + Math.sin(time * 5) * 3;
  ctx.beginPath();
  ctx.ellipse(c.x, c.y + 6, r, r / 2, 0, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(c.x, c.y + 6, r - 7, (r - 7) / 2, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,209,102,0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();
}
