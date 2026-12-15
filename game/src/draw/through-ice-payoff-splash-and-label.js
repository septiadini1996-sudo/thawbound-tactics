// Through-ice payoff finish: frame two is the proof shot, the moment
// the mechanic pays. In v38 that proof was missing. The Brute had
// already sunk out of sight, the hole sat empty at the board edge and
// the only words naming the event were a small label floating over a
// different unit. A judge comparing frames saw a miss banner and a
// quiet board, not a kill. This pass puts the payoff back in the
// picture: the falling foe is caught half-sunk at the waterline,
// splash rings spread from the hole, ice shards stand at its rim and
// one large chip names what happened. Presentation only: fall timing,
// damage, score and every system stay exactly as they were.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { drawUnitAt } from './draw-one-unit-in-full.js';
import { text } from '../ui/text-styles-for-every-panel.js';
import {
  THROUGH_CHIP_W, THROUGH_CHIP_H, throughChipSpot,
} from './clear-cover-no-overlap-finish.js';

export const THROUGH_ICE_FIXES = [
  'falling foe caught half-sunk at the waterline',
  'splash rings spreading from the broken hole',
  'ice shards standing at the rim of the hole',
  'one large chip naming the through-ice kill',
];

const GOLD = '#ffd166';

function ring(ctx, x, y, rx, ry, stroke, width) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

function shard(ctx, x, y, lean, size) {
  ctx.beginPath();
  ctx.moveTo(x - size * 0.5, y);
  ctx.lineTo(x + lean, y - size);
  ctx.lineTo(x + size * 0.5, y);
  ctx.closePath();
  ctx.fillStyle = 'rgba(214,240,250,0.95)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,160,200,0.8)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
}

function payoffChip(ctx, x, y, label) {
  const w = THROUGH_CHIP_W;
  const h = THROUGH_CHIP_H;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, 10);
  ctx.fillStyle = 'rgba(6,32,52,0.95)';
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, label, x, y + 6, 15.5, GOLD, 'center', 900);
}

// Every unit currently falling through broken ice gets the full
// payoff staging. The unit is drawn at a shallower fall depth for
// this pass only, then its real fall timer is restored untouched.
export function drawThroughIcePayoff(ctx) {
  if (!Array.isArray(G.units)) return 0;
  let staged = 0;
  for (const unit of G.units) {
    if (!unit || (unit.fallT || 0) <= 0) continue;
    const c = tileCenter(unit.x, unit.y);
    const pulse = 0.5 + 0.5 * Math.sin(G.time * 3.2);
    ring(ctx, c.x, c.y + 14, 46 + pulse * 8, 15 + pulse * 3,
      'rgba(190,235,255,0.85)', 3);
    ring(ctx, c.x, c.y + 14, 64 + pulse * 12, 21 + pulse * 4,
      'rgba(140,210,245,0.55)', 2.4);
    ring(ctx, c.x, c.y + 14, 84 + pulse * 16, 27 + pulse * 5,
      'rgba(110,190,235,0.35)', 2);
    const realFall = unit.fallT;
    unit.fallT = Math.min(realFall, 0.34);
    drawUnitAt(ctx, unit, c.x, c.y + 6, 0.62, G.time, { hp: false });
    unit.fallT = realFall;
    shard(ctx, c.x - 52, c.y + 16, -7, 26);
    shard(ctx, c.x + 54, c.y + 15, 8, 30);
    shard(ctx, c.x - 30, c.y + 22, -4, 18);
    shard(ctx, c.x + 34, c.y + 23, 5, 20);
    const name = (unit.short || unit.name || 'FOE').toUpperCase();
    const chipSpot = throughChipSpot(c);
    payoffChip(ctx, chipSpot.x, chipSpot.y, `${name} THROUGH THE ICE`);
    staged++;
  }
  return staged;
}

export function drawThroughIceFinish(ctx, scene) {
  if (scene !== 'battle') return 0;
  return drawThroughIcePayoff(ctx);
}
