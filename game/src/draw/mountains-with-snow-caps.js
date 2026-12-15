// Jagged ridges in sunset haze: warm lit faces, violet shadow, snow.
import { poly, seg } from './unit-body-coat-belt-and-boots.js';
function ridge(ctx, baseY, peaks, lit, shade, snow) {
  let prev = [-40, baseY];
  for (const [x, y] of peaks) {
    const foot = [x + 128, baseY], mid = [(prev[0] + x) / 2 + 18, (y + baseY) / 2 + 16];
    poly(ctx, [prev, [x - 34, y + 44], [x, y], mid], lit);
    poly(ctx, [[x, y], [x + 40, y + 52], foot, mid], shade);
    seg(ctx, x, y + 4, mid[0], mid[1], 2, 'rgba(255,196,140,0.5)'); // sun rim on the spine
    if (y < baseY - 62) {
      poly(ctx, [[x - 21, y + 30], [x, y], [x + 21, y + 30], [x + 8, y + 20], [x, y + 31], [x - 9, y + 19]], snow);
      poly(ctx, [[x, y], [x + 21, y + 30], [x + 8, y + 20], [x, y + 31]], 'rgba(190,200,235,0.85)');
    }
    prev = [x + 58, baseY - 26];
  }
  poly(ctx, [[prev[0], baseY], [1070, baseY], [1070, baseY + 5], [-40, baseY + 5]], shade);
}
export function drawMountains(ctx, horizon = 292) {
  ridge(ctx, horizon, [[40, 166], [196, 118], [356, 160], [528, 110], [688, 154], [862, 122], [1006, 168]],
    '#7a548e', '#4c3870', 'rgba(252,240,238,0.96)');
  ridge(ctx, horizon + 16, [[-16, 212], [128, 172], [292, 216], [458, 178], [628, 220], [806, 182], [972, 222]],
    '#4a3468', '#2e2450', 'rgba(238,232,250,0.9)');
}
