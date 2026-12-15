import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { panel } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { PANEL_X, PANEL_W } from './unit-card-in-the-right-panel.js';
import { allIntents } from '../engine/foe-intents-shown-before-they-act.js';
export function drawIntentsAndLog(ctx) {
  const y = 334, X = PANEL_X;
  panel(ctx, X, y, PANEL_W, 196);
  text(ctx, 'FOE INTENTS · NEXT', X + 16, y + 21, 14, '#ffd166', 'left', 900);
  allIntents().slice(0, 4).forEach((intent, i) => {
    const yy = y + 48 + i * 27; // air between intent rows, calmer panel
    ctx.beginPath(); ctx.arc(X + 22, yy, 7, 0, Math.PI * 2);
    ctx.fillStyle = intent.foe.color; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1.3; ctx.stroke();
    text(ctx, intent.foe.name, X + 36, yy, 13, '#ffffff', 'left', 900);
    const shortIntent = intent.text.replace('NETCASTER', 'NETCAST').replace('FROSTBOW', 'FROST');
    text(ctx, shortIntent, X + 86, yy, 9.5, '#cfe8f2', 'left', 700);
    if (intent.dmg) text(ctx, `-${intent.dmg}`, X + PANEL_W - 14, yy, 14, '#ffb3a7', 'right', 900);
  });
  ctx.strokeStyle = 'rgba(127,196,216,0.4)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(X + 16, y + 140); ctx.lineTo(X + PANEL_W - 16, y + 140); ctx.stroke();
  text(ctx, 'BATTLE LOG', X + 16, y + 152, 12.5, '#ffd166', 'left', 900);
  G.log.slice(0, 2).forEach((line, i) =>
    text(ctx, line.length > 30 ? `${line.slice(0, 29)}…` : line, X + 16, y + 170 + i * 16, 12, '#ffffff', 'left', 600));
}
