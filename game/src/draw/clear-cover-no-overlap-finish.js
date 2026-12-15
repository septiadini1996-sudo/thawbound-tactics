// Clear-cover finish, on Cio's word after the v68 audit:
// the payoff pill sat across the Brute's horns and every
// figure wore two or three health bars, one from each
// redraw pass, stacked close enough to read as clutter.
// This pass owns the two things that must never overlap
// a figure. The payoff pill now floats a full head and
// a half above its target tile, tied to the target by a
// short dashed leader that stops clear of the horns, so
// the printed decision reads first and the Brute stays
// whole underneath it. Health is drawn exactly once,
// here, in the last layer: one slim bar per living
// figure, lifted clear of hats, horns and weapons, on
// a dark backing so it separates from pale ice and
// from the figure behind it. Earlier passes still draw
// every figure, shadow, ring and prop they drew before;
// they simply no longer stamp their own health bar.
// Presentation only: no rule, number, catalogue count,
// panel layout or palette moves, and nothing is removed
// except the duplicate bars that caused the overlap.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { unitScale } from './draw-one-unit-in-full.js';
import { withFloatingBoard } from './living-lake-board-floats-on-water.js';
import { bar } from '../ui/panels-pills-and-bars.js';
import {
  THIN_HP_W, THIN_HP_H, THIN_HP_PAD, THIN_HP_CLEARANCE,
  QUIET_PAYOFF_LIFT,
} from './five-quiet-fixes-thin-bars-slim-panel.js';

export const CLEAR_COVER_FIXES = [
  'payoff pill lifted clear above the target figure',
  'dashed leader stops short of horns and hat',
  'one health bar per living figure, drawn once',
  'health bar lifted clear of every head and weapon',
  'dark backing separates each bar from pale ice',
];

export const PAYOFF_PILL_W = 158;
export const PAYOFF_PILL_H = 46;
export const PAYOFF_LIFT = QUIET_PAYOFF_LIFT;
export const HP_BAR_W = THIN_HP_W;
export const HP_BAR_H = THIN_HP_H;
export const HP_HEAD_CLEARANCE = THIN_HP_CLEARANCE;

// Where the payoff pill sits for a target tile centre:
// centred on the tile, clamped clear of the right panel,
// and lifted far enough that its lower edge clears the
// tallest enlarged figure standing on that tile.
export function payoffPillSpot(centre) {
  const x = Math.min(596, Math.max(16, centre.x - PAYOFF_PILL_W / 2));
  const y = Math.max(84, centre.y - PAYOFF_LIFT);
  return { x, y };
}

// How tall each kind stands at the enlarged cover scale,
// so the single health bar can sit above the whole
// silhouette instead of across a face or a horn.
const STANDING_HEIGHT = { wolf: 83, cub: 64, imp: 100, brute: 116, hag: 162 };
const CLASS_HEIGHT = {
  frostbow: 115, spearwarden: 112, lanternkeeper: 158, netcaster: 108,
};

export function hpBarSpot(unit) {
  const centre = tileCenter(unit.x, unit.y);
  const scale = unitScale(unit) * 0.66;
  const tall = CLASS_HEIGHT[unit.defId]
    || STANDING_HEIGHT[unit.kind] || 118;
  const top = centre.y + 10 - tall * scale - HP_HEAD_CLEARANCE;
  return { x: centre.x - HP_BAR_W / 2, y: Math.max(80, top) };
}

// The through-ice chip sits below the broken hole, smaller
// than the old banner across the board, so it names the
// fall without covering figures or a quarter of the sheet.
export const THROUGH_CHIP_W = 210;
export const THROUGH_CHIP_H = 30;
export function throughChipSpot(centre) {
  return { x: centre.x, y: centre.y + 63 };
}

// The miss pill is short, sits left of the board tip and
// ends well above the catalogue banner at y 522, so the
// two banners never touch and neither covers a figure.
export const MISS_PILL_LABEL = 'MISSED BY 6 · ICE TOOK IT';
export const MISS_PILL_CX = 272;
export const MISS_PILL_Y = 478;
export const MISS_PILL_H = 34;

function soleHealthBars(ctx) {
  let drawn = 0;
  withFloatingBoard(ctx, G, G.time || 0, () => {
    for (const unit of G.units || []) {
      if (!unit.alive || unit.hp <= 0) continue;
      const spot = hpBarSpot(unit);
      ctx.save();
      ctx.fillStyle = 'rgba(5,20,34,0.88)';
      ctx.beginPath();
      ctx.roundRect(spot.x - THIN_HP_PAD, spot.y - THIN_HP_PAD,
        HP_BAR_W + THIN_HP_PAD * 2, HP_BAR_H + THIN_HP_PAD * 2, 3);
      ctx.fill();
      ctx.restore();
      bar(ctx, spot.x, spot.y, HP_BAR_W, HP_BAR_H,
        unit.hp / unit.maxHp,
        unit.side === 'crew' ? '#5fd68a' : '#ff7a5c',
        'rgba(255,255,255,0.22)');
      drawn++;
    }
  });
  return drawn;
}

export function drawClearCoverFinish(ctx, scene) {
  if (scene !== 'battle') return 0;
  return soleHealthBars(ctx);
}
