import { roundRect, bar } from '../ui/panels-pills-and-bars.js';
import { text } from '../ui/text-styles-for-every-panel.js';
export function drawContactShadow(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x + 6 * s, y + 5 * s, 36 * s, 11 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(14,52,84,0.42)'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 3 * s, y + 4 * s, 24 * s, 7.4 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(10,40,68,0.4)'; ctx.fill();
}
export function drawHpLabel(ctx, unit, x, topY) {
  bar(ctx, x - 21, topY + 2, 42, 5, unit.hp / unit.maxHp,
    unit.side === 'crew' ? '#5fd68a' : '#ff7a5c', 'rgba(6,24,38,0.85)');
}
