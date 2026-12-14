import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { drawBody } from './unit-body-coat-belt-and-boots.js';
import { drawHead } from './unit-head-face-beard-and-hats.js';
import { drawWeapon } from './unit-weapons-spear-bow-hammer-lantern.js';
import { drawBeast, drawImp } from './foe-bodies-wolf-cub-and-imp.js';
import { drawContactShadow, drawHpLabel } from './unit-hp-label-and-contact-shadow.js';
const FOE_LOOK = {
  brute: { hat: 'horns', weapon: 'hammer', beard: true },
  hag: { hat: 'point', weapon: 'lantern', beard: true },
  archer: { hat: 'hood', weapon: 'bow', beard: false },
  runner: { hat: 'cap', weapon: 'hook', beard: false },
};
export function unitScale(unit) {
  return unit.boss ? 1.42 : unit.weight >= 4 ? 1.34 : unit.weight <= 1 ? 1.08 : 1.18;
}
export function drawUnitAt(ctx, unit, x, y, s, time, opts = {}) {
  const silhouette = !!opts.silhouette;
  const bob = silhouette ? 0 : Math.sin(time * 2.6 + unit.bobSeed) * 2.2;
  const yy = y + bob;
  if (!silhouette) drawContactShadow(ctx, x, y, s);
  if (unit.kind === 'wolf' || unit.kind === 'cub') {
    drawBeast(ctx, x, yy, s, unit, silhouette);
  } else if (unit.kind === 'imp') {
    drawImp(ctx, x, yy, s, unit, silhouette, time);
  } else {
    const look = unit.side === 'foe' ? { ...unit, ...(FOE_LOOK[unit.kind] || FOE_LOOK.brute) } : unit;
    drawWeapon(ctx, x, yy, s, look, silhouette, time);
    drawBody(ctx, x, yy, s, look, silhouette);
    drawHead(ctx, x, yy, s, look, silhouette);
    if (look.shield) drawWeapon(ctx, x, yy, s, { ...look, weapon: 'none' }, silhouette, time);
  }
  if (!silhouette && opts.hp !== false) {
    const top = Math.max(80, yy - (unit.kind === 'wolf' || unit.kind === 'cub' ? 84 : 130) * s);
    drawHpLabel(ctx, unit, x, top);
  }
}
export function drawUnitOnTile(ctx, unit, time) {
  const c = tileCenter(unit.x, unit.y);
  drawUnitAt(ctx, unit, c.x, c.y + 8, unitScale(unit), time);
}
