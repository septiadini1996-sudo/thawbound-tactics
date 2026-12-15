// Thick fractured ice slab, after Cio's reference frame (15 Dec 2026).
// Only the board changes: a real floating plate with visible thickness,
// separated facets, broken chunks, tight water contact, and cracks that
// split one plate from the next instead of sitting on a flat sheet.
import { COLS, ROWS, tileCenter, tileCorners } from '../engine/isometric-grid-math-for-the-lake.js';
import { boardOutline } from './board-sides-strata-and-icicles.js';

export const ICE_SLAB_THICKNESS = 23;

const hash = (a, b = 0, c = 0) =>
  Math.abs(Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453) % 1;

function path(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
}

function fillPath(ctx, pts, style, stroke, width = 1) {
  path(ctx, pts);
  ctx.fillStyle = style;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function line(ctx, a, b, style, width) {
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.strokeStyle = style;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function tileAt(tiles, x, y) {
  return tiles.find((tile) => tile.x === x && tile.y === y);
}

function slabDepth(tile, lane) {
  const seed = (tile?.crackSeed || 19) + lane * 37;
  const weak = tile && tile.ice < 58 ? -4 : 0;
  return ICE_SLAB_THICKNESS + weak + hash(seed, lane) * 6 - 2;
}

function sideSegment(ctx, a, b, tile, lane, warm) {
  const depthA = slabDepth(tile, lane);
  const depthB = slabDepth(tile, lane + 1);
  const seed = (tile?.crackSeed || 23) + lane * 53;
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const notch = tile && tile.ice < 48 ? 5 + hash(seed, 4) * 5 : hash(seed, 4) * 2;
  const lowerMid = [mid[0] + (hash(seed, 5) - 0.5) * 8,
    mid[1] + (depthA + depthB) / 2 - notch];
  const pts = [a, b, [b[0], b[1] + depthB], lowerMid, [a[0], a[1] + depthA]];
  const face = ctx.createLinearGradient(a[0], a[1], a[0], a[1] + ICE_SLAB_THICKNESS + 6);
  face.addColorStop(0, warm ? '#dff3fb' : '#c9e9f7');
  face.addColorStop(0.28, warm ? '#9fd2ec' : '#82bfe4');
  face.addColorStop(0.72, '#4f9fd2');
  face.addColorStop(1, '#176b9d');
  fillPath(ctx, pts, face, 'rgba(16,82,124,0.72)', 1.2);

  // Cut-glass facets down the exposed thickness of the plate.
  for (let i = 1; i <= 3; i++) {
    const t = i / 4 + (hash(seed, i) - 0.5) * 0.08;
    const top = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const bottom = [top[0] + (hash(seed, i, 2) - 0.5) * 7,
      top[1] + depthA + (depthB - depthA) * t - (i === 2 ? notch * 0.45 : 0)];
    line(ctx, top, bottom, i % 2 ? 'rgba(255,255,255,0.72)' : 'rgba(20,96,142,0.5)', 1.15);
    const glintY = top[1] + 5 + hash(seed, i, 3) * 8;
    line(ctx, [top[0] - 4, glintY], [top[0] + 5, glintY - 2],
      'rgba(224,248,255,0.82)', 1.5);
  }

  // Two strata lines prove this is one thick plate, not a paper rim.
  for (const t of [0.38, 0.68]) {
    line(ctx,
      [a[0] + 2, a[1] + depthA * t],
      [b[0] - 2, b[1] + depthB * t],
      t < 0.5 ? 'rgba(238,250,255,0.55)' : 'rgba(21,105,155,0.42)', 1.25);
  }

  // The lower lip disappears straight into glowing contact water.
  line(ctx, [a[0], a[1] + depthA + 1], [b[0], b[1] + depthB + 1],
    'rgba(92,225,246,0.9)', 2.4);
  line(ctx, [a[0] - 2, a[1] + depthA + 4], [b[0] + 2, b[1] + depthB + 4],
    'rgba(235,252,255,0.62)', 1.5);
}

function drawSlabSides(ctx, tiles) {
  const { right, bottom, left } = boardOutline();

  // Tight dark contact water: the slab sits in the lake, never above it.
  fillPath(ctx, [
    [right.x + 8, right.y + 18], [bottom.x + 5, bottom.y + 31],
    [left.x - 8, left.y + 18], [bottom.x, bottom.y + 8],
  ], 'rgba(2,48,82,0.34)');

  // South-east face, one exposed plate segment per tile.
  for (let y = 0; y < ROWS; y++) {
    const tile = tileAt(tiles, COLS - 1, y);
    const corners = tileCorners(COLS - 1, y);
    sideSegment(ctx, [corners[1].x, corners[1].y],
      [corners[2].x, corners[2].y], tile, y, false);
  }
  // South-west face catches more sunset on its cut edge.
  for (let x = COLS - 1; x >= 0; x--) {
    const tile = tileAt(tiles, x, ROWS - 1);
    const corners = tileCorners(x, ROWS - 1);
    sideSegment(ctx, [corners[2].x, corners[2].y],
      [corners[3].x, corners[3].y], tile, x + 9, true);
  }
}

function insetDiamond(tile, amount) {
  const c = tileCenter(tile.x, tile.y);
  return tileCorners(tile.x, tile.y).map((p) => [
    c.x + (p.x - c.x) * amount,
    c.y + (p.y - c.y) * amount,
  ]);
}

function plateFacet(ctx, tile) {
  if (tile.ice <= 0) return;
  const c = tileCenter(tile.x, tile.y);
  const seed = tile.crackSeed || tile.x * 29 + tile.y * 43;
  const pts = insetDiamond(tile, 0.955).map(([x, y], i) => [
    x + (hash(seed, i, 21) - 0.5) * 7,
    y + (hash(seed, i, 22) - 0.5) * 4,
  ]);
  const face = ctx.createLinearGradient(pts[3][0], pts[0][1], pts[1][0], pts[2][1]);
  const weak = tile.ice < 58;
  face.addColorStop(0, weak ? 'rgba(205,238,252,0.62)' : 'rgba(255,248,230,0.5)');
  face.addColorStop(0.48, weak ? 'rgba(112,196,235,0.42)' : 'rgba(174,224,247,0.36)');
  face.addColorStop(1, weak ? 'rgba(45,145,205,0.46)' : 'rgba(91,181,229,0.4)');
  fillPath(ctx, pts, face);

  // Broad triangular facets, like separate plates catching one sunset.
  const split = [c.x + (hash(seed, 1) - 0.5) * 24, c.y + (hash(seed, 2) - 0.5) * 10];
  fillPath(ctx, [pts[0], pts[1], split], 'rgba(255,255,255,0.3)');
  fillPath(ctx, [pts[1], pts[2], split], 'rgba(54,156,214,0.3)');
  fillPath(ctx, [pts[2], pts[3], split], 'rgba(255,205,145,0.22)');
  fillPath(ctx, [pts[3], pts[0], split], 'rgba(139,213,244,0.3)');
  line(ctx, pts[3], pts[0], 'rgba(255,255,255,0.96)', 2.5);
  line(ctx, pts[0], pts[1], 'rgba(255,255,255,0.88)', 2.2);
  line(ctx, pts[1], pts[2], 'rgba(44,132,184,0.72)', 2.3);
  line(ctx, pts[2], pts[3], 'rgba(28,105,158,0.78)', 2.5);
  line(ctx, split, pts[1], 'rgba(255,255,255,0.48)', 1.1);
  line(ctx, split, pts[3], 'rgba(91,169,214,0.42)', 1.1);
}

function seamBetween(ctx, tile, other, edge) {
  if (!other || tile.ice <= 0 || other.ice <= 0) return;
  const corners = tileCorners(tile.x, tile.y);
  const a = corners[edge];
  const b = corners[(edge + 1) % 4];
  const weakest = Math.min(tile.ice, other.ice);
  const width = weakest < 45 ? 5.6 : weakest < 62 ? 4.1 : 2.7;
  const seed = (tile.crackSeed || 17) + edge * 71;
  const mid = [(a.x + b.x) / 2 + (hash(seed, 1) - 0.5) * 9,
    (a.y + b.y) / 2 + (hash(seed, 2) - 0.5) * 5];
  line(ctx, [a.x, a.y], mid, 'rgba(6,68,112,0.84)', width);
  line(ctx, mid, [b.x, b.y], 'rgba(6,68,112,0.84)', width);
  line(ctx, [a.x, a.y - 1.5], [mid[0], mid[1] - 1.5], 'rgba(232,250,255,0.8)', 1.2);
  line(ctx, [mid[0], mid[1] - 1.5], [b.x, b.y - 1.5], 'rgba(232,250,255,0.8)', 1.2);
  if (weakest < 58) {
    line(ctx, [a.x, a.y + 2], [mid[0], mid[1] + 2], 'rgba(73,205,238,0.62)', 1.3);
    line(ctx, [mid[0], mid[1] + 2], [b.x, b.y + 2], 'rgba(73,205,238,0.62)', 1.3);
  }
}

function drawPlateSeams(ctx, tiles) {
  for (const tile of tiles) {
    // East and south neighbours only, so every shared seam is drawn once.
    seamBetween(ctx, tile, tileAt(tiles, tile.x + 1, tile.y), 1);
    seamBetween(ctx, tile, tileAt(tiles, tile.x, tile.y + 1), 2);
  }
}

function splitCrack(ctx, tile) {
  if (tile.ice <= 0 || tile.ice >= 74) return;
  const c = tileCenter(tile.x, tile.y);
  const seed = tile.crackSeed || 31;
  const angle = hash(seed, 7) * Math.PI;
  const dx = Math.cos(angle), dy = Math.sin(angle) * 0.48;
  const points = [];
  for (let i = 0; i <= 5; i++) {
    const t = -1 + i * 0.4;
    const bend = (hash(seed, i, 8) - 0.5) * 9;
    points.push([
      c.x + dx * 43 * t - dy * bend,
      c.y + dy * 43 * t + dx * bend * 0.45,
    ]);
  }
  const severity = tile.ice < 38 ? 3 : tile.ice < 55 ? 2 : 1;

  // A dark water gap opens between the two halves of the plate.
  for (let i = 0; i < points.length - 1; i++) {
    line(ctx, points[i], points[i + 1], 'rgba(255,255,255,0.96)', 5 + severity * 1.7);
    line(ctx, points[i], points[i + 1], severity === 3 ? '#063d66' : '#0d5b88',
      2.4 + severity * 1.25);
    line(ctx, [points[i][0], points[i][1] - 2.6],
      [points[i + 1][0], points[i + 1][1] - 2.6],
      'rgba(170,232,250,0.78)', 1.1);
  }

  // Lifted splinters along the split show the plates pulling apart.
  for (let i = 0; i < 2 + severity; i++) {
    const p = points[1 + (i % 4)];
    const side = i % 2 ? 1 : -1;
    const tip = [p[0] + side * (7 + hash(seed, i, 9) * 8),
      p[1] - 7 - severity * 2 - hash(seed, i, 10) * 5];
    fillPath(ctx, [[p[0] - 8, p[1] + 3], tip, [p[0] + 9, p[1] + 4]],
      i % 2 ? '#eaf7fd' : '#bfe4f5', 'rgba(24,96,142,0.78)', 1.1);
    line(ctx, tip, [p[0] + 2, p[1] + 3], 'rgba(255,255,255,0.9)', 1);
  }
}

function brokenChunk(ctx, x, y, size, seed) {
  const top = [
    [x - size, y], [x - size * 0.35, y - size * 0.42],
    [x + size * 0.55, y - size * 0.34], [x + size, y + size * 0.08],
    [x + size * 0.25, y + size * 0.42], [x - size * 0.58, y + size * 0.36],
  ];
  const depth = 7 + hash(seed, 1) * 6;
  const lower = top.slice(2).map(([px, py]) => [px, py + depth]);
  fillPath(ctx, [...top.slice(2), ...lower.reverse()],
    '#69b7dd', 'rgba(14,84,128,0.72)', 1.1);
  const face = ctx.createLinearGradient(x - size, y - size * 0.4, x + size, y + size * 0.4);
  face.addColorStop(0, '#ffffff');
  face.addColorStop(0.55, '#dff2fb');
  face.addColorStop(1, '#a9d8ef');
  fillPath(ctx, top, face, 'rgba(71,151,199,0.82)', 1.2);
  line(ctx, top[1], [x + size * 0.08, y + size * 0.05], 'rgba(255,255,255,0.95)', 1.4);
  line(ctx, [x + size * 0.08, y + size * 0.05], top[4], 'rgba(74,158,207,0.62)', 1.1);
  ctx.beginPath();
  ctx.ellipse(x, y + size * 0.48 + depth * 0.45, size * 1.12, size * 0.2, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(221,249,255,0.72)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function drawBrokenChunks(ctx) {
  const { right, bottom, left } = boardOutline();
  const chunks = [
    [left.x - 34, left.y + 42, 25], [left.x + 58, bottom.y + 34, 19],
    [bottom.x - 118, bottom.y + 43, 23], [bottom.x + 92, bottom.y + 38, 18],
    [right.x + 30, right.y + 58, 24], [right.x - 42, bottom.y + 28, 15],
    [left.x - 18, left.y - 28, 14], [right.x + 18, right.y - 24, 13],
  ];
  chunks.forEach(([x, y, size], i) => brokenChunk(ctx, x, y, size, i * 17 + 5));
}

export function drawThickIceSlab(ctx, tiles) {
  drawSlabSides(ctx, tiles);
  for (const tile of tiles) plateFacet(ctx, tile);
  drawPlateSeams(ctx, tiles);
  for (const tile of tiles) splitCrack(ctx, tile);
  drawBrokenChunks(ctx);
}
