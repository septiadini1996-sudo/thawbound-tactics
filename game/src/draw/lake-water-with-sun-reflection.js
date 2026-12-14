// Open water around the floe: sun path, drifting ice, dark depth.
import { ell, seg } from './unit-body-coat-belt-and-boots.js';
export function drawWater(ctx, w, h, water, time) {
  const hz = 292, g = ctx.createLinearGradient(0, hz, 0, h);
  g.addColorStop(0, water); g.addColorStop(0.35, '#0e4258'); g.addColorStop(1, '#072a3e');
  ctx.fillStyle = g; ctx.fillRect(0, hz, w, h - hz);
  ell(ctx, w * 0.36, hz + 8, 210, 12, 'rgba(255,190,110,0.35)');
  for (let i = 0; i < 26; i++) { // sun glitter path widening toward viewer
    const yy = hz + 14 + i * 12, spread = 20 + i * 4.6;
    const xx = w * 0.36 + Math.sin(time * 1.7 + i * 1.9) * spread * 0.42;
    seg(ctx, xx - 14 - (i % 4) * 7, yy, xx + 14 + (i % 4) * 7, yy, 2.6,
      `rgba(255,${182 + (i % 4) * 12},96,${0.52 - i * 0.014})`);
  }
  for (let i = 0; i < 20; i++) { // floes with thickness and a lit rim
    const fx = (i * 211 + 46) % w, fy = hz + 30 + ((i * 83) % 310), fw = 13 + (i % 4) * 8;
    ell(ctx, fx, fy + 3, fw, fw * 0.3, 'rgba(70,140,175,0.8)');
    ell(ctx, fx, fy, fw, fw * 0.3, 'rgba(224,242,250,0.92)');
    ell(ctx, fx - fw * 0.3, fy - 1.6, fw * 0.45, fw * 0.15, 'rgba(255,255,255,0.95)');
  }
  for (let i = 0; i < 22; i++)
    seg(ctx, (i * 167 + 24) % w, hz + 22 + ((i * 61) % 320),
      (i * 167 + 24) % w + 26 + (i % 3) * 14, hz + 22 + ((i * 61) % 320), 1.7, 'rgba(160,215,235,0.32)');
}
