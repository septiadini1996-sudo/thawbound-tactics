// Forecast big numbers, quiet air: the champion panel wins the
// ten-second duel because three numbers shout and everything
// else whispers. Our forecast numbers were good but the reason
// rows, combo line and chain sat tight under them, so the eye
// read a block of text instead of a decision. This pass redraws
// the forecast panel with the payoff larger, the reason rows
// spaced, one hairline, and the chain given two calm lines with
// air between them. The missed-shot panel gets the same air:
// title, flavour, then spaced arithmetic rows. Numbers come
// from the same forecast engine, so nothing printed can drift
// from the plan the player commits. Presentation only.
import { G, selectedUnit, targetUnit }
  from '../engine/game-state-holds-the-whole-lake.js';
import { forecast } from '../engine/forecast-the-plan-before-you-commit.js';
import { currentAbility }
  from '../engine/player-clicks-select-move-and-attack.js';
import { panel } from '../ui/panels-pills-and-bars.js';
import { text } from '../ui/text-styles-for-every-panel.js';
import { PANEL_X, PANEL_W } from '../ui/unit-card-in-the-right-panel.js';

export const FORECAST_AIR_FIXES = [
  'payoff number larger than every other panel text',
  'reason rows spaced so modifiers read one by one',
  'one hairline separates numbers from combo and chain',
  'chain two calm lines with air between them',
  'missed-shot arithmetic rows spaced the same way',
];

export const PAYOFF_TEXT_SIZE = 28;
export const REASON_ROW_AIR = 22;

const PANEL_Y = 112;
const PANEL_H = 214;

function missedPanel(ctx) {
  const X = PANEL_X;
  const y = PANEL_Y;
  panel(ctx, X, y, PANEL_W, PANEL_H);
  text(ctx, G.lastMiss.title, X + 16, y + 30, 19, '#ffb3a7', 'left', 900);
  text(ctx, G.lastMiss.flavour, X + 16, y + 58, 13.5, '#ffffff', 'left', 600);
  ctx.strokeStyle = 'rgba(255,179,167,0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(X + 16, y + 72);
  ctx.lineTo(X + PANEL_W - 16, y + 72);
  ctx.stroke();
  G.lastMiss.lines.slice(0, 5).forEach(([label, value], i) => {
    const yy = y + 98 + i * 26;
    text(ctx, label, X + 16, yy, 13.5, '#cfe8f2', 'left', 700);
    text(ctx, value, X + PANEL_W - 16, yy, 13.5, '#ffd166', 'right', 900);
  });
  return 1;
}

function forecastPanel(ctx) {
  const X = PANEL_X;
  const y = PANEL_Y;
  const unit = selectedUnit();
  const target = targetUnit();
  panel(ctx, X, y, PANEL_W, PANEL_H);
  if (!unit || !target) {
    text(ctx, 'FORECAST', X + 16, y + 30, 16, '#ffd166', 'left', 900);
    text(ctx, 'Pick crew, then a foe.', X + 16, y + 62, 13, '#ffffff', 'left', 600);
    return 1;
  }
  const ability = currentAbility(unit);
  const plan = forecast(unit, ability, target);
  text(ctx, `FORECAST · ${ability.name}`, X + 16, y + 25, 14,
    '#ffd166', 'left', 900);
  const damage = ability.dmg[0] === ability.dmg[1]
    ? `${ability.dmg[0]}` : `${ability.dmg[0]}-${ability.dmg[1]}`;
  text(ctx, damage, X + 12, y + 68, 31, '#ffffff', 'left', 900);
  text(ctx, `${plan.hit}%`, X + 62, y + 68, 24, '#5fd68a', 'left', 900);
  const payoff = plan.falls
    ? { big: 'FALLS', size: PAYOFF_TEXT_SIZE, color: '#ffd166', label: 'THROUGH ICE' }
    : plan.kill > 0
      ? { big: `${plan.kill}%`, size: 32, color: '#ffffff', label: 'KILL' }
      : { big: `${plan.iceBefore}→${plan.iceAfter}%`, size: 24, color: '#b8f1ff', label: 'ICE AFTER' };
  text(ctx, payoff.big, X + PANEL_W - 14, y + 68, payoff.size,
    payoff.color, 'right', 900);
  text(ctx, 'DMG', X + 14, y + 92, 11, '#9fcbe2', 'left', 800);
  text(ctx, 'HIT', X + 62, y + 92, 11, '#9fcbe2', 'left', 800);
  text(ctx, payoff.label, X + PANEL_W - 14, y + 92, 11,
    '#9fcbe2', 'right', 800);
  plan.reasons.slice(0, 2).forEach(([label, value], i) => {
    const yy = y + 116 + i * REASON_ROW_AIR;
    text(ctx, label, X + 16, yy, 13.5, '#ffffff', 'left', 700);
    text(ctx, value, X + PANEL_W - 16, yy, 13.5,
      value.startsWith('+') ? '#5fd68a' : '#ffb3a7', 'right', 900);
  });
  ctx.strokeStyle = 'rgba(255,209,102,0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(X + 16, y + 150);
  ctx.lineTo(X + PANEL_W - 16, y + 150);
  ctx.stroke();
  text(ctx, plan.combo ? `COMBO +${plan.combo.bonus} WEIGHT` : `PLAN ${ability.desc}`,
    X + 16, y + 170, 12.5, plan.combo ? '#5fd68a' : '#cfe8f2', 'left', 900);
  const parts = plan.chain.split(' → ');
  text(ctx, `${parts.slice(0, 2).join(' → ')} →`, X + 16, y + 186, 12,
    '#ffe9b8', 'left', 800);
  text(ctx, parts.slice(2).join(' → ').replace('OBJECTIVE DONE', 'DONE'),
    X + 16, y + 203, 13, '#ffd166', 'left', 900);
  if (!plan.inRange) {
    text(ctx, 'OUT OF RANGE', X + PANEL_W / 2, y + 92, 12,
      '#ffb3a7', 'center', 900);
  }
  return 1;
}

export function drawForecastAirFinish(ctx, scene) {
  if (scene !== 'battle') return 0;
  return G.lastMiss ? missedPanel(ctx) : forecastPanel(ctx);
}
