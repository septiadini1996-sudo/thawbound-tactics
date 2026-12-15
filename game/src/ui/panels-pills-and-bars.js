import { finishPanel } from '../draw/material-finish-ice-wood-and-fur.js';
export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export function panel(ctx, x, y, w, h, fill, stroke = 'rgba(127,196,216,0.85)') {
  roundRect(ctx, x, y, w, h, 13);
  if (fill) ctx.fillStyle = fill;
  else {
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, 'rgba(13,44,92,0.97)'); g.addColorStop(1, 'rgba(4,20,48,0.97)');
    ctx.fillStyle = g;
  }
  ctx.fill();
  ctx.strokeStyle = stroke; ctx.lineWidth = 1.7; ctx.stroke();
  roundRect(ctx, x + 2.6, y + 2.6, w - 5.2, h - 5.2, 10.5);
  ctx.strokeStyle = 'rgba(255,209,102,0.34)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(x + 14, y + 2.4); ctx.lineTo(x + w - 14, y + 2.4); ctx.stroke();
  finishPanel(ctx, x, y, w, h);
}
export function pill(ctx, x, y, w, h, fill, stroke) {
  roundRect(ctx, x, y, w, h, Math.min(12, h / 2));
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
}
export function bar(ctx, x, y, w, h, frac, color, back = 'rgba(255,255,255,0.16)') {
  // Radius follows the short side: a tall thin scrollbar must stay a
  // scrollbar, never swell into a yellow sun past the panel corner.
  const r = Math.min(w, h) / 2;
  roundRect(ctx, x, y, w, h, r); ctx.fillStyle = back; ctx.fill();
  if (frac > 0 && h > w) {
    roundRect(ctx, x, y, w, Math.max(w, h * Math.min(1, frac)), r);
    ctx.fillStyle = color; ctx.fill();
  } else if (frac > 0) {
    roundRect(ctx, x, y, Math.max(h, w * Math.min(1, frac)), h, r);
    ctx.fillStyle = color; ctx.fill();
  }
}
