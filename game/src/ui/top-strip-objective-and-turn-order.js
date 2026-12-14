import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { panel } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { averageIce } from '../engine/build-the-ice-tiles-for-a-battle.js';
import { turnOrder } from '../engine/foe-intents-shown-before-they-act.js';
export function drawTopStrip(ctx) {
  panel(ctx, 10, 10, 306, 56);
  text(ctx, `${G.lake.name} · BATTLE ${G.battle.n}/30`, 22, 27, 15, '#ffd166', 'left', 900);
  text(ctx, G.battle.objective, 22, 49, 14, '#ffffff', 'left', 700);
  panel(ctx, 326, 10, 300, 56);
  text(ctx, `TURN ${G.turn}`, 340, 27, 17, '#ffffff', 'left', 900);
  text(ctx, `ICE ${averageIce(G.tiles)}% avg`, 340, 49, 13, '#b8f1ff', 'left', 700);
  const order = turnOrder().slice(0, 8);
  order.forEach((u, i) => {
    const x = 478 + i * 19;
    ctx.beginPath();
    ctx.arc(x, 28, 9, 0, Math.PI * 2);
    ctx.fillStyle = u.side === 'crew' ? '#2a7f8f' : '#8f3a2a';
    ctx.fill();
    ctx.strokeStyle = u.id === G.selectedId ? '#ffd166' : 'rgba(255,255,255,0.6)';
    ctx.lineWidth = u.id === G.selectedId ? 2.6 : 1.2;
    ctx.stroke();
    text(ctx, u.short[0], x, 28.5, 10, '#ffffff', 'center', 900);
  });
  text(ctx, 'ORDER', 478, 50, 10, '#9fcbe2', 'left', 800);
}
