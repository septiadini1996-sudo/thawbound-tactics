// Layered ridges, not triangles: jagged asymmetric crests, two cel
// tones per face, snow that runs down the gullies, pines at the foot.
import { poly, seg } from './unit-body-coat-belt-and-boots.js';

// One crest is a walk of peaks, shoulders and saddles; no two slopes
// mirror each other, so the silhouette reads as a range, not a stamp.
function crestPath(pts, baseY) {
  return [...pts, [1064, baseY + 6], [-48, baseY + 6]];
}

// A lit face hangs off one peak: a torn polygon from the crest down
// to a spine that kinks twice before it reaches the foot of the slope.
function litFace(ctx, peak, left, foot, tone) {
  const [px, py] = peak;
  const spineTop = [px + 13, py + 34];
  const spineMid = [px + 30, py + 78];
  const spineLow = [px + 16, foot[1] - 26];
  poly(ctx, [left, peak, spineTop, spineMid, spineLow, foot], tone);
  seg(ctx, px + 2, py + 7, spineTop[0], spineTop[1], 2.2, 'rgba(255,199,141,0.55)');
  seg(ctx, spineTop[0], spineTop[1], spineMid[0], spineMid[1], 1.8, 'rgba(255,199,141,0.34)');
}

// Snow follows the ridge: a long torn ribbon over the crest with
// fingers reaching down the gullies, longer on the shaded side.
function ridgeSnow(ctx, peak, span, tone, shadeTone) {
  const [px, py] = peak;
  const reach = span * 0.76;
  const leftTip = [px - reach, py + reach * 0.5];
  const rightTip = [px + reach * 1.24, py + reach * 0.64];
  poly(ctx, [
    leftTip,
    [px - reach * 0.52, py + reach * 0.3],
    peak,
    [px + reach * 0.46, py + reach * 0.34],
    rightTip,
    [px + reach * 0.62, py + reach * 0.6],
    [px + reach * 0.4, py + reach * 0.9],
    [px + reach * 0.16, py + reach * 0.56],
    [px - reach * 0.08, py + reach * 0.82],
    [px - reach * 0.34, py + reach * 0.48],
  ], tone);
  poly(ctx, [
    peak,
    [px + reach * 0.46, py + reach * 0.34],
    rightTip,
    [px + reach * 0.62, py + reach * 0.6],
    [px + reach * 0.4, py + reach * 0.9],
    [px + reach * 0.16, py + reach * 0.56],
  ], shadeTone);
  seg(ctx, px - reach * 0.3, py + reach * 0.44, px - reach * 0.5, py + reach * 0.8,
    2.2, tone);
  seg(ctx, px + reach * 0.24, py + reach * 0.54, px + reach * 0.32, py + reach * 1.02,
    2.4, shadeTone);
}

// A rank of small pines where the near ridge meets the shore; heights
// wander so the tree line breathes instead of ruling a straight edge.
function treeLine(ctx, baseY, tone) {
  let x = -14;
  let step = 0;
  while (x < 1030) {
    const hgt = 17 + ((step * 29) % 15);
    const wid = 7 + ((step * 13) % 5);
    const footY = baseY + 4 + ((step * 7) % 5);
    if (step % 9 !== 4) {
      poly(ctx, [
        [x - wid, footY], [x - wid * 0.42, footY - hgt * 0.52],
        [x - wid * 0.62, footY - hgt * 0.5], [x, footY - hgt],
        [x + wid * 0.62, footY - hgt * 0.5], [x + wid * 0.42, footY - hgt * 0.52],
        [x + wid, footY],
      ], tone);
      seg(ctx, x, footY - hgt + 3, x - wid * 0.4, footY - hgt * 0.55,
        1.5, 'rgba(255,196,138,0.5)');
    }
    x += 21 + ((step * 11) % 9);
    step += 1;
  }
}

