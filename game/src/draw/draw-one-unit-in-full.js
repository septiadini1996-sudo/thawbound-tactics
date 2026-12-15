import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { drawBody } from './unit-body-coat-belt-and-boots.js';
import { drawHead } from './unit-head-face-beard-and-hats.js';
import { drawWeapon } from './unit-weapons-spear-bow-hammer-lantern.js';
import { drawBeast, drawImp } from './foe-bodies-wolf-cub-and-imp.js';
import { drawContactShadow, drawHpLabel } from './unit-hp-label-and-contact-shadow.js';
import { finishUnit } from './material-finish-ice-wood-and-fur.js';
import { drawCharacterRichness } from './character-richness-per-class.js';
import { drawCelFinish } from './figure-cel-finish-clean-silhouette.js';
const SHAPE = { // [bulk, height] per class: slim scout to broad icebreaker
  spearwarden: [1.14, 1], frostbow: [0.82, 1.09], lanternkeeper: [0.9, 1.13], icebreaker: [1.32, 0.98],
  netcaster: [0.96, 1.02], mender: [0.9, 1.06], scout: [0.8, 1.03], sledrunner: [0.94, 1],
  bellringer: [0.92, 1.08], stonehaul: [1.24, 0.99], hookhand: [1.02, 1.04], coalcook: [1.12, 0.97],
};
const FOE_LOOK = {
  brute: { hat: 'horns', weapon: 'hammer', beard: true, bulk: 1.48, hgt: 0.94, skin: '#d99a68' },
  hag: { hat: 'point', weapon: 'staff', beard: false, bulk: 0.84, hgt: 1.16, skin: '#c9b8a3' },
  archer: { hat: 'hood', weapon: 'bow', beard: false, bulk: 0.86, hgt: 1.06 },
  runner: { hat: 'cap', weapon: 'hook', beard: false, bulk: 0.9, hgt: 1.02 },
};
export function unitScale(u) {
  if (u.boss) return 1.34;
  if (u.kind === 'wolf') return 1.12;
  if (u.kind === 'cub' || u.kind === 'imp') return 1.08;
  if (u.kind === 'brute') return 1.22;
  return [0, 1.04, 1.09, 1.14, 1.19][u.weight] || 1.09;
}
export function lookOf(u) {
  if (u.side === 'foe') return { ...u, ...(FOE_LOOK[u.kind] || FOE_LOOK.brute) };
  const [bulk, hgt] = SHAPE[u.defId] || [1, 1];
  return { ...u, bulk, hgt };
}
export function drawUnitAt(ctx, unit, x, y, s, time, opts = {}) {
  const sil = !!opts.silhouette, look = lookOf(unit);
  const sink = sil ? 0 : Math.min(1, unit.fallT || 0);
  const yy = y + (sil ? 0 : Math.sin(time * 2.6 + unit.bobSeed) * 2) + sink * 58 * s;
  ctx.save();
  if (sink > 0) {
    ctx.beginPath(); ctx.rect(x - 90 * s, y - 190 * s, 180 * s, 202 * s); ctx.clip();
    ctx.globalAlpha = 1 - sink * 0.18;
    // Tilt around the figure itself, never the canvas
    // origin: the old pivot swung the fallen body off
    // the board and left the broken hole empty.
    ctx.translate(x + Math.sin(sink * 9) * 5 * s, y);
    ctx.rotate(sink * 0.16);
    ctx.translate(-x, -y);
  }
  if (!sil && opts.shadow !== false) drawContactShadow(ctx, x, y, s * (look.bulk || 1));
  if (!sil && opts.outline !== false) {
    // Bold black outer contour, stronger than v26 (Cio 15:33 WIB): the
    // silhouette stamped in eight directions behind the figure, near-black
    // and wide, so every figure reads at a glance on the snow.
    const r = Math.max(2.4, 5.2 * s);
    for (let a = 0; a < 8; a++) {
      const t = a * Math.PI / 4;
      drawUnitAt(ctx, unit, x + Math.cos(t) * r, yy + Math.sin(t) * r, s, time,
        { silhouette: true, hp: false, shadow: false, outline: false });
    }
  }
  if (unit.kind === 'wolf' || unit.kind === 'cub') drawBeast(ctx, x, yy, s, unit, sil);
  else if (unit.kind === 'imp') drawImp(ctx, x, yy, s, unit, sil, time);
  else {
    drawWeapon(ctx, x, yy, s, look, sil, time);
    drawBody(ctx, x, yy, s, look, sil);
    drawHead(ctx, x, yy, s, look, sil);
    if (look.shield) drawWeapon(ctx, x, yy, s, { ...look, weapon: 'none' }, sil, time);
  }
  if (unit.kind !== 'wolf' && unit.kind !== 'cub' && unit.kind !== 'imp')
    drawCharacterRichness(ctx, x, yy, s, look, sil, time);
  drawCelFinish(ctx, x, yy, s, look, sil);
  finishUnit(ctx, x, yy, s, unit, sil);
  ctx.restore();
  if (!sil && opts.hp !== false && unit.alive) {
    const tall = unit.kind === 'wolf' ? 92 : unit.kind === 'cub' ? 96 : unit.kind === 'imp' ? 118 : 146 * (look.hgt || 1);
    drawHpLabel(ctx, unit, x, Math.max(84, yy - tall * s));
  }
}
export function drawUnitOnTile(ctx, unit, time) {
  const c = tileCenter(unit.x, unit.y);
  // Figures drawn once at full clean scale, never
  // redrawn larger over themselves by a finish pass.
  // No health bar here: the clear-cover pass draws
  // the single bar last, clear of every head.
  drawUnitAt(ctx, unit, c.x, c.y + 10, unitScale(unit) * 0.66, time,
    { hp: false });
}
