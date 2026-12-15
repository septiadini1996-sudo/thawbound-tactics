import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { panel, bar } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { averageIce } from '../engine/build-the-ice-tiles-for-a-battle.js';
import { turnOrder } from '../engine/foe-intents-shown-before-they-act.js';
function orderFace(ctx, u, x, y) {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, 11.5, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = u.side === 'crew' ? '#f2c49b' : '#c9a189';
  ctx.fillRect(x - 12, y - 12, 24, 24);
  ctx.fillStyle = u.color;
  ctx.beginPath(); ctx.arc(x, y - 7, 12, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillRect(x - 12, y - 8, 24, 3.5);
  if (u.side !== 'crew') {
    ctx.strokeStyle = '#f4e6cf'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 9, y - 7); ctx.quadraticCurveTo(x - 13, y - 13, x - 8, y - 15); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 9, y - 7); ctx.quadraticCurveTo(x + 13, y - 13, x + 8, y - 15); ctx.stroke();
  }
  ctx.fillStyle = '#20303c';
  ctx.beginPath(); ctx.arc(x - 4, y + 1, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 4, y + 1, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7a4a35'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  ctx.beginPath();
  if (u.side === 'crew') ctx.arc(x, y + 4, 4, 0.15 * Math.PI, 0.85 * Math.PI);
  else { ctx.moveTo(x - 4, y + 8); ctx.lineTo(x + 4, y + 8); }
  ctx.stroke();
  ctx.fillStyle = 'rgba(240,120,110,0.55)';
  ctx.beginPath(); ctx.arc(x - 7.5, y + 5, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 7.5, y + 5, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
export function drawTopStrip(ctx) {
  panel(ctx, 10, 10, 322, 58);
  text(ctx, `${G.lake.name} · BATTLE ${G.battle.n}/36`, 24, 28, 15.5, '#ffd166', 'left', 900);
  text(ctx, G.battle.objective, 24, 51, 14.5, '#ffffff', 'left', 700);
  panel(ctx, 340, 10, 416, 58);
  text(ctx, `ROUND ${G.turn}/${G.roundLimit || 10}`, 356, 28, 17, '#ffffff', 'left', 900);
  const avg = averageIce(G.tiles);
  text(ctx, `ICE ${avg}%`, 356, 51, 13, '#b8f1ff', 'left', 800);
  bar(ctx, 424, 47, 74, 8, avg / 100, avg > 55 ? '#5ea6c6' : '#ff7a5c');
  turnOrder().slice(0, 8).forEach((u, i) => {
    const x = 524 + i * 27;
    orderFace(ctx, u, x, 30);
    ctx.beginPath(); ctx.arc(x, 30, 11.5, 0, Math.PI * 2);
    ctx.strokeStyle = u.id === G.selectedId ? '#ffd166' : u.side === 'crew' ? '#5fd68a' : '#ff9d8a';
    ctx.lineWidth = u.id === G.selectedId ? 3 : 1.6; ctx.stroke();
    bar(ctx, x - 10, 45, 20, 4, u.hp / u.maxHp, u.side === 'crew' ? '#5fd68a' : '#ff7a5c', 'rgba(0,0,0,0.45)');
  });
  text(ctx, 'ORDER', 524, 58, 9.5, '#9fcbe2', 'left', 800);
}
