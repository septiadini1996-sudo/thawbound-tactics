import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { drawSky } from '../draw/sky-sunset-and-low-sun.js';
import { drawMountains } from '../draw/mountains-with-snow-caps.js';
import { drawWater } from '../draw/lake-water-with-sun-reflection.js';
import { drawPineShore } from '../draw/pine-trees-on-the-shore.js';
import { drawTent, drawCrate, drawBarrel, drawThinIceSign, drawSled } from '../draw/shore-props-tent-crates-and-sign.js';
import { drawSnow } from '../draw/snowfall-and-lantern-glow.js';
export function drawWorld(ctx, w, h, opts = {}) {
  const lake = G.lake || { sky: ['#2b2a5e', '#b84a6e', '#f2994a'], water: '#14586e' };
  drawSky(ctx, w, h, lake.sky, G.time);
  drawMountains(ctx, 300);
  drawWater(ctx, w, h, lake.water, G.time);
  drawPineShore(ctx, 318);
  if (opts.props !== false) {
    drawTent(ctx, 62, 376, 0.82);
    drawThinIceSign(ctx, 720, 368);
    drawCrate(ctx, 688, 452, 1.1);
    drawBarrel(ctx, 722, 456, 1.05);
    drawSled(ctx, 664, 466);
  }
  if (opts.snow !== false) drawSnow(ctx, w, h, G.time);
}
