// Sunset sky: banded clouds, low sun, first stars, birds heading home.
import { ell, circ, seg } from './unit-body-coat-belt-and-boots.js';
export function drawSky(ctx, w, h, palette, time) {
  const g = ctx.createLinearGradient(0, 0, 0, 310);
  g.addColorStop(0, palette[0]); g.addColorStop(0.45, palette[1]);
  g.addColorStop(0.8, palette[2]); g.addColorStop(1, '#ffc46b');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const sx = w * 0.36, sy = 258;
  const glow = ctx.createRadialGradient(sx, sy, 6, sx, sy, 300);
  glow.addColorStop(0, 'rgba(255,220,150,0.95)'); glow.addColorStop(0.3, 'rgba(255,170,90,0.42)');
  glow.addColorStop(1, 'rgba(255,150,80,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, w, 330);
  circ(ctx, sx, sy, 31, '#ffe3a1'); circ(ctx, sx, sy, 25, '#fff0c0');
  for (let i = 0; i < 9; i++) { // cloud bands catch the light underneath
    const cy = 44 + i * 27, cx = (i * 211 + 90) % (w + 160) - 80, cw = 90 + (i % 3) * 55;
    ell(ctx, cx, cy, cw, 9 + (i % 3) * 3, i < 4 ? 'rgba(52,40,96,0.55)' : 'rgba(150,70,100,0.5)');
    ell(ctx, cx - 8, cy + 7, cw * 0.82, 5, 'rgba(255,180,110,0.4)');
  }
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 40; i++) {
    ctx.globalAlpha = 0.2 + 0.5 * Math.abs(Math.sin(time * 1.4 + i * 2.1));
    ctx.fillRect((i * 173 + 41) % w, (i * 61 + 9) % 130, 2, 2);
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) { // gulls as two-stroke wings
    const bx = 120 + i * 150 + Math.sin(time * 0.7 + i) * 8, by = 92 + (i % 3) * 26, f = Math.sin(time * 6 + i * 2) * 3;
    seg(ctx, bx - 9, by + f, bx, by, 2.2, 'rgba(30,24,60,0.8)');
    seg(ctx, bx, by, bx + 9, by + f, 2.2, 'rgba(30,24,60,0.8)');
  }
}
