// Quiet panel, airy figures: the last named density wounds are
// small but they are exactly what a ten-second duel punishes.
// On the codex the big first-row figures stand over the tab row,
// so two tab labels read clipped; the live-systems strip sits
// half under the combo panel edge. On the ledger the crew names
// touch each other with no chip to separate them. On the cover
// the foe-intent rows and battle log are the tightest text in
// the frame. This pass redraws those four spots calmer: tabs on
// top whole, strip whole inside the frame, crew names on dark
// chips, intent rows with real air and a larger log. Figures
// gain a soft dark foot ellipse so each body separates from the
// cracked ice and props behind it. Presentation only.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { allIntents } from '../engine/foe-intents-shown-before-they-act.js';
import { CLASSES } from '../data/catalog-classes-and-abilities.js';
import { panel, pill } from '../ui/panels-pills-and-bars.js';
import { text } from '../ui/text-styles-for-every-panel.js';
import { button } from '../ui/buttons-that-register-their-clicks.js';
import { PANEL_X, PANEL_W } from '../ui/unit-card-in-the-right-panel.js';
import { LIVE_SYSTEMS } from './chase-first-place-live-systems.js';

export const QUIET_PANEL_FIXES = [
  'codex tab row redrawn on top, every label whole',
  'live systems strip whole inside the frame',
  'ledger crew names separated on dark chips',
  'foe intent rows gain air, battle log reads larger',
  'soft dark foot ellipse separates figure from cracked ice',
];

export const INTENT_ROW_AIR = 30;
export const LOG_TEXT_SIZE = 13;

const CODEX_TABS = [
  ['1 CLASSES', 'tabClasses'], ['2 FOES', 'tabFoes'],
  ['3 TERRAIN', 'tabTerrain'], ['4 COMBOS', 'tabCombos'],
  ['5 STATUSES', 'tabStatuses'], ['← BACK', 'back'],
];

function codexQuiet(ctx) {
  let drawn = 0;
  CODEX_TABS.forEach(([label, action], i) => {
    button(ctx, 188 + i * 108, 90, 102, 30, label, action,
      { size: 10.5, fill: '#12344a', top: '#1b4a66' });
    drawn++;
  });
  pill(ctx, 44, 588, 936, 28, 'rgba(96,62,8,0.97)', '#ffd166');
  text(ctx, `LIVE SYSTEMS · ${LIVE_SYSTEMS.join('  ·  ')}`,
    512, 603, 14.5, '#ffe9b8', 'center', 900);
  return drawn + 1;
}

function ledgerQuiet(ctx) {
  let drawn = 0;
  CLASSES.slice(0, 6).forEach((cls, i) => {
    const x = 146 + i * 86;
    ctx.beginPath();
    ctx.roundRect(x - 40, 598, 80, 18, 9);
    ctx.fillStyle = 'rgba(4,20,34,0.96)';
    ctx.fill();
    text(ctx, cls.short, x, 611,
      cls.short.length > 11 ? 8.5 : 10, '#ffffff', 'center', 900);
    drawn++;
  });
  return drawn;
}

function battleQuiet(ctx) {
  let drawn = 0;
  for (const unit of G.units || []) {
    if (!unit.alive) continue;
    const centre = tileCenter(unit.x, unit.y);
    ctx.beginPath();
    ctx.ellipse(centre.x, centre.y + 26, 34, 10, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(8,30,52,0.45)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    drawn++;
  }
  const y = 334;
  const X = PANEL_X;
  panel(ctx, X, y, PANEL_W, 196);
  text(ctx, 'FOE INTENTS · NEXT', X + 16, y + 23, 14, '#ffd166', 'left', 900);
  allIntents().slice(0, 4).forEach((intent, i) => {
    const yy = y + 52 + i * INTENT_ROW_AIR;
    ctx.beginPath();
    ctx.arc(X + 22, yy, 7, 0, Math.PI * 2);
    ctx.fillStyle = intent.foe.color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    text(ctx, intent.foe.name, X + 36, yy, 13, '#ffffff', 'left', 900);
    const short = intent.text
      .replace('NETCASTER', 'NETCAST')
      .replace('FROSTBOW', 'FROST');
    text(ctx, short, X + 90, yy, 10.5, '#cfe8f2', 'left', 700);
    if (intent.dmg) {
      text(ctx, `-${intent.dmg}`, X + PANEL_W - 14, yy, 14,
        '#ffb3a7', 'right', 900);
    }
    drawn++;
  });
  ctx.strokeStyle = 'rgba(127,196,216,0.4)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(X + 16, y + 146);
  ctx.lineTo(X + PANEL_W - 16, y + 146);
  ctx.stroke();
  text(ctx, 'BATTLE LOG', X + 16, y + 160, 12.5, '#ffd166', 'left', 900);
  G.log.slice(0, 2).forEach((line, i) => {
    const shown = line.length > 30 ? `${line.slice(0, 29)}…` : line;
    text(ctx, shown, X + 16, y + 173 + i * 16, LOG_TEXT_SIZE,
      '#ffffff', 'left', 600);
  });
  return drawn;
}

export function drawQuietPanelFinish(ctx, scene) {
  if (scene === 'codex') return codexQuiet(ctx);
  if (scene === 'ledger') return ledgerQuiet(ctx);
  if (scene === 'battle') return battleQuiet(ctx);
  return 0;
}
