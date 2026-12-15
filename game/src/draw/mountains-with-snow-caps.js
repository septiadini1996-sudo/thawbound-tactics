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
    poly(ctx, [crest[i - 1], crest[i], [px + 16, py + 42], [px + 30, baseY],
      crest[i + 1]], lit);
    seg(ctx, px + 2, py + 6, px + 16, py + 42, 1.8, 'rgba(255,199,141,0.5)');
    snowCap(ctx, px, py, 17 + (i % 3) * 4, snow, snowShade);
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
export function drawMountains(ctx, horizon = 244) {
  range(ctx, horizon - 14,
    [[-48, 182], [40, 138], [118, 172], [196, 112], [272, 164], [348, 130],
     [424, 170], [502, 106], [578, 158], [652, 124], [728, 166], [806, 114],
     [882, 160], [958, 132], [1064, 178]],
    '#7d6a9e', '#554a7d', 'rgba(253,241,238,0.97)', 'rgba(196,204,238,0.9)');
  range(ctx, horizon,
    [[-48, 210], [26, 168], [104, 198], [182, 146], [260, 192], [338, 162],
     [416, 196], [494, 142], [572, 188], [648, 156], [726, 194], [804, 148],
     [880, 190], [956, 164], [1064, 202]],
    '#463d6e', '#2c2652', 'rgba(244,236,250,0.94)', 'rgba(176,186,228,0.88)');
  // Far shore strip the pines and cabin stand on, above the open water.
  poly(ctx, [[-48, horizon], [1064, horizon], [1064, horizon + 13],
    [-48, horizon + 13]], '#1d4a3e');
  poly(ctx, [[-48, horizon + 11], [1064, horizon + 11], [1064, horizon + 16],
    [-48, horizon + 16]], 'rgba(226,240,238,0.75)');
  shorePines(ctx, horizon + 2, '#173f30');
}
