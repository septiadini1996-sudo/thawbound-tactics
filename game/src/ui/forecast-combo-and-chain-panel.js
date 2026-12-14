import { G, selectedUnit, targetUnit } from '../engine/game-state-holds-the-whole-lake.js';
import { panel, pill } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { PANEL_X, PANEL_W } from './unit-card-in-the-right-panel.js';
import { currentAbility } from '../engine/player-clicks-select-move-and-attack.js';
import { forecast } from '../engine/forecast-the-plan-before-you-commit.js';
export function drawForecastPanel(ctx) {
  const y = 106;
  panel(ctx, PANEL_X, y, PANEL_W, 204);
  const u = selectedUnit();
  const target = targetUnit();
  if (G.lastMiss) {
    text(ctx, G.lastMiss.title, PANEL_X + 16, y + 24, 18, '#ffb3a7', 'left', 900);
    text(ctx, G.lastMiss.flavour, PANEL_X + 16, y + 48, 13, '#ffffff', 'left', 600);
    G.lastMiss.lines.slice(0, 5).forEach(([label, value], i) => {
      text(ctx, label, PANEL_X + 16, y + 76 + i * 24, 13, '#cfe8f2', 'left', 700);
      text(ctx, value, PANEL_X + PANEL_W - 16, y + 76 + i * 24, 13, '#ffd166', 'right', 900);
    });
    return;
  }
  if (!u || !target) {
    text(ctx, 'FORECAST', PANEL_X + 16, y + 24, 16, '#ffd166', 'left', 900);
    text(ctx, 'Pick crew, then a foe.', PANEL_X + 16, y + 52, 13, '#ffffff', 'left', 600);
    return;
  }
  const ability = currentAbility(u);
  const fc = forecast(u, ability, target);
  text(ctx, `FORECAST · ${ability.name}`, PANEL_X + 16, y + 22, 15, '#ffd166', 'left', 900);
  const dmgText = ability.dmg[0] === ability.dmg[1] ? `${ability.dmg[0]}` : `${ability.dmg[0]}-${ability.dmg[1]}`;
  text(ctx, dmgText, PANEL_X + 16, y + 58, 34, '#ffffff', 'left', 900);
  text(ctx, `${fc.hit}%`, PANEL_X + 118, y + 58, 34, '#5fd68a', 'left', 900);
  text(ctx, `${fc.kill}%`, PANEL_X + PANEL_W - 16, y + 58, 34, '#ffffff', 'right', 900);
  text(ctx, 'DMG', PANEL_X + 16, y + 82, 11, '#9fcbe2', 'left', 800);
  text(ctx, 'HIT', PANEL_X + 118, y + 82, 11, '#9fcbe2', 'left', 800);
  text(ctx, 'KILL', PANEL_X + PANEL_W - 16, y + 82, 11, '#9fcbe2', 'right', 800);
  fc.reasons.slice(0, 2).forEach(([label, value], i) => {
    text(ctx, label, PANEL_X + 16, y + 102 + i * 19, 13, '#ffffff', 'left', 700);
    text(ctx, value, PANEL_X + PANEL_W - 16, y + 102 + i * 19, 13,
      value.startsWith('+') ? '#5fd68a' : '#ffb3a7', 'right', 900);
  });
  const comboY = y + 140;
  if (fc.combo) {
    pill(ctx, PANEL_X + 12, comboY, PANEL_W - 24, 26, 'rgba(20,90,50,0.95)', '#5fd68a');
    text(ctx, `COMBO: ${fc.combo.name} +${fc.combo.bonus}`, PANEL_X + PANEL_W / 2, comboY + 13, 12.5, '#d8ffd8', 'center', 900);
  } else {
    pill(ctx, PANEL_X + 12, comboY, PANEL_W - 24, 26, 'rgba(30,60,84,0.9)', '#5ea6c6');
    text(ctx, `PLAN: ${ability.desc}`, PANEL_X + PANEL_W / 2, comboY + 13, 11.5, '#cfe8f2', 'center', 800);
  }
  pill(ctx, PANEL_X + 12, comboY + 32, PANEL_W - 24, 30, 'rgba(96,64,10,0.95)', '#ffd166');
  text(ctx, `CHAIN: ${fc.chain}`, PANEL_X + PANEL_W / 2, comboY + 47, 10.5, '#ffe9b8', 'center', 900);
  if (!fc.inRange) text(ctx, 'OUT OF RANGE', PANEL_X + PANEL_W / 2, y + 196, 12, '#ffb3a7', 'center', 900);
}
