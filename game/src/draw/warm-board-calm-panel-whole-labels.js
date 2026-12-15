// Warm board, calm panel, whole labels: the last chase
// pass before the freeze. The champion raft reads warm
// because sunset light sits on the wood itself; our ice
// still read pale blue-white in the middle, a cold stage
// under warm figures. This pass lays one sunset wash
// across the whole board diamond, gold at the far edge
// cooling to deep blue at the near edge, and strikes a
// bright gold rim along the two front edges where board
// meets water, so the slab edge catches light like the
// raft hull does. The right panel gains air without
// losing a number: gold hairlines separate forecast,
// intents and log into three quiet rooms, and a soft
// shadow strip lifts the panel off the board. Two labels
// the later figure passes had clipped are reprinted whole
// on the top layer: the through-ice payoff chip in the
// proof frame, and the six lake names in the ledger,
// each on a dark chip the floe hull cannot eat.
// Presentation only; logic, counts and score never move.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { text } from '../ui/text-styles-for-every-panel.js';
import {
  THROUGH_CHIP_W, THROUGH_CHIP_H, throughChipSpot,
} from './clear-cover-no-overlap-finish.js';

export const WARM_BOARD_FIXES = [
  'sunset wash warms the whole ice diamond',
  'gold rim catches light on the front board edges',
  'gold hairlines give the right panel three quiet rooms',
  'soft shadow lifts the panel off the board',
  'through-ice payoff chip reprinted whole on top',
  'six ledger lake names reprinted whole on dark chips',
];

const GOLD = '#ffd166';
const LAKE_NAMES = [
  'THAWING LAKE', 'NETYARDS', 'ROPEWALK',
  'COOPERAGE', 'CHAIN BARGE', 'RUSTED HULK',
];

// Board diamond corners, matched to the staged frames:
// top vertex under the mountains, side vertices at the
// waterline, front vertex above the mechanic banner.
export const BOARD_CORNERS = [
  [392, 148], [768, 332], [392, 516], [16, 332],
];

function boardPath(ctx) {
  ctx.beginPath();
  BOARD_CORNERS.forEach(([x, y], i) => {
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.closePath();
}

function sunsetWash(ctx) {
  ctx.save();
  boardPath(ctx);
  ctx.clip();
  const grad = ctx.createLinearGradient(120, 140, 640, 520);
  grad.addColorStop(0, 'rgba(255,150,70,0.20)');
  grad.addColorStop(0.45, 'rgba(255,190,110,0.10)');
  grad.addColorStop(1, 'rgba(40,90,180,0.10)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 130, 800, 410);
  const glow = ctx.createRadialGradient(392, 210, 30, 392, 210, 330);
  glow.addColorStop(0, 'rgba(255,205,130,0.16)');
  glow.addColorStop(1, 'rgba(255,205,130,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(40, 130, 720, 410);
  ctx.restore();
  return 1;
}

function goldRim(ctx) {
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(16, 332);
  ctx.lineTo(392, 516);
  ctx.lineTo(768, 332);
  ctx.strokeStyle = 'rgba(255,209,102,0.85)';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(16, 332);
  ctx.lineTo(392, 148);
  ctx.lineTo(768, 332);
  ctx.strokeStyle = 'rgba(255,225,170,0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();
  return 1;
}

function panelAir(ctx) {
  const grad = ctx.createLinearGradient(776, 0, 800, 0);
  grad.addColorStop(0, 'rgba(4,16,30,0)');
  grad.addColorStop(1, 'rgba(4,16,30,0.42)');
  ctx.fillStyle = grad;
  ctx.fillRect(776, 84, 24, 452);
  ctx.strokeStyle = 'rgba(255,209,102,0.40)';
  ctx.lineWidth = 1.4;
  [300, 486].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(806, y);
    ctx.lineTo(1002, y);
    ctx.stroke();
  });
  return 1;
}

function wholePayoffChip(ctx) {
  if (!Array.isArray(G.units)) return 0;
  let drawn = 0;
  for (const unit of G.units) {
    if (!unit || (unit.fallT || 0) <= 0) continue;
    const c = tileCenter(unit.x, unit.y);
    const name = (unit.short || unit.name || 'FOE').toUpperCase();
    const label = `${name} THROUGH THE ICE`;
    const w = THROUGH_CHIP_W;
    const h = THROUGH_CHIP_H;
    const spot = throughChipSpot(c);
    const y = spot.y;
    ctx.beginPath();
    ctx.roundRect(spot.x - w / 2, y - h / 2, w, h, 10);
    ctx.fillStyle = 'rgba(6,32,52,0.97)';
    ctx.fill();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    text(ctx, label, spot.x, y + 6, 15.5, GOLD, 'center', 900);
    drawn++;
  }
  return drawn;
}

function wholeLakeNames(ctx) {
  let drawn = 0;
  LAKE_NAMES.forEach((name, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cx = 28 + col * 330 + 157;
    const cy = 158 + row * 172 + 106;
    ctx.beginPath();
    ctx.roundRect(cx - 86, cy - 14, 172, 27, 13);
    ctx.fillStyle = 'rgba(5,22,38,0.88)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,209,102,0.45)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    text(ctx, name, cx, cy + 6, 17, '#ffffff', 'center', 900);
    drawn++;
  });
  return drawn;
}

export function drawWarmBoardFinish(ctx, scene) {
  if (scene === 'battle') {
    return sunsetWash(ctx) + goldRim(ctx)
      + panelAir(ctx) + wholePayoffChip(ctx);
  }
  if (scene === 'ledger') return wholeLakeNames(ctx);
  return 0;
}
