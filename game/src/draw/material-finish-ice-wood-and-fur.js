// Material finish: mineral ice, worn timber, fur, and one low sun.
import { tileCenter, tileCorners } from '../engine/isometric-grid-math-for-the-lake.js';
import { ell, seg, poly } from './unit-body-coat-belt-and-boots.js';
const hash = (a, b, c = 0) => Math.abs(Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453) % 1;
export function finishBoard(ctx, tiles) {
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  for (const tile of tiles) {
    const c = tileCenter(tile.x, tile.y), deep = tile.ice < 55;
    ell(ctx, c.x + 7, c.y + 7, 40, 17, deep ? 'rgba(30,96,140,0.30)' : 'rgba(96,150,186,0.20)');
    ell(ctx, c.x - 18, c.y - 5, 25, 9, 'rgba(255,255,255,0.34)');
  }
  ctx.restore();
  for (const tile of tiles) {
    const c = tileCenter(tile.x, tile.y);
    for (let i = 0; i < 9; i++) {
      const px = c.x + (hash(tile.x, tile.y, i) - 0.5) * 76;
      const py = c.y + (hash(tile.y, i, tile.x) - 0.5) * 31;
      const warm = hash(i, tile.x + 3, tile.y + 5) > 0.72;
      seg(ctx, px - 3, py, px + 3 + i % 3, py - 1, warm ? 1.5 : 1,
        warm ? 'rgba(255,196,116,0.42)' : 'rgba(255,255,255,0.38)');
    }
    for (let i = 0; i < 3; i++) {
      const px = c.x + (hash(tile.x + i, tile.y + 8) - 0.5) * 62;
      const py = c.y + (hash(tile.y + i, tile.x + 4) - 0.5) * 24;
      ell(ctx, px, py, 5 + i * 2, 1.8, 'rgba(37,105,145,0.20)');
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
    for (let i = 0; i < 5; i++) {
      const px = x - 16 * s + i * 8 * s;
      seg(ctx, px, y - 76 * s, px + 4 * s, y - 38 * s, 1.25 * s, 'rgba(255,255,255,0.18)');
      seg(ctx, px + 4 * s, y - 74 * s, px + 7 * s, y - 42 * s, 1.1 * s, 'rgba(8,18,34,0.20)');
    }
    seg(ctx, x - 18 * s, y - 34 * s, x + 19 * s, y - 34 * s, 1.6 * s, 'rgba(255,225,170,0.42)');
    ell(ctx, x - 8 * s, y - 98 * s, 5 * s, 9 * s, 'rgba(255,235,205,0.20)');
    seg(ctx, x + 24 * s, y - 88 * s, x + 34 * s, y - 62 * s, 1.7 * s, 'rgba(255,244,205,0.58)');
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
