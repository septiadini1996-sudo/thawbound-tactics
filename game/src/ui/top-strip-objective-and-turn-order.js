import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { panel, bar } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { averageIce } from '../engine/build-the-ice-tiles-for-a-battle.js';
import { turnOrder } from '../engine/foe-intents-shown-before-they-act.js';
import { drawUnitAt } from '../draw/draw-one-unit-in-full.js';
// Turn-order portraits, TIPWATER-style: a big readable bust of the actual
// figure inside each circle — hat, horns, ears and coat identify the unit
// at a glance, crew on teal, foes on ember, selected ringed in gold.
function orderPortrait(ctx, u, x, y, r) {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = u.side === 'crew' ? '#17384a' : '#40222a';
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.fillStyle = u.side === 'crew' ? 'rgba(255,177,102,0.35)' : 'rgba(255,122,92,0.32)';
  ctx.beginPath(); ctx.arc(x, y + r * 1.15, r * 1.05, Math.PI, Math.PI * 2); ctx.fill();
  if (u.acted) ctx.globalAlpha = 0.55;
  if (u.kind === 'wolf' || u.kind === 'cub') {
    // Beast head portrait: ears, snout and eye read at strip size.
    const fur = u.kind === 'wolf' ? '#8b98a5' : '#b07a4a';
    ctx.fillStyle = fur;
    ctx.beginPath(); ctx.moveTo(x - 11, y - 6); ctx.lineTo(x - 13, y - 16); ctx.lineTo(x - 4, y - 11); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + 11, y - 6); ctx.lineTo(x + 13, y - 16); ctx.lineTo(x + 4, y - 11); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y - 1, 12.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.ellipse(x, y + 6, 7, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#20303c';
    ctx.beginPath(); ctx.arc(x - 5, y - 4, 1.9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5, y - 4, 1.9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y + 4, 3.2, 2.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#20303c'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(x, y + 9); ctx.stroke();
  } else {
    drawUnitAt(ctx, { ...u, fallT: 0 }, x, y + 31, 0.34,
      G.time, { hp: false, shadow: false });
  }
  ctx.restore();
}
export function drawTopStrip(ctx) {
  // Slimmer strip: the board grew, so the top chrome gives space back.
  panel(ctx, 10, 8, 322, 52);
  text(ctx, `${G.lake.name} · BATTLE ${G.battle.n}/36`, 24, 24, 15, '#ffd166', 'left', 900);
  text(ctx, G.battle.objective, 24, 45, 13.5, '#ffffff', 'left', 700);
  panel(ctx, 340, 8, 416, 52);
  text(ctx, `ROUND ${G.turn}/${G.roundLimit || 10}`, 354, 24, 16, '#ffffff', 'left', 900);
  const avg = averageIce(G.tiles);
  text(ctx, `ICE ${avg}%`, 354, 45, 12.5, '#b8f1ff', 'left', 800);
  bar(ctx, 414, 41, 62, 8, avg / 100, avg > 55 ? '#5ea6c6' : '#ff7a5c');
  turnOrder().slice(0, 8).forEach((u, i) => {
    const x = 508 + i * 32.5, y = 29, sel = u.id === G.selectedId;
    const r = sel ? 15.5 : 13.5;
    orderPortrait(ctx, u, x, y, r);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = sel ? '#ffd166' : u.side === 'crew' ? '#5fd68a' : '#ff9d8a';
    ctx.lineWidth = sel ? 3.5 : 2; ctx.stroke();
    bar(ctx, x - 12, 47, 24, 5, u.hp / u.maxHp,
      u.side === 'crew' ? '#5fd68a' : '#ff7a5c', 'rgba(0,0,0,0.5)');
  });
}
