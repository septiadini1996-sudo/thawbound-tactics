import { G, selectedUnit, targetUnit } from '../engine/game-state-holds-the-whole-lake.js';
import { drawWorld } from './world-backdrop-lake-at-sunset.js';
import {
  drawBoardSides, drawWaterlineWaves,
} from '../draw/board-sides-strata-and-icicles.js';
import { drawTileTop } from '../draw/tile-tops-ice-texture-and-sheen.js';
import { drawCracks } from '../draw/cracks-holes-and-melt-pools.js';
import { blitCachedCrop, boardSignature } from '../draw/cached-lake-layers-keep-sixty-frames.js';
import { drawMoveOverlay, drawRangeOverlay, drawHoverTile, drawSelectionRing } from '../draw/range-and-move-overlays.js';
import { drawTileProp } from '../draw/tile-props-crates-spires-and-posts.js';
import { drawUnitOnTile } from '../draw/draw-one-unit-in-full.js';
import { drawFx } from '../draw/particles-and-floating-numbers.js';
import { drawTopStrip } from '../ui/top-strip-objective-and-turn-order.js';
import { drawUnitCard } from '../ui/unit-card-in-the-right-panel.js';
import { drawForecastPanel } from '../ui/forecast-combo-and-chain-panel.js';
import { drawIntentsAndLog } from '../ui/foe-intents-and-battle-log.js';
import { drawEndTurnAndNav } from '../ui/end-turn-button-and-nav-row.js';
import { drawBanner } from '../ui/banner-mechanic-and-catalogue-line.js';
import { drawAbilityCards } from '../ui/ability-cards-along-the-bottom.js';
import { drawIceMeter } from '../ui/ice-meter-under-the-target.js';
import { moveRange } from '../engine/move-range-across-cracking-ice.js';
import { currentAbility } from '../engine/player-clicks-select-move-and-attack.js';
import { dist } from '../engine/small-numbers-clamped-and-formatted.js';
import { panel } from '../ui/panels-pills-and-bars.js';
import { text } from '../ui/text-styles-for-every-panel.js';
import { finishBoard } from '../draw/material-finish-ice-wood-and-fur.js';
import { drawDangerTip, drawFallWater } from './parity-systems-how-squad-pause.js';
import { drawLivingLake, withFloatingBoard } from '../draw/living-lake-board-floats-on-water.js';
import {
  drawIceSurface, drawFloeEdge, drawFloatingShards,
} from '../draw/ice-sheet-surface-detail-perfect-float.js';
import { drawReferenceIceTint } from '../draw/sunset-reference-grade-vivid-lake.js';
import { drawThickIceSlab } from '../draw/thick-fractured-ice-slab-reference.js';
export function drawBattle(ctx, w, h) {
  ctx.save();
  if (G.shake > 0) ctx.translate((Math.random() - 0.5) * G.shake, (Math.random() - 0.5) * G.shake);
  drawWorld(ctx, w, h, { snow: false });
  drawLivingLake(ctx, w, h, G, G.time);
  const tiles = G.tiles.flat();
  withFloatingBoard(ctx, G, G.time, () => {
    blitCachedCrop(ctx, 'board', boardSignature(tiles), w, h, (layer) => {
      drawBoardSides(layer, 1.2);
      for (const tile of tiles) drawTileTop(layer, tile, 1.2);
      for (const tile of tiles) drawCracks(layer, tile, 1.2);
      finishBoard(layer, tiles);
      drawIceSurface(layer, tiles);
      drawReferenceIceTint(layer, tiles);
      drawThickIceSlab(layer, tiles);
      drawFloeEdge(layer);
    }, { x: 0, y: 120, w: 800, h: 400 }); // cached crop covers wider board
    drawWaterlineWaves(ctx, G.time * 1);
  });
  drawFloatingShards(ctx, G.time);
  withFloatingBoard(ctx, G, G.time, () => {
  const sel = selectedUnit();
  const target = targetUnit();
  if (sel && !sel.moved && !sel.acted && G.phase === 'crew') {
    drawMoveOverlay(ctx, moveRange(sel), G.time);
  }
  if (sel && G.phase === 'crew') {
    const ability = currentAbility(sel);
    const inRange = G.units.filter((u) => u.alive && u.side === 'foe'
      && dist(sel, u) >= ability.range[0] && dist(sel, u) <= ability.range[1]);
    drawRangeOverlay(ctx, inRange);
  }
  drawDangerTip(ctx);
  drawHoverTile(ctx, G.hoverTile || G.cursor);
  if (sel) drawSelectionRing(ctx, sel, G.time, '#ffd166');
  if (target) drawSelectionRing(ctx, target, G.time, '#ff7a5c');
  const drawables = [
    ...tiles.filter((t) => t.prop).map((t) => ({ depth: t.x + t.y, tile: t })),
    ...G.units.filter((u) => u.alive || u.fallT > 0).map((u) => ({ depth: u.x + u.y + 0.5, unit: u })),
  ].sort((a, b) => a.depth - b.depth);
  for (const d of drawables) {
    if (d.tile) drawTileProp(ctx, d.tile, G.time);
    else drawUnitOnTile(ctx, d.unit, G.time);
  }
  drawFallWater(ctx, G.time);
  drawFx(ctx);
  }, 0.35);
  ctx.restore();
  drawTopStrip(ctx);
  drawIceMeter(ctx);
  drawBanner(ctx);
  drawAbilityCards(ctx);
  drawUnitCard(ctx);
  drawForecastPanel(ctx);
  drawIntentsAndLog(ctx);
  drawEndTurnAndNav(ctx);
  if (G.phase === 'over') {
    panel(ctx, 196, 238, 360, 92, 'rgba(8,28,44,0.95)', '#ffd166');
    text(ctx, G.message, 376, 272, 21, '#ffd166', 'center', 900);
    text(ctx, 'The ledger remembers. So does the lake.', 376, 302, 14, '#ffffff', 'center', 700);
  } else if (G.message) {
    panel(ctx, 196, 436, 360, 30);
    text(ctx, G.message, 376, 451, 13, '#ffe9b8', 'center', 800);
  }
}
