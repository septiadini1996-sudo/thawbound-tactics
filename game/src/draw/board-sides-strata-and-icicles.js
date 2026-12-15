import { COLS, ROWS, tileCorners } from '../engine/isometric-grid-math-for-the-lake.js';
import { poly, ell, seg, circ } from './unit-body-coat-belt-and-boots.js';
export const BOARD_DEPTH = 36;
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
  for (let i = 1; i < 9; i++) {
    const t = i / 9, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
    seg(ctx, x, y + 6, x + (i % 2 ? 4 : -4), y + BOARD_DEPTH - 6, 2, 'rgba(210,238,250,0.45)');
    seg(ctx, x + 9, y + 16, x + 20, y + 30, 1.4, 'rgba(8,44,74,0.35)');
  }
  for (let i = 0; i < 15; i++) {
    const t = (i + 0.5) / 15, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t + BOARD_DEPTH;
    poly(ctx, [[x - 3.6, y], [x + 3.6, y], [x, y + 5 + ((i * 29) % 8)]], 'rgba(214,240,250,0.8)');
  }
}
function dockRim(ctx, a, b, lit) {
  const n = 12;
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const p = (t, dy) => [a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t + dy];
    poly(ctx, [p(t0, -3), p(t1, -3), p(t1, 9), p(t0, 9)],
      i % 2 ? (lit ? '#8a5a30' : '#6e4525') : (lit ? '#9c6a38' : '#7d5029'),
      'rgba(46,28,12,0.8)', 1.4);
    const [gx, gy] = p(t0 + 0.02, 3), [hx, hy] = p(t1 - 0.02, 3);
    seg(ctx, gx, gy, hx, hy, 1.3, 'rgba(58,36,16,0.55)');
    const [nx, ny] = p(t0 + 0.5 / n, 3);
    circ(ctx, nx, ny, 1.8, '#2e2a26');
    if (i % 3 === 1) {
      seg(ctx, nx, ny + 5, nx, ny + 20, 3.4, '#c9a876');
      ell(ctx, nx, ny + 24, 5, 7, '#a8763e');
    }
  }
  seg(ctx, a.x, a.y - 3, b.x, b.y - 3, 2.6, lit ? 'rgba(255,214,150,0.75)' : 'rgba(255,200,140,0.4)');
}
export function drawBoardSides(ctx) {
  const { top, right, bottom, left } = boardOutline();
  // Tight contact shadow on the water directly under the hull, no air gap:
  // the floe sits IN the lake, it never hovers above it.
  ell(ctx, 392, bottom.y + BOARD_DEPTH + 7, 352, 34, 'rgba(4,30,48,0.5)');
  ell(ctx, 392, bottom.y + BOARD_DEPTH + 3, 318, 26, 'rgba(24,100,134,0.38)');
  sideFace(ctx, left, bottom, ['#7fb6d4', '#5d97bc', '#417fa8', '#2c658e', '#1c4c70']);
  sideFace(ctx, bottom, right, ['#5d97bc', '#417fa8', '#2c658e', '#1c4c70', '#123a58']);
  // Submerged hull: lake water washes over the lower strata, so the waterline
  // cuts the floe and the board reads seated in the water, not on top of it.
  const wl = BOARD_DEPTH * 0.52;
  poly(ctx, [[left.x, left.y + wl], [bottom.x, bottom.y + wl],
    [bottom.x, bottom.y + BOARD_DEPTH + 7], [left.x, left.y + BOARD_DEPTH + 7]],
    'rgba(16,84,116,0.52)');
  poly(ctx, [[bottom.x, bottom.y + wl], [right.x, right.y + wl],
    [right.x, right.y + BOARD_DEPTH + 7], [bottom.x, bottom.y + BOARD_DEPTH + 7]],
    'rgba(12,70,100,0.55)');
  // Foam contact line where hull meets water, broken into laps along both edges.
  for (const [a, b] of [[left, bottom], [bottom, right]]) {
    for (let i = 0; i < 14; i++) {
      const t0 = i / 14, t1 = t0 + 0.045;
      seg(ctx, a.x + (b.x - a.x) * t0, a.y + (b.y - a.y) * t0 + wl,
        a.x + (b.x - a.x) * t1, a.y + (b.y - a.y) * t1 + wl,
        2.6, 'rgba(238,250,253,0.9)');
      const mx = a.x + (b.x - a.x) * (t0 + 0.02);
      const my = a.y + (b.y - a.y) * (t0 + 0.02) + BOARD_DEPTH + 5;
      ell(ctx, mx, my, 15, 3.4, 'rgba(230,246,252,0.42)');
    }
  }
  seg(ctx, left.x, left.y + BOARD_DEPTH, bottom.x, bottom.y + BOARD_DEPTH, 2.4, 'rgba(190,228,244,0.55)');
  seg(ctx, bottom.x, bottom.y + BOARD_DEPTH, right.x, right.y + BOARD_DEPTH, 2.4, 'rgba(190,228,244,0.45)');
  poly(ctx, [[top.x, top.y - 6], [right.x + 8, right.y], [bottom.x, bottom.y + 6], [left.x - 8, left.y]],
    '#dceef6');
  dockRim(ctx, left, bottom, true);
  dockRim(ctx, bottom, right, false);
}
