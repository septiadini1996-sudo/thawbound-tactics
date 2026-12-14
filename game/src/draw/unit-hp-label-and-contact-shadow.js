// Contact shadow grounds every unit; HP pill floats clear of the hat.
import { roundRect, bar } from '../ui/panels-pills-and-bars.js';
import { text } from '../ui/text-styles-for-every-panel.js';
export function drawContactShadow(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x + 6 * s, y + 5 * s, 36 * s, 11 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(14,52,84,0.42)'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 3 * s, y + 4 * s, 24 * s, 7.4 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(10,40,68,0.4)'; ctx.fill();
}
export function drawHpLabel(ctx, unit, x, topY) {
  const label = `HP ${unit.hp}/${unit.maxHp}`;
  ctx.font = '800 11px "Trebuchet MS", Verdana, sans-serif';
  const w = ctx.measureText(label).width + 16;
  roundRect(ctx, x - w / 2, topY - 12, w, 19, 6);
  ctx.fillStyle = unit.side === 'crew' ? 'rgba(8,44,34,0.94)' : 'rgba(56,20,20,0.94)'; ctx.fill();
  ctx.strokeStyle = unit.side === 'crew' ? '#5fd68a' : '#ff9d8a'; ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, label, x, topY - 2.5, 11, '#ffffff', 'center', 800);
  bar(ctx, x - w / 2 + 4, topY + 9, w - 8, 4, unit.hp / unit.maxHp,
    unit.hp / unit.maxHp > 0.4 ? '#5fd68a' : '#ff7a5c', 'rgba(0,0,0,0.4)');
}
