// Sunset sky: violet zenith, ember horizon, layered clouds, low sun.
import { ell, circ, seg } from './unit-body-coat-belt-and-boots.js';
export function drawSky(ctx, w, h, palette, time) {
  const g = ctx.createLinearGradient(0, 0, 0, 316);
  g.addColorStop(0, palette[0]); g.addColorStop(0.38, palette[1]);
  g.addColorStop(0.72, palette[2]); g.addColorStop(0.92, '#ffb35c'); g.addColorStop(1, '#ffd98a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const sx = w * 0.34, sy = 262;
  const glow = ctx.createRadialGradient(sx, sy, 6, sx, sy, 340);
  glow.addColorStop(0, 'rgba(255,226,160,0.98)'); glow.addColorStop(0.28, 'rgba(255,172,92,0.48)');
  glow.addColorStop(0.62, 'rgba(240,110,90,0.18)'); glow.addColorStop(1, 'rgba(240,110,90,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, w, 340);
  circ(ctx, sx, sy, 34, '#ffdf9e'); circ(ctx, sx, sy, 27, '#fff3c8');
  for (let i = 0; i < 11; i++) { // cloud shelves: dark tops, ember bellies
    const cy = 36 + i * 24, cx = (i * 211 + 90) % (w + 200) - 100, cw = 80 + (i % 3) * 58;
    ell(ctx, cx, cy, cw, 8 + (i % 3) * 3, i < 5 ? 'rgba(52,44,96,0.42)' : 'rgba(150,76,104,0.38)');
    ell(ctx, cx - 10, cy + 6, cw * 0.8, 4.6, 'rgba(255,190,124,0.42)');
    ell(ctx, cx + cw * 0.4, cy + 3, cw * 0.42, 5, 'rgba(255,150,120,0.34)');
  }
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 44; i++) {
    ctx.globalAlpha = 0.18 + 0.5 * Math.abs(Math.sin(time * 1.4 + i * 2.1));
    ctx.fillRect((i * 173 + 41) % w, (i * 61 + 9) % 120, 2, 2);
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) { // gulls heading home over the lake
    const bx = 110 + i * 142 + Math.sin(time * 0.7 + i) * 8, by = 88 + (i % 3) * 24, f = Math.sin(time * 6 + i * 2) * 3;
    seg(ctx, bx - 9, by + f, bx, by, 2.2, 'rgba(28,22,58,0.85)');
    seg(ctx, bx, by, bx + 9, by + f, 2.2, 'rgba(28,22,58,0.85)');
  }
}
