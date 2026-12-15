// Open water: teal depth, a gold sun road, drifting floes with rims.
import { ell, seg, poly } from './unit-body-coat-belt-and-boots.js';
export function drawWater(ctx, w, h, water, time) {
  const hz = 292, g = ctx.createLinearGradient(0, hz, 0, h);
  g.addColorStop(0, '#2a7a94'); g.addColorStop(0.3, water); g.addColorStop(0.72, '#0c3c56'); g.addColorStop(1, '#062638');
  ctx.fillStyle = g; ctx.fillRect(0, hz, w, h - hz);
  ell(ctx, w * 0.34, hz + 9, 230, 13, 'rgba(255,196,116,0.42)');
  for (let i = 0; i < 30; i++) { // sun road widening and breaking toward viewer
    const yy = hz + 16 + i * 11, spread = 16 + i * 5.2;
    const xx = w * 0.34 + Math.sin(time * 1.7 + i * 1.9) * spread * 0.4;
    seg(ctx, xx - 12 - (i % 4) * 8, yy, xx + 12 + (i % 4) * 8, yy, 3 - i * 0.03,
      `rgba(255,${184 + (i % 4) * 12},98,${0.62 - i * 0.015})`);
    if (i % 3 === 0) seg(ctx, xx + spread, yy + 4, xx + spread + 22, yy + 4, 1.8, 'rgba(255,210,140,0.3)');
  }
  for (let i = 0; i < 22; i++) { // floes: dark side, lit top, snow heart
    const fx = (i * 211 + 46) % w, fy = hz + 34 + ((i * 83) % 300), fw = 13 + (i % 4) * 9;
    poly(ctx, [[fx - fw, fy], [fx - fw * 0.4, fy - fw * 0.3], [fx + fw * 0.6, fy - fw * 0.24],
      [fx + fw, fy + 2], [fx + fw * 0.3, fy + fw * 0.34], [fx - fw * 0.6, fy + fw * 0.3]], 'rgba(96,164,198,0.9)');
    poly(ctx, [[fx - fw, fy], [fx - fw * 0.4, fy - fw * 0.3], [fx + fw * 0.6, fy - fw * 0.24],
      [fx + fw * 0.2, fy + fw * 0.1], [fx - fw * 0.5, fy + fw * 0.12]], 'rgba(232,246,252,0.95)');
  }
  for (let i = 0; i < 26; i++) // ripple strokes, denser near the horizon
    seg(ctx, (i * 167 + 24) % w, hz + 20 + ((i * 61) % 320),
      (i * 167 + 24) % w + 24 + (i % 3) * 15, hz + 20 + ((i * 61) % 320), 1.7, 'rgba(170,224,242,0.36)');
}
