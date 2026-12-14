// The floe is a thing in the world: thick strata sides, icicles, foam.
import { COLS, ROWS, tileCorners } from '../engine/isometric-grid-math-for-the-lake.js';
import { poly, ell, seg } from './unit-body-coat-belt-and-boots.js';
export const BOARD_DEPTH = 54;
export function boardOutline() {
  return {
    top: tileCorners(0, 0)[0], right: tileCorners(COLS - 1, 0)[1],
    bottom: tileCorners(COLS - 1, ROWS - 1)[2], left: tileCorners(0, ROWS - 1)[3],
  };
}
function sideFace(ctx, a, b, colors) {
  colors.forEach((color, i) => {
    const y0 = BOARD_DEPTH / colors.length * i, y1 = BOARD_DEPTH / colors.length * (i + 1);
    poly(ctx, [[a.x, a.y + y0], [b.x, b.y + y0], [b.x, b.y + y1], [a.x, a.y + y1]], color);
  });
  for (let i = 1; i < 7; i++) { // vertical fracture seams down the strata
    const t = i / 7, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
    seg(ctx, x, y + 4, x + (i % 2 ? 3 : -3), y + BOARD_DEPTH - 5, 1.8, 'rgba(225,244,252,0.5)');
  }
  for (let i = 0; i < 13; i++) { // icicles along the waterline
    const t = (i + 0.5) / 13, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t + BOARD_DEPTH;
    poly(ctx, [[x - 4.6, y], [x + 4.6, y], [x, y + 10 + ((i * 29) % 17)]], 'rgba(222,243,251,0.92)');
  }
}
export function drawBoardSides(ctx) {
  const { top, right, bottom, left } = boardOutline();
  ell(ctx, 392, bottom.y + BOARD_DEPTH + 20, 372, 46, 'rgba(5,36,54,0.5)');
  ell(ctx, 392, bottom.y + BOARD_DEPTH + 12, 330, 34, 'rgba(20,90,120,0.35)');
  sideFace(ctx, left, bottom, ['#b7e0f0', '#93c9e2', '#71b1d0', '#5296ba', '#3a7ca2']);
  sideFace(ctx, bottom, right, ['#93c9e2', '#71b1d0', '#5296ba', '#3a7ca2', '#2a658c']);
  seg(ctx, left.x, left.y + BOARD_DEPTH, bottom.x, bottom.y + BOARD_DEPTH, 3.4, 'rgba(240,250,253,0.85)');
  seg(ctx, bottom.x, bottom.y + BOARD_DEPTH, right.x, right.y + BOARD_DEPTH, 3.4, 'rgba(240,250,253,0.7)');
  // Snow rim crowns the whole floe before tiles are laid.
  poly(ctx, [[top.x, top.y - 5], [right.x + 7, right.y], [bottom.x, bottom.y + 5], [left.x - 7, left.y]],
    '#eaf6fb');
}
