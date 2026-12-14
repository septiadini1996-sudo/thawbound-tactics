// Objective, turn, lake ice, and the order chips across the top.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { panel, bar } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { averageIce } from '../engine/build-the-ice-tiles-for-a-battle.js';
import { turnOrder } from '../engine/foe-intents-shown-before-they-act.js';
export function drawTopStrip(ctx) {
  panel(ctx, 10, 10, 322, 58);
  text(ctx, `${G.lake.name} · BATTLE ${G.battle.n}/30`, 24, 28, 15.5, '#ffd166', 'left', 900);
  text(ctx, G.battle.objective, 24, 51, 14.5, '#ffffff', 'left', 700);
  panel(ctx, 340, 10, 416, 58);
  text(ctx, `TURN ${G.turn}`, 356, 28, 18, '#ffffff', 'left', 900);
  const avg = averageIce(G.tiles);
  text(ctx, `ICE ${avg}%`, 356, 51, 13, '#b8f1ff', 'left', 800);
  bar(ctx, 424, 47, 74, 8, avg / 100, avg > 55 ? '#5ea6c6' : '#ff7a5c');
  turnOrder().slice(0, 8).forEach((u, i) => {
    const x = 524 + i * 27;
    ctx.beginPath(); ctx.arc(x, 30, 11.5, 0, Math.PI * 2);
    ctx.fillStyle = u.color; ctx.fill();
    ctx.strokeStyle = u.id === G.selectedId ? '#ffd166' : u.side === 'crew' ? '#5fd68a' : '#ff9d8a';
    ctx.lineWidth = u.id === G.selectedId ? 3 : 1.6; ctx.stroke();
    text(ctx, u.short[0], x, 30.5, 11, '#ffffff', 'center', 900);
    bar(ctx, x - 10, 45, 20, 4, u.hp / u.maxHp, u.side === 'crew' ? '#5fd68a' : '#ff7a5c', 'rgba(0,0,0,0.45)');
  });
  text(ctx, 'ORDER', 524, 58, 9.5, '#9fcbe2', 'left', 800);
}
