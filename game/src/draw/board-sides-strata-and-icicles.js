import { COLS, ROWS, tileCorners } from '../engine/isometric-grid-math-for-the-lake.js';
import { poly, seg } from './unit-body-coat-belt-and-boots.js';
// Flat ice sheet on the sea (Cio's sketch, 15 Dec 2026): the board lies
// level with the water surface. No hull, no strata, no icicles, no dock
// rim, no separate shadow — only a thin waterline edge that the waves
// touch on every side, so the sheet reads as part of the lake itself.
export const BOARD_DEPTH = 3;
export const WATERLINE_HORIZON = 148;
export function boardOutline() {
  return {
    top: tileCorners(0, 0)[0], right: tileCorners(COLS - 1, 0)[1],
    bottom: tileCorners(COLS - 1, ROWS - 1)[2], left: tileCorners(0, ROWS - 1)[3],
  };
}
function edgeNormal(a, b, centre) {
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
  let nx = dy / len, ny = -dx / len;
  const mx = (a.x + b.x) / 2 - centre.x, my = (a.y + b.y) / 2 - centre.y;
  if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny; }
  return { nx, ny, len };
}
function waveRow(ctx, a, b, centre, phase, lift, alpha, width) {
  const { nx, ny, len } = edgeNormal(a, b, centre);
  const scallops = Math.max(6, Math.round(len / 34));
  ctx.strokeStyle = `rgba(232,248,252,${alpha})`;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  for (let i = 0; i < scallops; i++) {
    const t0 = (i + phase) / scallops, t1 = (i + 1 + phase) / scallops;
    if (t1 < 0 || t0 > 1) continue;
    const c0 = Math.max(0, t0), c1 = Math.min(1, t1), tm = (c0 + c1) / 2;
    const swell = lift * (0.75 + 0.45 * Math.sin(phase * 6.28 + i * 1.7));
    ctx.beginPath();
    ctx.moveTo(a.x + (b.x - a.x) * c0 + nx * 1.5, a.y + (b.y - a.y) * c0 + ny * 1.5);
    ctx.quadraticCurveTo(
      a.x + (b.x - a.x) * tm + nx * swell, a.y + (b.y - a.y) * tm + ny * swell,
      a.x + (b.x - a.x) * c1 + nx * 1.5, a.y + (b.y - a.y) * c1 + ny * 1.5);
    ctx.stroke();
  }
}
export function drawWaterlineWaves(ctx, time = 0) {
  const { top, right, bottom, left } = boardOutline();
  const centre = { x: (top.x + bottom.x) / 2, y: (top.y + bottom.y) / 2 };
  const drift = (time * 0.14) % 1;
  for (const [a, b] of [[top, right], [right, bottom], [bottom, left], [left, top]]) {
    waveRow(ctx, a, b, centre, drift, 8, 0.85, 2.6);
    waveRow(ctx, a, b, centre, (drift + 0.5) % 1, 15, 0.38, 2);
  }
}
export function drawBoardSides(ctx) {
  const { top, right, bottom, left } = boardOutline();
  const centre = { x: (top.x + bottom.x) / 2, y: (top.y + bottom.y) / 2 };
  const grow = (p, d) => {
    const dx = p.x - centre.x, dy = p.y - centre.y, len = Math.hypot(dx, dy) || 1;
    return [p.x + dx / len * d, p.y + dy / len * d];
  };
  // The sheet itself: one flat diamond level with the sea, rim only a
  // pale line where ice meets water on all four sides.
  poly(ctx, [grow(top, 7), grow(right, 7), grow(bottom, 7), grow(left, 7)], '#cfe9f4');
  poly(ctx, [grow(top, 3), grow(right, 3), grow(bottom, 3), grow(left, 3)], '#e8f5fa');
  for (const [a, b] of [[top, right], [right, bottom], [bottom, left], [left, top]])
    seg(ctx, a.x, a.y, b.x, b.y, BOARD_DEPTH, 'rgba(150,205,228,0.9)');
  drawWaterlineWaves(ctx, 0);
}
