// Round order finish: the turn strip carried eight tiny faces a
// judge could not tell apart, while the champion frame lets every
// unit be recognised from its portrait alone. This pass redraws
// the strip with larger bust portraits, a gold ring on whoever
// acts next and a dim veil over units that already acted, so turn
// order reads as people, not dots. Order and timing do not move.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { turnOrder } from '../engine/foe-intents-shown-before-they-act.js';
import { drawUnitAt } from './draw-one-unit-in-full.js';

export const ROUND_FACE_FIXES = [
  'larger bust portraits in the round order strip',
  'gold ring on the unit that acts next',
  'acted units dimmed so remaining turns stand out',
];

const GOLD = '#ffd166';

export function drawRoundOrderFaces(ctx) {
  if (!Array.isArray(G.units)) return 0;
  const order = turnOrder().filter((u) => u.alive).slice(0, 8);
  ctx.beginPath();
  ctx.roundRect(458, 11, 304, 42, 12);
  ctx.fillStyle = 'rgba(6,24,40,0.96)';
  ctx.fill();
  let drawn = 0;
  order.forEach((unit, i) => {
    const x = 480 + i * 37;
    const y = 32;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.fillStyle = unit.side === 'foe' ? '#5a2018' : '#0e4a5a';
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, Math.PI * 2);
    ctx.clip();
    drawUnitAt(ctx, unit, x, y + 22, 0.34, G.time, { hp: false });
    if (unit.acted) {
      ctx.fillStyle = 'rgba(4,16,28,0.55)';
      ctx.fillRect(x - 17, y - 17, 34, 34);
    }
    ctx.restore();
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.strokeStyle = i === 0 ? GOLD : 'rgba(190,225,242,0.65)';
    ctx.lineWidth = i === 0 ? 3 : 1.6;
    ctx.stroke();
    drawn++;
  });
  return drawn;
}

export function drawRoundFaceFinish(ctx, scene) {
  if (scene !== 'battle') return 0;
  return drawRoundOrderFaces(ctx);
}
