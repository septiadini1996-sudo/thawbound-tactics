import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { drawSky } from '../draw/sky-sunset-and-low-sun.js';
import { drawMountains } from '../draw/mountains-with-snow-caps.js';
import { drawWater } from '../draw/lake-water-with-sun-reflection.js';
import { drawPineShore } from '../draw/pine-trees-on-the-shore.js';
import { drawTent, drawCabin, drawCrate, drawBarrel, drawThinIceSign, drawSled } from '../draw/shore-props-tent-crates-and-sign.js';
import { drawSnow } from '../draw/snowfall-and-lantern-glow.js';
import { blitCachedLayer, worldSignature } from '../draw/cached-lake-layers-keep-sixty-frames.js';
import { finishWorld } from '../draw/material-finish-ice-wood-and-fur.js';
import { drawReferenceBackdrop } from '../draw/sunset-reference-grade-vivid-lake.js';
function paintStillLake(ctx, w, h, lake, props) {
  drawSky(ctx, w, h, lake.sky, 1.2);
  drawMountains(ctx, 140 + 8);
  drawWater(ctx, w, h, lake.water, 1.2);
  drawPineShore(ctx);
  if (props) {
    drawCabin(ctx, 58, 148 + 18, 0.4);
    drawBarrel(ctx, 716, 148 + 18, 0.45);
  }
  finishWorld(ctx, w, h);
  drawReferenceBackdrop(ctx, w, h, props);
}
export function drawWorld(ctx, w, h, opts = {}) {
  const lake = G.lake || { sky: ['#2b2a5e', '#b84a6e', '#f2994a'], water: '#14586e' };
  const props = opts.props !== false;
  blitCachedLayer(ctx, 'world', worldSignature(lake, props), w, h,
    (layer) => paintStillLake(layer, w, h, lake, props));
  if (opts.snow !== false) drawSnow(ctx, w, h, G.time);
}
