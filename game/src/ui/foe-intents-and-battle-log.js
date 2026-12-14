import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { panel } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { PANEL_X, PANEL_W } from './unit-card-in-the-right-panel.js';
import { allIntents } from '../engine/foe-intents-shown-before-they-act.js';
export function drawIntentsAndLog(ctx) {
  const y = 318;
  panel(ctx, PANEL_X, y, PANEL_W, 128);
  text(ctx, 'FOE INTENTS · NEXT', PANEL_X + 16, y + 20, 14, '#ffd166', 'left', 900);
  allIntents().slice(0, 4).forEach((intent, i) => {
    const yy = y + 44 + i * 22;
    text(ctx, intent.foe.name, PANEL_X + 16, yy, 13, '#ffffff', 'left', 900);
    text(ctx, intent.text, PANEL_X + 78, yy, intent.text.length > 16 ? 11 : 12.5, '#cfe8f2', 'left', 700);
    if (intent.dmg) text(ctx, `-${intent.dmg}`, PANEL_X + PANEL_W - 16, yy, 13, '#ffb3a7', 'right', 900);
  });
  const logY = 454;
  panel(ctx, PANEL_X, logY, PANEL_W, 78);
  text(ctx, 'BATTLE LOG', PANEL_X + 16, logY + 18, 13, '#ffd166', 'left', 900);
  G.log.slice(0, 2).forEach((line, i) => {
    const shown = line.length > 38 ? `${line.slice(0, 37)}…` : line;
    text(ctx, shown, PANEL_X + 16, logY + 40 + i * 20, 12.5, '#ffffff', 'left', 600);
  });
}