function range(ctx, baseY, crest, faces, snowPeaks, palette) {
  poly(ctx, crestPath(crest, baseY), palette.shade);
  for (const [peak, left, foot] of faces) litFace(ctx, peak, left, foot, palette.lit);
  for (const [peak, reach] of snowPeaks) {
    ridgeSnow(ctx, peak, reach, palette.snow, palette.snowShade);
  }
  poly(ctx, [[-48, baseY + 2], [1064, baseY + 2], [1064, baseY + 8], [-48, baseY + 8]],
    palette.shade);
}

export function drawMountains(ctx, horizon = 292) {
  // Far range: palest mauve, tallest crests, snow on every high peak.
  range(ctx, horizon - 6,
    [[-48, 238], [6, 196], [44, 214], [96, 158], [138, 188], [176, 176],
     [224, 122], [262, 164], [306, 150], [352, 188], [404, 138], [448, 172],
     [492, 160], [540, 114], [584, 156], [626, 146], [676, 184], [724, 132],
     [766, 168], [812, 156], [862, 120], [906, 162], [950, 150], [1002, 182],
     [1040, 206], [1064, 226]],
    [
      [[96, 158], [6, 196], [150, 286]],
      [[224, 122], [138, 188], [282, 286]],
      [[404, 138], [306, 150], [470, 286]],
      [[540, 114], [448, 172], [606, 286]],
      [[724, 132], [626, 146], [790, 286]],
      [[862, 120], [766, 168], [930, 286]],
    ],
    [[[96, 158], 30], [[224, 122], 38], [[404, 138], 33],
     [[540, 114], 40], [[724, 132], 34], [[862, 120], 37], [[1002, 182], 24]],
    { lit: '#8a639b', shade: '#5d4479', snow: 'rgba(253,241,238,0.97)',
      snowShade: 'rgba(196,204,238,0.9)' });
  // Middle range: deeper violet, overlapping feet hide the far base.
  range(ctx, horizon + 4,
    [[-48, 262], [-6, 224], [38, 240], [84, 196], [124, 228], [168, 210],
     [214, 172], [256, 214], [298, 198], [344, 234], [392, 186], [436, 220],
     [478, 204], [526, 164], [570, 208], [614, 194], [660, 230], [708, 180],
     [752, 216], [796, 200], [846, 168], [890, 212], [934, 196], [984, 228],
     [1024, 214], [1064, 244]],
    [
      [[84, 196], [-6, 224], [140, 296]],
      [[214, 172], [124, 228], [278, 296]],
      [[392, 186], [298, 198], [456, 296]],
      [[526, 164], [436, 220], [592, 296]],
      [[708, 180], [614, 194], [772, 296]],
      [[846, 168], [752, 216], [912, 296]],
    ],
    [[[214, 172], 27], [[526, 164], 30], [[846, 168], 28], [[84, 196], 21]],
    { lit: '#5b4078', shade: '#3a2a5c', snow: 'rgba(244,236,250,0.94)',
      snowShade: 'rgba(176,186,228,0.88)' });
  // Near range: darkest, low and broken, pines along its foot. The
  // board sits in front of it, so it frames without swallowing play.
  range(ctx, horizon + 14,
    [[-48, 288], [-10, 254], [30, 272], [72, 238], [112, 266], [156, 250],
     [202, 226], [244, 262], [286, 248], [332, 276], [378, 240], [420, 268],
     [464, 252], [512, 222], [556, 260], [600, 246], [646, 274], [694, 236],
     [738, 266], [782, 250], [828, 230], [872, 264], [916, 248], [964, 272],
     [1006, 254], [1064, 282]],
    [
      [[72, 238], [-10, 254], [128, 306]],
      [[202, 226], [112, 266], [266, 306]],
      [[378, 240], [286, 248], [442, 306]],
      [[512, 222], [420, 268], [578, 306]],
      [[694, 236], [600, 246], [758, 306]],
      [[828, 230], [738, 266], [894, 306]],
    ],
    [[[202, 226], 19], [[512, 222], 21], [[828, 230], 19]],
    { lit: '#3d2c5e', shade: '#271d47', snow: 'rgba(236,232,248,0.92)',
      snowShade: 'rgba(164,174,220,0.86)' });
  treeLine(ctx, horizon + 12, '#173d33');
}
