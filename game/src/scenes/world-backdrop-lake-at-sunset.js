// The world: sunset sky, faceted ridges, open water, shore camp.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { drawSky } from '../draw/sky-sunset-and-low-sun.js';
import { drawMountains } from '../draw/mountains-with-snow-caps.js';
import { drawWater } from '../draw/lake-water-with-sun-reflection.js';
import { drawPineShore } from '../draw/pine-trees-on-the-shore.js';
import { drawTent, drawCabin, drawCrate, drawBarrel, drawThinIceSign, drawSled } from '../draw/shore-props-tent-crates-and-sign.js';
import { drawSnow } from '../draw/snowfall-and-lantern-glow.js';
import { blitCachedLayer, worldSignature } from '../draw/cached-lake-layers-keep-sixty-frames.js';
import { finishWorld } from '../draw/material-finish-ice-wood-and-fur.js';
function paintStillLake(ctx, w, h, lake, props) {
  drawSky(ctx, w, h, lake.sky, 1.2);
  drawMountains(ctx, 292);
  drawWater(ctx, w, h, lake.water, 1.2);
  drawPineShore(ctx);
  if (props) { // camp left, cargo right, all at building scale
    drawCabin(ctx, 52, 398, 0.84);
    drawTent(ctx, 52, 478, 0.98);
    drawSled(ctx, 96, 522, 1.0);
    drawCrate(ctx, 712, 420, 1.35); drawCrate(ctx, 716, 382, 1.05); drawBarrel(ctx, 742, 428, 1.25);
    drawThinIceSign(ctx, 714, 512);
  }
  finishWorld(ctx, w, h);
}
export function drawWorld(ctx, w, h, opts = {}) {
  const lake = G.lake || { sky: ['#2b2a5e', '#b84a6e', '#f2994a'], water: '#14586e' };
  const props = opts.props !== false;
  blitCachedLayer(ctx, 'world', worldSignature(lake, props), w, h,
    (layer) => paintStillLake(layer, w, h, lake, props));
  if (opts.snow !== false) drawSnow(ctx, w, h, G.time);
}
