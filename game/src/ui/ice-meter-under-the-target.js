import { selectedUnit, targetUnit, tileAt } from '../engine/game-state-holds-the-whole-lake.js';
import { panel, bar } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { currentAbility } from '../engine/player-clicks-select-move-and-attack.js';
import { forecast } from '../engine/forecast-the-plan-before-you-commit.js';
import { iceLabel } from '../engine/small-numbers-clamped-and-formatted.js';
export function drawIceMeter(ctx) {
  const u = selectedUnit();
  const target = targetUnit();
  if (!u || !target) return;
  const fc = forecast(u, currentAbility(u), target);
  const tile = tileAt(target.x, target.y);
  panel(ctx, 10, 384, 196, 80);
  text(ctx, `ICE UNDER ${target.short}`, 22, 402, 13, '#b8f1ff', 'left', 900);
  text(ctx, `${fc.iceBefore}% → ${fc.iceAfter}%`, 22, 428, 24, '#ffd166', 'left', 900);
  bar(ctx, 22, 442, 172, 8, fc.iceAfter / 100, fc.falls ? '#ff7a5c' : '#5ea6c6');
  text(ctx, fc.falls ? 'END OF TURN: FALLS' : `${iceLabel(tile.ice)} · HOLDS`, 22, 458, 11.5, '#ffffff', 'left', 800);
}
