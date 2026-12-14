import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { drawSky } from '../draw/sky-sunset-and-low-sun.js';
import { drawMountains } from '../draw/mountains-with-snow-caps.js';
import { drawWater } from '../draw/lake-water-with-sun-reflection.js';
import { drawPineShore } from '../draw/pine-trees-on-the-shore.js';
import { drawTent, drawCrate, drawBarrel, drawThinIceSign, drawSled } from '../draw/shore-props-tent-crates-and-sign.js';
import { drawSnow } from '../draw/snowfall-and-lantern-glow.js';
import { blitCachedLayer, worldSignature } from '../draw/cached-lake-layers-keep-sixty-frames.js';
function paintStillLake(ctx, w, h, lake, props) {
  drawSky(ctx, w, h, lake.sky, 1.2);
  drawMountains(ctx, 300);
  drawWater(ctx, w, h, lake.water, 1.2);
  drawPineShore(ctx, 318);
  if (props) {
    drawTent(ctx, 62, 376, 0.82);
    drawThinIceSign(ctx, 720, 368);
    drawCrate(ctx, 688, 452, 1.1);
    drawBarrel(ctx, 722, 456, 1.05);
    drawSled(ctx, 664, 466);
  }
}
function liveSunStreaks(ctx, w, time) {
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 14; i++) {
    const yy = 312 + i * 15, len = 18 + ((i * 37) % 46);
    const xx = w * 0.36 + Math.sin(time * 1.6 + i * 1.9) * (10 + i * 1.4);
    ctx.strokeStyle = `rgba(255,${184 + (i % 4) * 12},96,${0.34 - i * 0.016})`;
    ctx.beginPath(); ctx.moveTo(xx - len / 2, yy); ctx.lineTo(xx + len / 2, yy); ctx.stroke();
  }
}
export function drawWorld(ctx, w, h, opts = {}) {
  const lake = G.lake || { sky: ['#2b2a5e', '#b84a6e', '#f2994a'], water: '#14586e' };
  const props = opts.props !== false;
  blitCachedLayer(ctx, 'world', worldSignature(lake, props), w, h,
    (layer) => paintStillLake(layer, w, h, lake, props));
  liveSunStreaks(ctx, w, G.time);
  if (opts.snow !== false) drawSnow(ctx, w, h, G.time);
}
