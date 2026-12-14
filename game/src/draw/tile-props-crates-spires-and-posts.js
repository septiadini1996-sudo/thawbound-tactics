// Board props with shadows: spire, lantern post, stump, anchor stone.
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { drawCrate, drawBarrel } from './shore-props-tent-crates-and-sign.js';
import { drawPine } from './pine-trees-on-the-shore.js';
import { lanternGlow } from './snowfall-and-lantern-glow.js';
import { poly, ell, seg } from './unit-body-coat-belt-and-boots.js';
export function drawTileProp(ctx, tile, time) {
  if (!tile.prop) return;
  const c = tileCenter(tile.x, tile.y), x = c.x, y = c.y + 12;
  ell(ctx, x + 7, y + 3, 30, 9, 'rgba(14,52,84,0.4)');
  if (tile.prop === 'crate') { drawCrate(ctx, x, y, 1.3); drawBarrel(ctx, x + 30, y + 2, 0.95); }
  else if (tile.prop === 'barrel') { drawBarrel(ctx, x - 8, y, 1.3); drawBarrel(ctx, x + 20, y + 3, 1.05); }
  else if (tile.prop === 'pine-stump') {
    ctx.fillStyle = '#6b4a2f'; ctx.fillRect(x - 16, y - 30, 32, 30);
    ell(ctx, x, y - 30, 16, 6.6, '#d8ba8a'); ell(ctx, x, y - 30, 9, 3.6, '#c9a876');
    drawPine(ctx, x + 24, y + 3, 0.52);
  } else if (tile.prop === 'ice-spire') { // twin crystal spires, faceted
    poly(ctx, [[x - 22, y], [x - 5, y - 84], [x + 8, y - 44], [x + 20, y]], '#e4f4fb');
    poly(ctx, [[x - 5, y - 84], [x + 8, y - 44], [x + 20, y], [x + 3, y]], '#a8d4e8');
    poly(ctx, [[x + 12, y], [x + 24, y - 48], [x + 34, y]], '#cfeaf6');
    seg(ctx, x - 5, y - 84, x + 2, y - 8, 2, 'rgba(255,255,255,0.9)');
  } else if (tile.prop === 'lantern-post') {
    seg(ctx, x, y, x, y - 66, 7, '#4a3826');
    seg(ctx, x, y - 66, x + 18, y - 62, 4, '#4a3826');
    lanternGlow(ctx, x + 18, y - 48, time, 56);
    ctx.fillStyle = '#3a2c18'; ctx.fillRect(x + 7, y - 62, 22, 30);
    ctx.fillStyle = '#ffcf6e'; ctx.fillRect(x + 11, y - 57, 14, 20);
  } else if (tile.prop === 'anchor-stone') {
    ell(ctx, x, y - 15, 27, 19, '#7d8fa3'); ell(ctx, x - 8, y - 23, 16, 10, '#aebccb', -0.4);
    ctx.strokeStyle = '#4c5a6a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y - 34, 8, 0, Math.PI * 2); ctx.stroke();
  }
}
