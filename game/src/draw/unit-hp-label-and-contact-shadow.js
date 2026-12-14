import { roundRect, bar } from '../ui/panels-pills-and-bars.js';
import { text } from '../ui/text-styles-for-every-panel.js';
export function drawContactShadow(ctx, x, y, s) {
  ctx.beginPath();
  ctx.ellipse(x, y + 5 * s, 30 * s, 10 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(20,60,90,0.35)';
  ctx.fill();
}
export function drawHpLabel(ctx, unit, x, topY) {
  const label = `HP ${unit.hp}/${unit.maxHp}`;
  ctx.font = '800 11px "Trebuchet MS", Verdana, sans-serif';
  const w = ctx.measureText(label).width + 16;
  roundRect(ctx, x - w / 2, topY - 12, w, 19, 6);
  ctx.fillStyle = unit.side === 'crew' ? 'rgba(10,44,34,0.92)' : 'rgba(52,22,22,0.92)';
  ctx.fill();
  ctx.strokeStyle = unit.side === 'crew' ? '#5fd68a' : '#ff9d8a';
  ctx.lineWidth = 1.3;
  ctx.stroke();
  text(ctx, label, x, topY - 2.5, 11, '#ffffff', 'center', 800);
  bar(ctx, x - w / 2 + 4, topY + 9, w - 8, 4, unit.hp / unit.maxHp,
    unit.hp / unit.maxHp > 0.4 ? '#5fd68a' : '#ff7a5c', 'rgba(0,0,0,0.35)');
}
