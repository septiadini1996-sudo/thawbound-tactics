// Perfect floating ice, drawn flat on the sea surface (Cio, 15 Dec 2026).
// The sheet stays level with the water: no hull, no strata, no shadow gap.
// Detail lives in the surface itself — frozen bubbles, inner veins, snow
// drift ridges, sunset glints — and in a natural broken edge where flat
// ice teeth and drifting shards meet the waves on every side.
import { COLS, ROWS, tileCenter, tileCorners } from '../engine/isometric-grid-math-for-the-lake.js';
import { boardOutline } from './board-sides-strata-and-icicles.js';

const hash = (a, b, c = 0) =>
  Math.abs(Math.sin(a * 91.7 + b * 157.3 + c * 43.9) * 24634.63) % 1;

function diamondPath(ctx, x, y, grow = 0) {
  const pts = tileCorners(x, y, grow);
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < 4; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  return pts;
}

function bubbleTrail(ctx, tile, lane) {
  const c = tileCenter(tile.x, tile.y);
  const seed = tile.crackSeed || tile.x * 17 + tile.y * 31;
  const ox = -30 + hash(seed, lane, 1) * 52;
  const oy = 12 - hash(seed, lane, 2) * 16;
  const lean = 0.55 + hash(seed, lane, 3) * 0.5;
  for (let i = 0; i < 7; i++) {
    const px = c.x + ox + i * 4.6 * lean + Math.sin(i * 1.4 + seed) * 1.6;
    const py = c.y + oy - i * 2.5;
    const r = 0.8 + i * 0.34 + hash(seed, i, lane) * 0.7;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(190,228,246,0.55)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px - r * 0.35, py - r * 0.4, Math.max(0.4, r * 0.3), 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fill();
  }
}

function innerVein(ctx, tile, lane) {
  const c = tileCenter(tile.x, tile.y);
  const seed = (tile.crackSeed || 7) + lane * 41;
  let px = c.x - 38 + hash(seed, 1) * 22;
  let py = c.y + 8 - hash(seed, 2) * 18;
  const weak = tile.ice < 58;
  ctx.strokeStyle = weak ? 'rgba(70,150,195,0.42)' : 'rgba(150,205,232,0.34)';
  ctx.lineWidth = weak ? 1.3 : 1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(px, py);
  for (let i = 0; i < 4; i++) {
    px += 13 + hash(seed, i, 3) * 12;
    py += (hash(seed, i, 4) - 0.62) * 11;
    ctx.lineTo(px, py);
    if (i === 1 || i === 2) {
      const bx = px + 7 + hash(seed, i, 5) * 9;
      const by = py + (i === 1 ? -6 : 5) + hash(seed, i, 6) * 4;
      ctx.moveTo(px, py);
      ctx.lineTo(bx, by);
      ctx.moveTo(px, py);
    }
  }
  ctx.stroke();
}

function driftRidge(ctx, tile, lane) {
  const c = tileCenter(tile.x, tile.y);
  const seed = (tile.crackSeed || 3) + lane * 67;
  const y = c.y - 10 + lane * 15 + hash(seed, 1) * 5;
  const x0 = c.x - 40 + hash(seed, 2) * 16;
  const x1 = c.x + 16 + hash(seed, 3) * 24;
  const lift = 3.5 + hash(seed, 4) * 3;
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(140,190,222,0.4)';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(x0, y + 2.4);
  ctx.quadraticCurveTo((x0 + x1) / 2, y - lift + 2.4, x1, y + 1.4);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x0, y);
  ctx.quadraticCurveTo((x0 + x1) / 2, y - lift, x1, y - 1);
  ctx.stroke();
}

