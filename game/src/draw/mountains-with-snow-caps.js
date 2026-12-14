// Two faceted ridges: sunlit faces left, shadow faces right, snow caps.
import { poly } from './unit-body-coat-belt-and-boots.js';
function ridge(ctx, baseY, peaks, lit, shade, snow) {
  let prev = [-30, baseY];
  for (const [x, y] of peaks) {
    const mid = [(prev[0] + x) / 2, baseY];
    poly(ctx, [prev, [x, y], mid], lit);
    poly(ctx, [[x, y], [x + 120, baseY], mid], shade);
    if (y < baseY - 66) poly(ctx, [[x - 19, y + 27], [x, y], [x + 19, y + 27],
      [x + 7, y + 19], [x, y + 28], [x - 8, y + 18]], snow);
    prev = [x + 60, baseY - 18];
  }
  poly(ctx, [[prev[0], baseY], [1060, baseY], [1060, baseY + 4], [-30, baseY + 4]], shade);
}
export function drawMountains(ctx, horizon = 292) {
  ridge(ctx, horizon, [[60, 158], [210, 128], [380, 168], [540, 122], [700, 162], [880, 132], [1010, 176]],
    '#5d488c', '#42336e', 'rgba(244,247,255,0.95)');
  ridge(ctx, horizon + 14, [[-10, 206], [140, 176], [300, 214], [470, 182], [640, 218], [820, 186], [980, 220]],
    '#3d3168', '#2b2350', 'rgba(230,236,252,0.9)');
}
