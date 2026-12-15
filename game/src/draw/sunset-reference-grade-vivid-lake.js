// Vivid sunset grade toward Cio's reference frame (15 Dec 2026): purple to
// orange sky, snow mountains, a lit cabin, clear blue reflective water,
// glass blue-white ice and navy panels trimmed in gold. The board itself
// stays a flat sheet level with the sea; only colour and light deepen.
import { tileCorners, tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';

const HORIZON = 164;
const SUN_X = 330;
const SUN_Y = 140;

function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function ell(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function dash(ctx, x, y, len, width, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - len / 2, y);
  ctx.lineTo(x + len / 2, y);
  ctx.stroke();
}

function vividSky(ctx, w) {
  const g = ctx.createLinearGradient(0, 0, 0, HORIZON + 6);
  g.addColorStop(0, '#241463');
  g.addColorStop(0.3, '#6d2a8f');
  g.addColorStop(0.55, '#c23a7d');
  g.addColorStop(0.78, '#f2665c');
  g.addColorStop(0.94, '#ff9a3c');
  g.addColorStop(1, '#ffc65c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, HORIZON + 6);
  const glow = ctx.createRadialGradient(SUN_X, SUN_Y, 4, SUN_X, SUN_Y, 330);
  glow.addColorStop(0, 'rgba(255,240,190,0.98)');
  glow.addColorStop(0.16, 'rgba(255,190,96,0.72)');
  glow.addColorStop(0.42, 'rgba(244,110,110,0.3)');
  glow.addColorStop(1, 'rgba(160,60,160,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, HORIZON + 40);
  ell(ctx, SUN_X, SUN_Y, 27, 27, '#ffe9a8');
  ell(ctx, SUN_X, SUN_Y, 20, 20, '#fff7d6');
  for (let i = 0; i < 12; i++) {
    const cy = 30 + i * 12.5;
    const cx = (i * 263 + 70) % (w + 240) - 120;
    const cw = 90 + (i % 4) * 46;
    ell(ctx, cx, cy, cw, 7 + (i % 3) * 2.4,
      i < 5 ? 'rgba(66,36,120,0.5)' : 'rgba(150,52,116,0.44)');
    ell(ctx, cx - 8, cy + 5, cw * 0.78, 3.6, 'rgba(255,150,120,0.55)');
    ell(ctx, cx + cw * 0.34, cy + 3, cw * 0.4, 3, 'rgba(255,196,130,0.5)');
  }
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 54; i++) {
    ctx.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(i * 2.37));
    ctx.fillRect((i * 181 + 29) % w, (i * 47 + 7) % 96, 2, 2);
  }
  ctx.globalAlpha = 1;
}

function snowCap(ctx, px, py, span) {
  poly(ctx, [[px - span, py + span * 0.72], [px - span * 0.42, py + span * 0.36],
    [px, py], [px + span * 0.48, py + span * 0.4], [px + span * 1.12, py + span * 0.8],
    [px + span * 0.52, py + span * 0.72], [px + span * 0.18, py + span * 1.02],
    [px - span * 0.18, py + span * 0.76], [px - span * 0.56, py + span * 0.96]],
  '#fdf3f4');
  poly(ctx, [[px, py], [px + span * 0.48, py + span * 0.4],
    [px + span * 1.12, py + span * 0.8], [px + span * 0.52, py + span * 0.72],
    [px + span * 0.18, py + span * 1.02]], 'rgba(196,178,240,0.95)');
  dash(ctx, px - span * 0.3, py + span * 0.5, span * 0.7, 2, 'rgba(255,170,150,0.65)');
}

function vividRange(ctx, baseY, crest, lit, shade, span) {
  poly(ctx, [...crest, [1064, baseY], [-48, baseY]], shade);
  for (let i = 1; i < crest.length - 1; i += 2) {
    const [px, py] = crest[i];
    poly(ctx, [crest[i - 1], crest[i], [px + 16, py + 34], [px + 34, baseY],
      crest[i + 1]], lit);
    dash(ctx, px - 14, py + 26, 30, 2.2, 'rgba(255,176,130,0.55)');
    snowCap(ctx, px, py, span + (i % 3) * 4);
  }
}

function vividPine(ctx, x, y, s) {
  ell(ctx, x + 8 * s, y + 3 * s, 30 * s, 6 * s, 'rgba(10,40,90,0.4)');
  ctx.fillStyle = '#4a2c16';
  ctx.fillRect(x - 3.4 * s, y - 14 * s, 6.8 * s, 16 * s);
  for (const [wid, dy] of [[38, 0], [30, -27], [21, -52], [13, -75], [6, -94]]) {
    poly(ctx, [[x - wid * s, y + dy * s], [x, y + (dy - 34) * s],
      [x + wid * s, y + dy * s], [x + wid * 0.46 * s, y + (dy + 5) * s],
      [x, y + (dy + 2) * s], [x - wid * 0.46 * s, y + (dy + 5) * s]], '#12784f');
    poly(ctx, [[x, y + (dy - 34) * s], [x + wid * s, y + dy * s],
      [x + wid * 0.46 * s, y + (dy + 5) * s], [x, y + (dy + 2) * s]], '#0a4f3c');
    poly(ctx, [[x - wid * 0.5 * s, y + (dy - 16) * s], [x, y + (dy - 34) * s],
      [x + wid * 0.38 * s, y + (dy - 18) * s], [x, y + (dy - 23) * s]],
    'rgba(250,252,255,0.92)');
    dash(ctx, x - wid * 0.55 * s, y + (dy - 7) * s, wid * 0.6 * s, 2.2 * s,
      'rgba(255,176,110,0.6)');
  }
}

function litCabin(ctx, x, y, s) {
  const glow = ctx.createRadialGradient(x, y - 34 * s, 4, x, y - 34 * s, 92 * s);
  glow.addColorStop(0, 'rgba(255,196,96,0.55)');
  glow.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 96 * s, y - 130 * s, 192 * s, 150 * s);
  ell(ctx, x, y + 4 * s, 62 * s, 9 * s, 'rgba(16,52,104,0.45)');
  ctx.fillStyle = '#7a4a22';
  ctx.fillRect(x - 48 * s, y - 54 * s, 96 * s, 54 * s);
  for (let i = 0; i < 5; i++) {
    dash(ctx, x, y - (10 + i * 10) * s, 96 * s, 2.4 * s, 'rgba(52,30,12,0.62)');
  }
  poly(ctx, [[x + 30 * s, y - 54 * s], [x + 48 * s, y - 54 * s],
    [x + 48 * s, y], [x + 30 * s, y]], '#5d3719');
  poly(ctx, [[x - 60 * s, y - 52 * s], [x, y - 96 * s], [x + 60 * s, y - 52 * s]],
    '#472a14');
  poly(ctx, [[x - 60 * s, y - 52 * s], [x, y - 96 * s], [x + 12 * s, y - 52 * s]],
    '#fbf6fb');
  poly(ctx, [[x, y - 96 * s], [x + 60 * s, y - 52 * s], [x + 12 * s, y - 52 * s]],
    '#d9e6f8');
  ctx.fillStyle = '#5d4a3a';
  ctx.fillRect(x + 27 * s, y - 94 * s, 13 * s, 27 * s);
  for (let i = 0; i < 3; i++) {
    ell(ctx, x + (35 + i * 8) * s, y - (104 + i * 14) * s,
      (6 + i * 3) * s, (4 + i * 2) * s, 'rgba(248,240,250,0.55)');
  }
  for (const wx of [-36, 12]) {
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(x + wx * s, y - 42 * s, 22 * s, 22 * s);
    ctx.strokeStyle = '#3a2410';
    ctx.lineWidth = 2.6 * s;
    ctx.strokeRect(x + wx * s, y - 42 * s, 22 * s, 22 * s);
    dash(ctx, x + (wx + 11) * s, y - 31 * s, 22 * s, 2 * s, '#3a2410');
  }
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(x - 8 * s, y - 40 * s, 17 * s, 40 * s);
}

