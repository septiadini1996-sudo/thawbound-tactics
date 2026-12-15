// Material finish under one low sun.
import { tileCenter, tileCorners } from '../engine/isometric-grid-math-for-the-lake.js';
import { ell, seg, poly } from './unit-body-coat-belt-and-boots.js';
const hash = (a, b, c = 0) => Math.abs(Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453) % 1;
export function finishBoard(ctx, tiles) {
  // Broad soft light; calm at thumbnail size.
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  for (const tile of tiles) {
    const c = tileCenter(tile.x, tile.y), deep = tile.ice < 55;
    ell(ctx, c.x + 8, c.y + 8, 42, 18,
      deep ? 'rgba(70,140,180,0.22)' : 'rgba(140,190,218,0.16)');
    ell(ctx, c.x - 16, c.y - 6, 27, 10, 'rgba(255,255,255,0.30)');
  }
  ctx.restore();
  for (const tile of tiles) {
    const c = tileCenter(tile.x, tile.y);
    const sway = (hash(tile.x, tile.y, 3) - 0.5) * 18;
    ell(ctx, c.x + sway, c.y + 15, 38, 9, 'rgba(120,175,215,0.20)');
    ell(ctx, c.x + sway - 4, c.y + 11, 34, 8, 'rgba(255,255,255,0.55)');
    seg(ctx, c.x - 30 + sway, c.y - 8, c.x + 8 + sway, c.y - 15, 3,
      'rgba(255,214,150,0.30)');
    for (let i = 0; i < 3; i++) {
      const px = c.x - 28 + ((tile.x * 37 + tile.y * 17 + i * 29) % 56);
      const py = c.y - 12 + ((tile.x * 11 + i * 13) % 24);
      seg(ctx, px - 3, py, px + 3, py, 1.3, 'rgba(255,255,255,0.95)');
      seg(ctx, px, py - 2, px, py + 2, 1.3, 'rgba(255,240,205,0.9)');
    }
  }
  const warm = ctx.createLinearGradient(40, 90, 760, 520);
  warm.addColorStop(0, 'rgba(255,183,102,0.20)');
  warm.addColorStop(0.48, 'rgba(255,183,102,0.02)');
  warm.addColorStop(1, 'rgba(22,65,102,0.10)');
  ctx.fillStyle = warm;
  ctx.beginPath();
  const a = tileCorners(0, 0)[0], b = tileCorners(6, 0)[1];
  const d = tileCorners(6, 5)[2], e = tileCorners(0, 5)[3];
  ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(d.x, d.y); ctx.lineTo(e.x, e.y);
  ctx.closePath(); ctx.fill();
}
export function finishWorld(ctx, w, h) {
  for (let i = 0; i < 34; i++) {
    const y = 304 + i * 9.4, x = 330 + Math.sin(i * 1.73) * (24 + i * 2.2);
    seg(ctx, x - 18 - i, y, x + 22 + i * 0.7, y, i % 4 ? 1.4 : 2.4,
      `rgba(255,${170 + i % 5 * 9},92,${0.34 - i * 0.006})`);
  }
  for (let i = 0; i < 18; i++) {
    const x = (i * 137 + 31) % w, y = 318 + ((i * 71) % 292), s = 10 + (i % 4) * 7;
    poly(ctx, [[x - s, y], [x - s * 0.35, y - s * 0.28], [x + s * 0.55, y - s * 0.2],
      [x + s, y + s * 0.08], [x + s * 0.25, y + s * 0.3], [x - s * 0.55, y + s * 0.24]],
      i % 3 ? 'rgba(205,235,247,0.72)' : 'rgba(151,202,228,0.72)');
    ell(ctx, x + 3, y + s * 0.34, s * 0.95, s * 0.2, 'rgba(6,35,58,0.35)');
    seg(ctx, x - s * 0.7, y - s * 0.12, x + s * 0.5, y - s * 0.22, 2, 'rgba(255,205,140,0.8)');
    seg(ctx, x - s * 0.55, y + s * 0.2, x + s * 0.72, y + s * 0.05, 1.4, 'rgba(255,255,255,0.72)');
  }
  const shade = ctx.createRadialGradient(384, 318, 250, 512, 320, 760);
  shade.addColorStop(0, 'rgba(0,0,0,0)');
  shade.addColorStop(0.72, 'rgba(4,18,36,0.04)');
  shade.addColorStop(1, 'rgba(3,13,30,0.34)');
  ctx.fillStyle = shade; ctx.fillRect(0, 0, w, h);
}
export function finishUnit(ctx, x, y, s, unit, sil) {
  if (sil) return;
  ctx.save();
  if (unit.kind === 'wolf' || unit.kind === 'cub') {
    for (let i = 0; i < 12; i++) {
      const px = x - 38 * s + i * 7 * s, py = y - (48 + (i % 3) * 7) * s;
      seg(ctx, px, py, px + 9 * s, py + 8 * s, 1.7 * s, 'rgba(255,255,255,0.20)');
      seg(ctx, px + 3 * s, py + 12 * s, px + 12 * s, py + 18 * s, 1.4 * s, 'rgba(12,24,38,0.24)');
    }
  } else {
    ell(ctx, x - 10 * s, y - 58 * s, 13 * s, 24 * s, 'rgba(255,230,190,0.16)');
    ell(ctx, x + 13 * s, y - 56 * s, 11 * s, 23 * s, 'rgba(10,20,44,0.18)');
    for (let i = 0; i < 3; i++) {
      const px = x - 12 * s + i * 11 * s;
      seg(ctx, px, y - 72 * s, px + 5 * s, y - 40 * s, 2.2 * s, 'rgba(255,255,255,0.13)');
    }
    seg(ctx, x - 18 * s, y - 34 * s, x + 19 * s, y - 34 * s, 1.6 * s, 'rgba(255,225,170,0.42)');
    ell(ctx, x - 8 * s, y - 98 * s, 5 * s, 9 * s, 'rgba(255,235,205,0.20)');
    seg(ctx, x + 24 * s, y - 88 * s, x + 34 * s, y - 62 * s, 1.7 * s, 'rgba(255,244,205,0.58)');
    // Cold cheeks, scarf, snow, breath.
    ell(ctx, x - 11 * s, y - 92 * s, 4.6 * s, 3.2 * s, 'rgba(244,130,110,0.55)');
    ell(ctx, x + 12 * s, y - 92 * s, 4.6 * s, 3.2 * s, 'rgba(244,130,110,0.45)');
    seg(ctx, x - 15 * s, y - 82 * s, x + 16 * s, y - 82 * s, 5 * s, 'rgba(255,209,102,0.85)');
    seg(ctx, x - 15 * s, y - 79 * s, x + 16 * s, y - 79 * s, 2 * s, 'rgba(178,52,44,0.85)');
    ell(ctx, x - 19 * s, y - 74 * s, 8 * s, 3.4 * s, 'rgba(255,255,255,0.92)');
    ell(ctx, x + 19 * s, y - 74 * s, 8 * s, 3.4 * s, 'rgba(255,255,255,0.85)');
    ell(ctx, x + 22 * s, y - 96 * s, 6 * s, 3.6 * s, 'rgba(255,255,255,0.34)');
    ell(ctx, x + 30 * s, y - 99 * s, 4 * s, 2.6 * s, 'rgba(255,255,255,0.22)');
  }
  ctx.restore();
}
export function finishPanel(ctx, x, y, w, h) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.38)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
  ctx.strokeStyle = 'rgba(255,209,102,0.20)'; ctx.lineWidth = 1;
  ctx.strokeRect(x + 4.5, y + 4.5, w - 9, h - 9);
  ctx.restore();
  for (let i = 0; i < Math.floor(w / 46); i++)
    seg(ctx, x + 14 + i * 46, y + h - 7, x + 34 + i * 46, y + h - 7, 1, 'rgba(170,220,238,0.13)');
}
