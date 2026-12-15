// Bigger-figures finish, chasing first place: side by side
// with the champion frame our crew still read a size small,
// neat miniatures on a big sheet where his are characters
// who own their tiles. The ledger floes were flat pale
// diamonds, paper cutouts beside a raft with a hull. This
// pass redraws every living figure a fifth larger on its
// own tile centre, boots planted on the contact shadow
// from the last pass, so silhouette, weapon and face all
// gain the champion's presence without moving a unit,
// a rule or a forecast. Under each ledger floe it hangs
// a short dark hull lip with a gold waterline and foam
// arcs, the same physical contact the battle sheet has,
// so the campaign cards stop floating. A warm dusk
// vignette closes the battle corners, pulling the eye to
// the board the way sunset does on the champion sea.
// Presentation only; systems and counts never move.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { drawUnitAt, unitScale } from './draw-one-unit-in-full.js';
import { withFloatingBoard } from './living-lake-board-floats-on-water.js';
import { drawIceMeter } from '../ui/ice-meter-under-the-target.js';

export const BIGGER_FIGURE_FIXES = [
  'every living figure redrawn a fifth larger on its tile',
  'boots stay planted on the contact shadow and ring',
  'ledger floes gain a dark hull lip and gold waterline',
  'foam arcs breathe under each campaign floe',
  'warm dusk vignette pulls the eye to the board',
];

export const FIGURE_GROWTH = 0.72;
export const HULL_LIP = 12;

// Centres of the six ledger floes, three cards over three.
export function ledgerFloeSpot(index) {
  const col = index % 3;
  const row = Math.floor(index / 3);
  return { x: 175 + col * 337, y: 216 + row * 180 };
}

function biggerFigures(ctx) {
  let drawn = 0;
  withFloatingBoard(ctx, G, G.time || 0, () => {
    const units = [...(G.units || [])]
      .filter((unit) => unit.hp > 0)
      .sort((a, b) => (a.x + a.y) - (b.x + b.y));
    for (const unit of units) {
      const p = tileCenter(unit.x, unit.y);
      drawUnitAt(ctx, unit, p.x, p.y + 10,
        unitScale(unit) * FIGURE_GROWTH, G.time, { hp: false });
      drawn++;
    }
  });
  return drawn;
}

function duskVignette(ctx) {
  const grad = ctx.createRadialGradient(387, 300, 260, 387, 300, 560);
  grad.addColorStop(0, 'rgba(20,8,32,0)');
  grad.addColorStop(1, 'rgba(20,8,32,0.30)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 774, 545);
  return 1;
}

function ledgerHulls(ctx) {
  let drawn = 0;
  for (let i = 0; i < 6; i++) {
    const c = ledgerFloeSpot(i);
    ctx.beginPath();
    ctx.moveTo(c.x - 104, c.y);
    ctx.lineTo(c.x, c.y + 38);
    ctx.lineTo(c.x + 104, c.y);
    ctx.lineTo(c.x + 104, c.y + HULL_LIP);
    ctx.lineTo(c.x, c.y + 38 + HULL_LIP);
    ctx.lineTo(c.x - 104, c.y + HULL_LIP);
    ctx.closePath();
    ctx.fillStyle = 'rgba(8,34,58,0.85)';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(c.x - 104, c.y);
    ctx.lineTo(c.x, c.y + 38);
    ctx.lineTo(c.x + 104, c.y);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(190,235,255,0.65)';
    ctx.lineWidth = 1.6;
    for (const dx of [-62, 62]) {
      ctx.beginPath();
      ctx.arc(c.x + dx, c.y + 30, 10, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
    }
    drawn++;
  }
  return drawn;
}

export function drawBiggerFigureFinish(ctx, scene) {
  if (scene === 'battle') {
    const drawn = duskVignette(ctx) + biggerFigures(ctx);
    drawIceMeter(ctx);
    return drawn + 1;
  }
  if (scene === 'ledger') return ledgerHulls(ctx);
  return 0;
}
