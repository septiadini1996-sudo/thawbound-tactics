import { selectedUnit, targetUnit } from '../engine/game-state-holds-the-whole-lake.js';
import { pill } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { currentAbility } from '../engine/player-clicks-select-move-and-attack.js';
import { forecast } from '../engine/forecast-the-plan-before-you-commit.js';
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
export function drawIceMeter(ctx) {
  const u = selectedUnit(), target = targetUnit();
  if (!u || !target) return;
  const ability = currentAbility(u), fc = forecast(u, ability, target);
  const c = tileCenter(target.x, target.y);
  const px = Math.min(560, Math.max(16, c.x + 44)), py = Math.max(84, c.y - 34);
  ctx.strokeStyle = '#ff7a5c'; ctx.lineWidth = 2.6; ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(px, py + 22); ctx.lineTo(c.x + 18, c.y + 4); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath(); ctx.ellipse(c.x, c.y + 8, 42, 21, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#ff7a5c'; ctx.lineWidth = 3; ctx.stroke();
  // Payoff pill readable across the board, small enough not to bury
  // the target figure and the tiles around it.
  pill(ctx, px, py, 158, 46, 'rgba(96,26,18,0.94)', '#ffb3a7');
  text(ctx, `${ability.dmg[0]}-${ability.dmg[1]} · ${fc.hit}%`, px + 79, py + 16, 20, '#ffffff', 'center', 900);
  text(ctx, fc.falls ? `then ${target.short} FALLS` : `ice ${fc.iceBefore}% → ${fc.iceAfter}%`,
    px + 79, py + 36, 14, '#ffd166', 'center', 900);
}