function glint(ctx, x, y, s, alpha) {
  ctx.strokeStyle = `rgba(255,244,214,${alpha})`;
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x + s, y);
  ctx.moveTo(x, y - s * 0.62); ctx.lineTo(x, y + s * 0.62);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 1.1, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255,255,255,${alpha})`;
  ctx.fill();
}

export function drawIceSurface(ctx, tiles) {
  for (const tile of tiles) {
    if (tile.ice <= 0) continue;
    const c = tileCenter(tile.x, tile.y);
    const seed = tile.crackSeed || tile.x * 13 + tile.y * 29;
    ctx.save();
    diamondPath(ctx, tile.x, tile.y, -1);
    ctx.clip();
    // Glassy depth: clear blue heart under the snow skin, deeper when weak.
    const depth = ctx.createRadialGradient(c.x, c.y, 4, c.x, c.y, 56);
    const strong = tile.ice < 58 ? 0.34 : 0.18;
    depth.addColorStop(0, `rgba(96,178,222,${strong})`);
    depth.addColorStop(0.62, `rgba(140,205,238,${strong * 0.45})`);
    depth.addColorStop(1, 'rgba(190,228,248,0)');
    ctx.fillStyle = depth;
    ctx.fillRect(c.x - 56, c.y - 30, 112, 60);
    // Sunset sheen sweeping diagonally across the sheet.
    const sheenX = c.x - 34 + hash(seed, 8) * 40;
    ctx.strokeStyle = 'rgba(255,196,128,0.20)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sheenX, c.y + 13);
    ctx.lineTo(sheenX + 34, c.y - 12);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(sheenX + 3, c.y + 12);
    ctx.lineTo(sheenX + 35, c.y - 11);
    ctx.stroke();
    bubbleTrail(ctx, tile, 0);
    bubbleTrail(ctx, tile, 1);
    innerVein(ctx, tile, 0);
    if (tile.ice < 72) innerVein(ctx, tile, 1);
    driftRidge(ctx, tile, 0);
    driftRidge(ctx, tile, 1);
    for (let i = 0; i < 3; i++) {
      const gx = c.x - 36 + hash(seed, i, 11) * 72;
      const gy = c.y - 14 + hash(seed, i, 12) * 26;
      glint(ctx, gx, gy, 2.6 + hash(seed, i, 13) * 2.4, 0.55 + hash(seed, i, 14) * 0.4);
    }
    ctx.restore();
  }
}

function edgeTooth(ctx, a, b, centre, seed) {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  let nx = mx - centre.x, ny = my - centre.y;
  const len = Math.hypot(nx, ny) || 1;
  nx /= len; ny /= len;
  const reach = 5 + hash(seed, 1) * 11;
  const skew = (hash(seed, 2) - 0.5) * 18;
  const tip = [mx + nx * reach - ny * skew * 0.4, my + ny * reach + nx * skew * 0.4];
  const baseA = [a.x + (b.x - a.x) * 0.14, a.y + (b.y - a.y) * 0.14];
  const baseB = [a.x + (b.x - a.x) * 0.86, a.y + (b.y - a.y) * 0.86];
  ctx.beginPath();
  ctx.moveTo(baseA[0], baseA[1]);
  ctx.lineTo(tip[0], tip[1]);
  ctx.lineTo(baseB[0], baseB[1]);
  ctx.closePath();
  ctx.fillStyle = hash(seed, 3) > 0.5 ? '#e6f4fa' : '#d3eaf5';
  ctx.fill();
  ctx.strokeStyle = 'rgba(140,195,226,0.75)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(mx, my);
  ctx.lineTo(tip[0], tip[1]);
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.stroke();
  // Foam kisses the tip where the tooth meets open water.
  ctx.beginPath();
  ctx.ellipse(tip[0] + nx * 3, tip[1] + ny * 3, 5.5, 2.2, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(235,250,253,0.8)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
}

export function drawFloeEdge(ctx) {
  const { top, right, bottom, left } = boardOutline();
  const centre = { x: (top.x + bottom.x) / 2, y: (top.y + bottom.y) / 2 };
  const sides = [
    [top, right, COLS], [right, bottom, ROWS],
    [bottom, left, COLS], [left, top, ROWS],
  ];
  let seed = 11;
  for (const [a, b, steps] of sides) {
    for (let i = 0; i < steps; i++) {
      const p0 = { x: a.x + (b.x - a.x) * i / steps, y: a.y + (b.y - a.y) * i / steps };
      const p1 = { x: a.x + (b.x - a.x) * (i + 1) / steps, y: a.y + (b.y - a.y) * (i + 1) / steps };
      if (hash(seed, 9) > 0.16) edgeTooth(ctx, p0, p1, centre, seed);
      seed += 7;
    }
  }
}

function shard(ctx, x, y, s, seed, time) {
  const bob = Math.sin(time * 1.25 + seed * 2.1) * (1.2 + s * 0.05);
  const sway = Math.cos(time * 0.7 + seed * 1.7) * 2.4;
  const px = x + sway, py = y + bob;
  const pts = [];
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2 + hash(seed, i) * 0.4;
    const r = s * (0.62 + hash(seed, i, 2) * 0.5);
    pts.push([px + Math.cos(a) * r, py + Math.sin(a) * r * 0.42]);
  }
  ctx.beginPath();
  ctx.ellipse(px, py + s * 0.34, s * 1.12, s * 0.3, 0, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(220,245,252,${0.34 + 0.18 * Math.sin(time * 1.6 + seed)})`;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  const face = ctx.createLinearGradient(px - s, py - s * 0.4, px + s, py + s * 0.4);
  face.addColorStop(0, '#f4fbfe');
  face.addColorStop(0.55, '#dceef8');
  face.addColorStop(1, '#a9d2ea');
  ctx.fillStyle = face;
  ctx.fill();
  ctx.strokeStyle = 'rgba(110,175,215,0.8)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(px - s * 0.55, py + s * 0.08);
  ctx.lineTo(px - s * 0.05, py - s * 0.26);
  ctx.lineTo(px + s * 0.6, py - s * 0.02);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(px - s * 0.05, py - s * 0.26);
  ctx.lineTo(px + s * 0.12, py + s * 0.24);
  ctx.strokeStyle = 'rgba(130,190,226,0.65)';
  ctx.stroke();
  if (s > 15) glint(ctx, px - s * 0.3, py - s * 0.14, 3, 0.8);
}

export function drawFloatingShards(ctx, time = 0) {
  // Broken pieces that calved off the sheet drift around it, flat on the
  // same water, nearer pieces larger and lower in the frame.
  const spots = [
    [42, 196, 13], [96, 168, 9], [688, 176, 11], [742, 238, 15],
    [30, 318, 17], [736, 356, 12], [58, 452, 20], [706, 470, 18],
    [168, 506, 14], [330, 514, 11], [512, 508, 16], [640, 500, 10],
    [128, 196, 7], [620, 162, 8], [24, 402, 10], [748, 428, 9],
  ];
  spots.forEach(([x, y, s], i) => shard(ctx, x, y, s, i * 3 + 5, time));
}
