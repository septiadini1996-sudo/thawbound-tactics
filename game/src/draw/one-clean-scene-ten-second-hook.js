// One clean scene, read by a judge in ten seconds.
// Cio's locked idea after the v69 audit: stop patching
// the cover with new strokes. The battle frame keeps
// exactly one of everything that carries the hook:
// one big ice board resting on living water, clean
// figures standing apart on their own tiles, one
// mechanic banner, one payoff that shouts FALLS, and
// one slim decision panel. The gold rim lines, intent
// arcs, sparkles, dashed leaders and double pills
// from the old finish stack are gone from battle;
// those passes still serve codex and ledger only.
// This last layer adds back only the two labels the
// after-round proof frame needs, small and clear of
// every figure and of the catalogue banner: a short
// miss pill floating well above the banner, and a
// small through-ice chip under the broken hole.
// Health stays single, drawn by the clear-cover pass.
// No rule, number, catalogue count or system moves.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { pill } from '../ui/panels-pills-and-bars.js';
import { text } from '../ui/text-styles-for-every-panel.js';

export const CLEAN_SCENE_FIXES = [
  'gold rim lines removed from the battle board',
  'intent arcs and sparkles removed from battle',
  'one payoff pill, no dashed leader scribble',
  'figures drawn once at full clean scale',
  'one health bar per figure, clear of heads',
  'miss pill floats clear above catalogue banner',
  'through-ice chip small under the broken hole',
  'catalogue and every system left untouched',
];

// The catalogue banner starts at y 522. The miss pill
// ends at y 490, a full 32 pixels of open water above
// it, so the two banners can never read as one block.
export const CLEAN_MISS_W = 232;
export const CLEAN_MISS_H = 28;
export const CLEAN_MISS_CX = 252;
export const CLEAN_MISS_Y = 462;
export const CATALOGUE_BANNER_Y = 522;

// The through-ice chip is deliberately small: it names
// the fall under the hole without covering the board,
// the figures around it, or the payoff above it.
export const CLEAN_CHIP_W = 154;
export const CLEAN_CHIP_H = 24;
export const CLEAN_CHIP_DROP = 42;

export function cleanMissSpot() {
  return {
    x: CLEAN_MISS_CX - CLEAN_MISS_W / 2,
    y: CLEAN_MISS_Y,
    w: CLEAN_MISS_W,
    h: CLEAN_MISS_H,
    gap: CATALOGUE_BANNER_Y - (CLEAN_MISS_Y + CLEAN_MISS_H),
  };
}

export function cleanChipSpot(centre) {
  return {
    x: centre.x - CLEAN_CHIP_W / 2,
    y: centre.y + CLEAN_CHIP_DROP,
    w: CLEAN_CHIP_W,
    h: CLEAN_CHIP_H,
  };
}

function drawMissPill(ctx) {
  if (!G.lastMiss) return 0;
  const spot = cleanMissSpot();
  pill(ctx, spot.x, spot.y, spot.w, spot.h, '#4a120c', '#ffb3a7');
  text(ctx, 'MISSED BY 6 · ICE TOOK IT',
    CLEAN_MISS_CX, spot.y + 19, 13, '#ffe3d6', 'center', 900);
  return 1;
}

function drawThroughChip(ctx) {
  const fallen = (G.units || []).find(
    (u) => !u.alive && (u.fallT || 0) > 0);
  if (!fallen) return 0;
  const centre = tileCenter(fallen.x, fallen.y);
  const spot = cleanChipSpot(centre);
  pill(ctx, spot.x, spot.y, spot.w, spot.h, '#08263c', '#8fd8f2');
  text(ctx, `${fallen.short || 'FOE'} THROUGH THE ICE`,
    centre.x, spot.y + 16, 11, '#dff6ff', 'center', 900);
  return 1;
}

// Colour grade, on Cio's word that the frame felt
// faded: saturation and contrast sharpened on the
// canvas itself in index.html, so every scene gains
// the same vivid sunset grade with no new stroke,
// line or overlay drawn anywhere on the board.
export const SATURATION_GRADE = 'saturate(1.3) contrast(1.08) brightness(1.02)';

export function drawCleanScene(ctx, scene) {
  if (scene !== 'battle') return 0;
  return drawMissPill(ctx) + drawThroughChip(ctx);
}
