// Atlas thumbnail: a real little floe, terrain, cracks, prop, flag.
import { makeRng } from '../engine/seeded-random-keeps-battles-fair.js';
import { poly, seg } from './unit-body-coat-belt-and-boots.js';
export function drawMiniBoard(ctx, cx, cy, battle, won) {
  const rng = makeRng(battle.seed * 31 + 7), tw = 9.4, th = 4.7;
  poly(ctx, [[cx - 6 * tw, cy], [cx, cy + 6 * th], [cx + 6 * tw, cy],
    [cx + 6 * tw, cy + 13], [cx, cy + 6 * th + 13], [cx - 6 * tw, cy + 13]], '#4a8ab0');
  poly(ctx, [[cx - 6 * tw, cy], [cx, cy + 6 * th], [cx, cy + 6 * th + 13], [cx - 6 * tw, cy + 13]], '#67a8c8');
  for (let y = 0; y < 6; y++) for (let x = 0; x < 7; x++) {
    const px = cx + (x - y) * tw, py = cy - 5 * th + (x + y) * th, roll = rng();
    const color = roll < 0.13 ? '#7fb8d8' : roll < 0.24 ? '#a8d0e6' : roll < 0.34 ? '#eef7fb' : '#c8e4f2';
    poly(ctx, [[px, py - th], [px + tw, py], [px, py + th], [px - tw, py]], color, 'rgba(80,140,180,0.6)', 0.8);
    if (roll < 0.1) { seg(ctx, px - 8, py + 3, px, py, 1.4, 'rgba(24,70,110,0.85)'); seg(ctx, px, py, px + 9, py + 4, 1.4, 'rgba(24,70,110,0.85)'); }
    if (roll > 0.93) poly(ctx, [[px - 4, py + 2], [px, py - 11], [px + 4, py + 2]], '#dff3fb'); // spire
  }
  seg(ctx, cx, cy - 5 * th, cx, cy - 5 * th - 16, 2.4, '#4a3826');
  poly(ctx, [[cx, cy - 5 * th - 16], [cx + 16, cy - 5 * th - 11], [cx, cy - 5 * th - 6]], won ? '#5fd68a' : '#e4572e');
}
