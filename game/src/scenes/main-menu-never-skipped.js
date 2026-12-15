import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { drawWorld } from './world-backdrop-lake-at-sunset.js';
import { drawBoardSides, drawWaterlineWaves } from '../draw/board-sides-strata-and-icicles.js';
import { drawTileTop } from '../draw/tile-tops-ice-texture-and-sheen.js';
import { drawCracks } from '../draw/cracks-holes-and-melt-pools.js';
import { drawUnitOnTile } from '../draw/draw-one-unit-in-full.js';
import { panel } from '../ui/panels-pills-and-bars.js';
import { text, textShadow } from '../ui/text-styles-for-every-panel.js';
import { button } from '../ui/buttons-that-register-their-clicks.js';
import { CATALOGUE_LINE } from '../ui/banner-mechanic-and-catalogue-line.js';
import { blitCachedCrop, boardSignature } from '../draw/cached-lake-layers-keep-sixty-frames.js';
import { drawLivingLake, withFloatingBoard } from '../draw/living-lake-board-floats-on-water.js';
import {
  drawIceSurface, drawFloeEdge, drawFloatingShards,
} from '../draw/ice-sheet-surface-detail-perfect-float.js';
export function drawMenu(ctx, w, h) {
  drawWorld(ctx, w, h);
  drawLivingLake(ctx, w, h, G, G.time);
  const tiles = G.tiles.flat();
  withFloatingBoard(ctx, G, G.time, () => {
    blitCachedCrop(ctx, 'board', boardSignature(tiles), w, h, (layer) => {
      drawBoardSides(layer, 1.2);
      for (const tile of tiles) { drawTileTop(layer, tile, 1.2); drawCracks(layer, tile, 1.2); }
      drawIceSurface(layer, tiles);
      drawFloeEdge(layer);
    }, { x: 0, y: 90 + 30, w: 760 + 10, h: 450 - 50 });
    drawWaterlineWaves(ctx, G.time * 1);
    drawFloatingShards(ctx, G.time);
    for (const unit of G.units.filter((u) => u.alive)) drawUnitOnTile(ctx, unit, G.time);
  });
  panel(ctx, 232, 36, 560, 196, 'rgba(8,28,44,0.88)', '#ffd166');
  textShadow(ctx, 'THAWBOUND', 512, 88, 58, '#ffd166', 'center', 900);
  text(ctx, 'Every attack cracks the ice under both of you —', 512, 132, 19, '#ffffff', 'center', 800);
  text(ctx, 'break them through, do not fall with them.', 512, 158, 19, '#ffffff', 'center', 800);
  text(ctx, CATALOGUE_LINE, 512, 192, 11, '#b8f1ff', 'center', 800);
  text(ctx, `Campaign: ${G.progress.wonBattles.length}/42 battles won · score ${G.stats.score}`, 512, 214, 13, '#ffd166', 'center', 800);
  const won = G.progress.wonBattles.length;
  const items = [
    [won ? '▶  CONTINUE' : '▶  NEW CAMPAIGN', 'battleStart', won ? 'back to the route' : '42 battles · 7 lakes'],
    ['ROUTE MAP', 'atlas', '7 lakes · 42 battles · 14 bosses'],
    ['CHOOSE CREW', 'squad', 'pick 4 · weight cap 10'],
    ['HOW TO PLAY', 'howto', 'weight · forecast · the lake answers'],
    ['CODEX', 'codex', '18 classes · 120 combos'],
    ['LEDGER', 'ledger', 'the campaign remembered'],
  ];
  items.forEach(([label, action, sub], i) => {
    button(ctx, 362, 244 + i * 56, 300, 48, label, action,
      { size: 19, fill: i === 0 ? '#b97d10' : '#12344a', top: i === 0 ? '#ffd166' : '#1b4a66', color: i === 0 ? '#2e1f0e' : '#ffffff', sub, subColor: i === 0 ? '#5d3a18' : '#9fcbe2' });
  });
  button(ctx, 842, 556, 160, 44, G.soundOn ? '♪ SOUND ON' : '♪ SOUND OFF', 'sound', { size: 14 });
  text(ctx, 'Arrows + Enter · 1-5 abilities · Tab crew · G/T overlays · Z undo · E end · Esc pause',
    512, 612, 13, '#ffffff', 'center', 700);
}
