import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { drawCrate, drawBarrel } from './shore-props-tent-crates-and-sign.js';
import { drawPine } from './pine-trees-on-the-shore.js';
import { lanternGlow } from './snowfall-and-lantern-glow.js';
export function drawTileProp(ctx, tile, time) {
  if (!tile.prop) return;
  const c = tileCenter(tile.x, tile.y);
  const x = c.x;
  const y = c.y + 10;
  if (tile.prop === 'crate') drawCrate(ctx, x, y, 1.05);
  else if (tile.prop === 'barrel') drawBarrel(ctx, x, y, 1.05);
  else if (tile.prop === 'pine-stump') {
    ctx.fillStyle = '#6b4a2f';
    ctx.fillRect(x - 13, y - 24, 26, 24);
    ctx.beginPath();
    ctx.ellipse(x, y - 24, 13, 5.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#c9a876';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x, y - 24, 7, 3, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#8a6d45';
    ctx.stroke();
    drawPine(ctx, x + 16, y + 2, 0.34);
  }
  else if (tile.prop === 'ice-spire') {
    ctx.beginPath();
    ctx.moveTo(x - 17, y);
    ctx.lineTo(x - 3, y - 62);
    ctx.lineTo(x + 7, y - 34);
    ctx.lineTo(x + 16, y);
    ctx.closePath();
    ctx.fillStyle = '#dff3fb';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 3, y - 62);
    ctx.lineTo(x + 7, y - 34);
    ctx.lineTo(x + 16, y);
    ctx.lineTo(x + 2, y);
    ctx.closePath();
    ctx.fillStyle = '#a8d4e8';
    ctx.fill();
  } else if (tile.prop === 'lantern-post') {
    ctx.fillStyle = '#4a3826';
    ctx.fillRect(x - 3, y - 52, 6, 52);
    lanternGlow(ctx, x, y - 58, time, 44);
    ctx.fillStyle = '#3a2c18';
    ctx.fillRect(x - 9, y - 70, 18, 24);
    ctx.fillStyle = '#ffcf6e';
    ctx.fillRect(x - 5.5, y - 66, 11, 16);
  } else if (tile.prop === 'anchor-stone') {
    ctx.beginPath();
    ctx.ellipse(x, y - 12, 21, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#8d99ae';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x - 6, y - 18, 12, 8, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = '#aebccb';
    ctx.fill();
  }
}
