// Move tiles glow green, targets ring red, selection pulses gold.
import { tileCorners, tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
function diamond(ctx, x, y, grow = 0) {
  ctx.beginPath();
  tileCorners(x, y, grow).forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.closePath();
}
export function drawMoveOverlay(ctx, tiles, time) {
  for (const t of tiles) {
    diamond(ctx, t.x, t.y, -5);
    ctx.fillStyle = `rgba(190,230,250,${0.10 + 0.04 * Math.sin(time * 4 + t.x + t.y)})`; ctx.fill();
    ctx.strokeStyle = 'rgba(130,195,225,0.42)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
}
export function drawRangeOverlay(ctx, tiles) {
  for (const t of tiles) {
    diamond(ctx, t.x, t.y, -7);
    ctx.strokeStyle = 'rgba(255,110,80,0.9)'; ctx.lineWidth = 2.4;
    ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
  }
}
export function drawHoverTile(ctx, tile) {
  if (!tile) return;
  diamond(ctx, tile.x, tile.y, -2);
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 2.6; ctx.stroke();
}
export function drawSelectionRing(ctx, unit, time, color = '#ffd166') {
  const c = tileCenter(unit.x, unit.y), r = 40 + Math.sin(time * 5) * 3.4;
  for (const [rr, col, lw] of [[r, color, 3.6], [r - 8, 'rgba(255,209,102,0.5)', 2.2]]) {
    ctx.beginPath(); ctx.ellipse(c.x, c.y + 8, rr, rr / 2, 0, 0, Math.PI * 2);
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
  }
}
