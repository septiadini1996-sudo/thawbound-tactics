import { G, selectedUnit, targetUnit } from '../engine/game-state-holds-the-whole-lake.js';
import { panel, pill } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { PANEL_X, PANEL_W } from './unit-card-in-the-right-panel.js';
import { currentAbility } from '../engine/player-clicks-select-move-and-attack.js';
import { forecast } from '../engine/forecast-the-plan-before-you-commit.js';
export function drawForecastPanel(ctx) {
  const y = 112, X = PANEL_X;
  panel(ctx, X, y, PANEL_W, 214);
  const u = selectedUnit(), target = targetUnit();
  if (G.lastMiss) {
    text(ctx, G.lastMiss.title, X + 16, y + 26, 18, '#ffb3a7', 'left', 900);
    text(ctx, G.lastMiss.flavour, X + 16, y + 52, 13, '#ffffff', 'left', 600);
    G.lastMiss.lines.slice(0, 5).forEach(([label, value], i) => {
      text(ctx, label, X + 16, y + 84 + i * 26, 13, '#cfe8f2', 'left', 700);
      text(ctx, value, X + PANEL_W - 16, y + 84 + i * 26, 13, '#ffd166', 'right', 900);
    });
    return;
  }
  if (!u || !target) {
    text(ctx, 'FORECAST', X + 16, y + 26, 16, '#ffd166', 'left', 900);
    text(ctx, 'Pick crew, then a foe.', X + 16, y + 56, 13, '#ffffff', 'left', 600);
    return;
  }
  const ability = currentAbility(u), fc = forecast(u, ability, target);
  text(ctx, `FORECAST · ${ability.name}`, X + 16, y + 23, 14, '#ffd166', 'left', 900);
  const dmg = ability.dmg[0] === ability.dmg[1] ? `${ability.dmg[0]}` : `${ability.dmg[0]}-${ability.dmg[1]}`;
  text(ctx, dmg, X + 12, y + 64, 29, '#ffffff', 'left', 900);
  text(ctx, `${fc.hit}%`, X + 60, y + 64, 23, '#5fd68a', 'left', 900);
  // Payoff, not a zero: the ice breaking under them is the kill here, so
  // the big third number shouts FALLS instead of advertising 0% KILL.
  const payoff = fc.falls
    ? { big: 'FALLS', size: 24, color: '#ffd166', label: 'THROUGH ICE' } // payoff shouts
    : fc.kill > 0
      ? { big: `${fc.kill}%`, size: 32, color: '#ffffff', label: 'KILL' }
      : { big: `${fc.iceBefore}→${fc.iceAfter}%`, size: 24, color: '#b8f1ff', label: 'ICE AFTER' };
  text(ctx, payoff.big, X + PANEL_W - 14, y + 64, payoff.size, payoff.color, 'right', 900);
  text(ctx, 'DMG', X + 14, y + 90, 11, '#9fcbe2', 'left', 800);
  text(ctx, 'HIT', X + 60, y + 90, 11, '#9fcbe2', 'left', 800);
  text(ctx, payoff.label, X + PANEL_W - 14, y + 90, 11, '#9fcbe2', 'right', 800);
  fc.reasons.slice(0, 2).forEach(([label, value], i) => {
    text(ctx, label, X + 16, y + 110 + i * 19, 13, '#ffffff', 'left', 700);
    text(ctx, value, X + PANEL_W - 16, y + 110 + i * 19, 13,
      value.startsWith('+') ? '#5fd68a' : '#ffb3a7', 'right', 900);
  });
  // Calm forecast: one hairline, then combo and chain as plain lines.
  // Two coloured pills stacked here made the cover read busy at a glance;
  // the champion panel lets big numbers carry and keeps the rest quiet.
  ctx.strokeStyle = 'rgba(255,209,102,0.35)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(X + 16, y + 140); ctx.lineTo(X + PANEL_W - 16, y + 140); ctx.stroke();
  text(ctx, fc.combo ? `COMBO +${fc.combo.bonus} WEIGHT` : `PLAN ${ability.desc}`,
    X + 16, y + 160, 12.5, fc.combo ? '#5fd68a' : '#cfe8f2', 'left', 900);
  const parts = fc.chain.split(' → ');
  text(ctx, parts.slice(0, 2).join(' → ') + ' →', X + 16, y + 182, 12, '#ffe9b8', 'left', 800);
  text(ctx, parts.slice(2).join(' → ').replace('OBJECTIVE DONE', 'DONE'),
    X + 16, y + 202, 13, '#ffd166', 'left', 900);
  if (!fc.inRange) text(ctx, 'OUT OF RANGE', X + PANEL_W / 2, y + 90, 12, '#ffb3a7', 'center', 900);
}
