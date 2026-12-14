import { COLS, ROWS, tileCorners } from '../engine/isometric-grid-math-for-the-lake.js';
export const BOARD_DEPTH = 40;
export function boardOutline() {
  const top = tileCorners(0, 0)[0];
  const right = tileCorners(COLS - 1, 0)[1];
  const bottom = tileCorners(COLS - 1, ROWS - 1)[2];
  const left = tileCorners(0, ROWS - 1)[3];
  return { top, right, bottom, left };
}
function sideFace(ctx, a, b, colors) {
  const bands = colors.length;
  for (let i = 0; i < bands; i++) {
    const y0 = (BOARD_DEPTH / bands) * i;
    const y1 = (BOARD_DEPTH / bands) * (i + 1);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y + y0);
    ctx.lineTo(b.x, b.y + y0);
    ctx.lineTo(b.x, b.y + y1);
    ctx.lineTo(a.x, a.y + y1);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();
  }
}
export function drawBoardSides(ctx, time) {
  const { right, bottom, left } = boardOutline();
  // Soft shadow on the water.
  ctx.beginPath();
  ctx.ellipse(372, bottom.y + BOARD_DEPTH + 16, 330, 42, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(6,40,58,0.45)';
  ctx.fill();
  sideFace(ctx, left, bottom, ['#9fd0e4', '#7fbcd8', '#5ea6c6', '#478fb2']);
  sideFace(ctx, bottom, right, ['#7fbcd8', '#5ea6c6', '#478fb2', '#35779c']);
  // Strata lines and icicles along both front edges.
  ctx.strokeStyle = 'rgba(230,246,252,0.55)';
  ctx.lineWidth = 1.6;
  for (const [a, b] of [[left, bottom], [bottom, right]]) {
    for (let i = 1; i <= 3; i++) {
      const t = i / 4;
      ctx.beginPath();
      ctx.moveTo(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t + 8);
      ctx.lineTo(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t + BOARD_DEPTH - 4);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(220,242,250,0.9)';
    for (let i = 0; i < 14; i++) {
      const t = (i + 0.5) / 14;
      const ix = a.x + (b.x - a.x) * t;
      const iy = a.y + (b.y - a.y) * t + BOARD_DEPTH;
      const len = 8 + ((i * 29) % 14) + Math.sin(time * 2 + i) * 1.5;
      ctx.beginPath();
      ctx.moveTo(ix - 4, iy);
      ctx.lineTo(ix + 4, iy);
      ctx.lineTo(ix, iy + len);
      ctx.closePath();
      ctx.fill();
    }
  }
}
