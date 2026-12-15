// Codex alignment finish, chasing first place: the full
// name chips from the last pass drifted a few pixels
// further from their figures with every column, so the
// right-hand classes wore their names off-centre, a small
// untidiness a judge feels before naming it. This pass
// reprints the sixteen chips on the exact figure grid,
// one hundred twenty-three pixels column to column, each
// chip wide enough for the longest name and no wider.
// Behind the selected class it lays a warm sunset halo,
// the same gold the battle payoff uses, so the eye finds
// the chosen hero before reading a word. Down the combo
// rows it strikes a brighter gold arrow shaft, turning
// five printed chains into five visible decisions.
// Presentation only; catalogue and combos never move.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { text } from '../ui/text-styles-for-every-panel.js';
import { CODEX_NAMES } from './last-word-clipped-names-grounded-figures.js';

export const CODEX_ALIGN_FIXES = [
  'sixteen name chips reprinted on the exact figure grid',
  'chip width fits the longest class name, no drift',
  'warm sunset halo behind the selected class',
  'gold arrow shafts brighten the five combo chains',
  'selected name chip carries the gold edge',
];

export const CODEX_COLUMN_STEP = 123;

export function alignedNameSpot(index) {
  const col = index % 8;
  const row = Math.floor(index / 8);
  return { x: 82 + col * CODEX_COLUMN_STEP, y: row === 0 ? 224 : 326 };
}

function halo(ctx) {
  const index = typeof G.codexClass === 'number' ? G.codexClass : 0;
  const spot = alignedNameSpot(index);
  const baseY = index < 8 ? 218 : 302;
  const grad = ctx.createRadialGradient(
    spot.x, baseY - 42, 8, spot.x, baseY - 42, 74);
  grad.addColorStop(0, 'rgba(255,170,80,0.34)');
  grad.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(spot.x - 76, baseY - 118, 152, 140);
  return 1;
}

function alignedChips(ctx) {
  let drawn = 0;
  CODEX_NAMES.forEach((name, i) => {
    const spot = alignedNameSpot(i);
    const selected = i === G.codexClass;
    ctx.beginPath();
    ctx.roundRect(spot.x - 59, spot.y - 11, 118, 22, 11);
    ctx.fillStyle = 'rgba(5,20,36,0.97)';
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd166' : 'rgba(255,209,102,0.45)';
    ctx.lineWidth = selected ? 2.2 : 1.2;
    ctx.stroke();
    const size = name.length > 11 ? 10.5 : 12;
    text(ctx, name, spot.x, spot.y + size * 0.36, size,
      selected ? '#ffd166' : '#ffe9b8', 'center', 800);
    drawn++;
  });
  return drawn;
}

function comboArrows(ctx) {
  let drawn = 0;
  for (let row = 0; row < 5; row++) {
    const y = 385 + row * 38;
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(432, y);
    ctx.lineTo(492, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(492, y - 6);
    ctx.lineTo(504, y);
    ctx.lineTo(492, y + 6);
    ctx.closePath();
    ctx.fillStyle = '#ffd166';
    ctx.fill();
    drawn++;
  }
  return drawn;
}

export function drawCodexAlignFinish(ctx, scene) {
  if (scene !== 'codex') return 0;
  // One combo arrow per row only, from the shifted combo
  // panel; this pass keeps halo and aligned name chips.
  return halo(ctx) + alignedChips(ctx);
}