function vividWater(ctx, w, h) {
  const g = ctx.createLinearGradient(0, HORIZON, 0, h);
  g.addColorStop(0, '#2a8fd0');
  g.addColorStop(0.24, '#1173bc');
  g.addColorStop(0.58, '#08579e');
  g.addColorStop(1, '#04306e');
  ctx.fillStyle = g;
  ctx.fillRect(0, HORIZON, w, h - HORIZON);
  ell(ctx, SUN_X, HORIZON + 8, 250, 13, 'rgba(255,176,92,0.5)');
  for (let i = 0; i < 34; i++) {
    const yy = HORIZON + 14 + i * 13.5;
    const spread = 14 + i * 6.4;
    const xx = SUN_X + Math.sin(i * 1.93) * spread * 0.42;
    dash(ctx, xx, yy, 26 + (i % 5) * 13 + i * 0.7, 3.2 - i * 0.04,
      `rgba(255,${176 + (i % 4) * 14},92,${0.72 - i * 0.016})`);
    if (i % 2 === 0) {
      dash(ctx, xx - spread, yy + 5, 30 + (i % 3) * 14, 2,
        'rgba(255,150,150,0.34)');
      dash(ctx, xx + spread, yy + 5, 30 + (i % 4) * 11, 2,
        'rgba(140,220,255,0.4)');
    }
  }
  for (let i = 0; i < 16; i++) {
    const yy = HORIZON + 18 + i * 15;
    dash(ctx, 58 + Math.sin(i * 2.2) * 16, yy, 34 - i * 0.8, 2.6,
      `rgba(255,190,96,${0.62 - i * 0.03})`);
  }
  for (let i = 0; i < 26; i++) {
    const yy = HORIZON + 30 + i * 17;
    dash(ctx, 96 + Math.sin(i * 1.7) * 34, yy, 44 + (i % 4) * 16, 2.6,
      `rgba(255,${150 + (i % 3) * 26},140,${0.4 - i * 0.008})`);
    dash(ctx, 700 + Math.cos(i * 1.9) * 30, yy + 8, 40 + (i % 3) * 18, 2.6,
      `rgba(150,225,255,${0.44 - i * 0.008})`);
  }
  for (let i = 0; i < 130; i++) {
    const fx = (i * 173 + 41) % w;
    const fy = HORIZON + 16 + ((i * 89) % 440);
    dash(ctx, fx, fy, 12 + (i % 4) * 10, 1.8,
      i % 3 ? 'rgba(150,226,255,0.42)' : 'rgba(255,255,255,0.55)');
  }
  for (let i = 0; i < 20; i++) {
    const fx = (i * 227 + 30) % w;
    const fy = HORIZON + 40 + ((i * 97) % 400);
    const fw = 15 + (i % 4) * 10;
    poly(ctx, [[fx - fw, fy], [fx - fw * 0.4, fy - fw * 0.34],
      [fx + fw * 0.62, fy - fw * 0.27], [fx + fw, fy + 2],
      [fx + fw * 0.3, fy + fw * 0.36], [fx - fw * 0.6, fy + fw * 0.32]],
    'rgba(70,150,220,0.92)');
    poly(ctx, [[fx - fw, fy], [fx - fw * 0.4, fy - fw * 0.34],
      [fx + fw * 0.62, fy - fw * 0.27], [fx + fw * 0.2, fy + fw * 0.1],
      [fx - fw * 0.5, fy + fw * 0.12]], 'rgba(240,250,255,0.97)');
    dash(ctx, fx, fy + fw * 0.42, fw * 1.7, 2, 'rgba(190,240,255,0.55)');
  }
}

