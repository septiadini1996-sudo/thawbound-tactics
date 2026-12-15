import { poly, seg } from './unit-body-coat-belt-and-boots.js';
// Distant ranges behind the lake: peaks stay clear of the board, bases end
// at the far shore so the ice never covers a mountain (Cio sketch 15 Dec).
function snowCap(ctx, px, py, span, tone, shade) {
  poly(ctx, [[px - span, py + span * 0.62], [px - span * 0.45, py + span * 0.34],
    [px, py], [px + span * 0.5, py + span * 0.38], [px + span * 1.15, py + span * 0.72],
    [px + span * 0.55, py + span * 0.66], [px + span * 0.2, py + span * 0.95],
    [px - span * 0.15, py + span * 0.7], [px - span * 0.55, py + span * 0.9]], tone);
  poly(ctx, [[px, py], [px + span * 0.5, py + span * 0.38],
    [px + span * 1.15, py + span * 0.72], [px + span * 0.55, py + span * 0.66],
    [px + span * 0.2, py + span * 0.95]], shade);
}
function range(ctx, baseY, crest, lit, shade, snow, snowShade) {
  poly(ctx, [...crest, [1064, baseY], [-48, baseY]], shade);
  for (let i = 1; i < crest.length - 1; i += 2) {
    const [px, py] = crest[i];
    poly(ctx, [crest[i - 1], crest[i], [px + 12, py + 24], [px + 24, baseY],
      crest[i + 1]], lit);
    seg(ctx, px + 2, py + 5, px + 12, py + 24, 1.6, 'rgba(255,199,141,0.5)');
    snowCap(ctx, px, py, 12 + (i % 3) * 3, snow, snowShade);
  }
}
function shorePines(ctx, baseY, tone) {
  let x = -10, step = 0;
  while (x < 1034) {
    const hgt = 13 + ((step * 23) % 10), wid = 5 + ((step * 7) % 4);
    const footY = baseY + 3 + ((step * 5) % 4);
    if (step % 8 !== 3) poly(ctx, [[x - wid, footY], [x, footY - hgt],
      [x + wid, footY]], tone);
    x += 17 + ((step * 9) % 7); step += 1;
  }
}
export function drawMountains(ctx, horizon = 148) {
  // Both ranges end at the horizon line, wholly behind and above the flat
  // board: no slope runs down behind the ice sheet (Cio, 15 Dec 2026).
  range(ctx, horizon - 10,
    [[-48, 132], [40, 104], [118, 126], [196, 92], [272, 122], [348, 100],
     [424, 124], [502, 90], [578, 120], [652, 98], [728, 124], [806, 94],
     [882, 122], [958, 102], [1064, 130]],
    '#7d6a9e', '#554a7d', 'rgba(253,241,238,0.97)', 'rgba(196,204,238,0.9)');
  range(ctx, horizon,
    [[-48, 142], [26, 116], [104, 136], [182, 104], [260, 134], [338, 112],
     [416, 136], [494, 102], [572, 132], [648, 110], [726, 136], [804, 106],
     [880, 134], [956, 114], [1064, 140]],
    '#463d6e', '#2c2652', 'rgba(244,236,250,0.94)', 'rgba(176,186,228,0.88)');
  // Far shore strip the pines and cabin stand on, above the open water.
  poly(ctx, [[-48, horizon], [1064, horizon], [1064, horizon + 13],
    [-48, horizon + 13]], '#1d4a3e');
  poly(ctx, [[-48, horizon + 11], [1064, horizon + 11], [1064, horizon + 16],
    [-48, horizon + 16]], 'rgba(226,240,238,0.75)');
  shorePines(ctx, horizon + 2, '#173f30');
}
