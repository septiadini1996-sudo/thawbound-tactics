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
    const lakeTone = ['#c8e4f2', '#b9dfd2', '#d8d2ea', '#e6d3ae', '#b8c9dc', '#d8b49a'][Math.floor((battle.n - 1) / 5)];
    const color = roll < 0.13 ? '#6fa9c9' : roll < 0.24 ? '#9fc9dc' : roll < 0.34 ? '#f2f8fb' : lakeTone;
    poly(ctx, [[px, py - th], [px + tw, py], [px, py + th], [px - tw, py]], color, 'rgba(80,140,180,0.6)', 0.8);
    if (roll < 0.1) { seg(ctx, px - 8, py + 3, px, py, 1.4, 'rgba(24,70,110,0.85)'); seg(ctx, px, py, px + 9, py + 4, 1.4, 'rgba(24,70,110,0.85)'); }
    if (roll > 0.93) poly(ctx, [[px - 4, py + 2], [px, py - 11], [px + 4, py + 2]], '#dff3fb'); // spire
    if (roll > 0.86 && roll <= 0.93) {
      const mark = ['#7a4a26', '#2e7d6b', '#8a6d3b', '#9a5a24', '#596273', '#8c4a32'][Math.floor((battle.n - 1) / 5)];
      poly(ctx, [[px - 5, py + 3], [px - 3, py - 5], [px + 4, py - 5], [px + 6, py + 3]], mark);
      seg(ctx, px - 5, py - 1, px + 6, py - 1, 1.2, 'rgba(255,235,190,0.75)');
    }
  }
  seg(ctx, cx, cy - 5 * th, cx, cy - 5 * th - 16, 2.4, '#4a3826');
  poly(ctx, [[cx, cy - 5 * th - 16], [cx + 16, cy - 5 * th - 11], [cx, cy - 5 * th - 6]], won ? '#5fd68a' : '#e4572e');
}