export function drawReferenceBackdrop(ctx, w, h, props = true) {
  vividSky(ctx, w);
  vividRange(ctx, HORIZON - 12,
    [[-48, 130], [44, 96], [124, 124], [204, 84], [282, 118], [356, 94],
      [432, 122], [510, 82], [586, 118], [660, 92], [736, 122], [812, 88],
      [888, 120], [964, 98], [1064, 128]],
    '#8a6fc4', '#5b4a9e', 17);
  vividRange(ctx, HORIZON,
    [[-48, 142], [30, 108], [110, 134], [188, 96], [266, 132], [344, 106],
      [422, 134], [500, 94], [578, 130], [654, 104], [732, 134], [810, 98],
      [886, 132], [962, 108], [1064, 140]],
    '#5f4da8', '#372a72', 15);
  // The sun itself sits behind the ranges: its disc is painted in
  // vividSky before the mountains, so the ridges occlude it. Only its
  // light spreads over the sky and ridge line here -- no sun circle is
  // ever drawn in front of the mountains.
  const sunGlow = ctx.createRadialGradient(SUN_X, SUN_Y, 30, SUN_X, SUN_Y, 300);
  sunGlow.addColorStop(0, 'rgba(255,214,140,0.30)');
  sunGlow.addColorStop(0.45, 'rgba(255,164,96,0.16)');
  sunGlow.addColorStop(1, 'rgba(255,140,110,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(SUN_X - 310, 0, 620, HORIZON + 30);
  poly(ctx, [[-48, HORIZON], [1064, HORIZON], [1064, HORIZON + 15],
    [-48, HORIZON + 15]], '#eef6fd');
  poly(ctx, [[-48, HORIZON + 12], [1064, HORIZON + 12],
    [1064, HORIZON + 17], [-48, HORIZON + 17]], 'rgba(160,214,246,0.9)');
  vividWater(ctx, w, h);
  const shoreY = HORIZON + 14;
  vividPine(ctx, 118, shoreY, 0.46);
  vividPine(ctx, 156, shoreY, 0.36);
  vividPine(ctx, 646, shoreY, 0.42);
  vividPine(ctx, 692, shoreY, 0.34);
  vividPine(ctx, 736, shoreY, 0.48);
  vividPine(ctx, 20, shoreY, 0.4);
  if (props) litCabin(ctx, 60, shoreY, 0.62);
}

export function drawReferenceIceTint(ctx, tiles) {
  for (const tile of tiles) {
    if (tile.ice <= 0) continue;
    const pts = tileCorners(tile.x, tile.y);
    const c = tileCenter(tile.x, tile.y);
    const weak = tile.ice < 58;
    const g = ctx.createLinearGradient(pts[3].x, pts[0].y, pts[1].x, pts[2].y);
    g.addColorStop(0, weak ? 'rgba(90,195,250,0.46)' : 'rgba(140,216,252,0.32)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.08)');
    g.addColorStop(1, weak ? 'rgba(26,124,222,0.52)' : 'rgba(64,166,242,0.38)');
    poly(ctx, pts.map((p) => [p.x, p.y]), g);
    ell(ctx, c.x - 14, c.y - 9, 30, 9, 'rgba(255,255,255,0.5)');
    ell(ctx, c.x + 18, c.y + 11, 34, 10, 'rgba(70,170,240,0.22)');
    dash(ctx, c.x - 8, c.y - 13, 44, 2, 'rgba(255,255,255,0.75)');
    ctx.strokeStyle = weak ? 'rgba(80,200,255,0.75)' : 'rgba(140,220,255,0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pts[3].x, pts[3].y);
    ctx.lineTo(pts[0].x, pts[0].y);
    ctx.lineTo(pts[1].x, pts[1].y);
    ctx.stroke();
  }
}
