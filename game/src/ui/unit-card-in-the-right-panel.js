// Selected crew card with a real portrait bust against the sunset.
import { G, selectedUnit } from '../engine/game-state-holds-the-whole-lake.js';
import { panel, bar, roundRect } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { weightDots } from '../engine/small-numbers-clamped-and-formatted.js';
import { classById } from '../data/catalog-classes-and-abilities.js';
import { drawUnitAt } from '../draw/draw-one-unit-in-full.js';
export const PANEL_X = 766;
export const PANEL_W = 248;
export function drawUnitCard(ctx) {
  const u = selectedUnit();
  panel(ctx, PANEL_X, 10, PANEL_W, 94);
  if (!u) return;
  const cls = classById(u.defId);
  ctx.save(); // portrait window: sunset, floe, the unit herself
  roundRect(ctx, PANEL_X + 9, 19, 66, 76, 10); ctx.clip();
  const g = ctx.createLinearGradient(0, 19, 0, 95);
  g.addColorStop(0, '#4a3a72'); g.addColorStop(0.62, '#c25a6e'); g.addColorStop(1, '#f2994a');
  ctx.fillStyle = g; ctx.fillRect(PANEL_X + 9, 19, 66, 76);
  ctx.beginPath(); ctx.ellipse(PANEL_X + 42, 98, 44, 13, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#cfe8f2'; ctx.fill();
  drawUnitAt(ctx, u, PANEL_X + 40, 100, 0.6, G.time, { hp: false, shadow: false });
  ctx.restore();
  roundRect(ctx, PANEL_X + 9, 19, 66, 76, 10);
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.2; ctx.stroke();
  text(ctx, u.name, PANEL_X + 86, 30, u.name.length > 11 ? 17 : 20, '#ffffff', 'left', 900);
  const level = 1 + Math.floor(G.battleNumber / 6);
  text(ctx, `${cls ? cls.role.toUpperCase() : 'CREW'} · LEVEL ${level}`, PANEL_X + 86, 52, 11.5, '#9fcbe2', 'left', 800);
  text(ctx, `HP ${u.hp}/${u.maxHp}`, PANEL_X + 86, 74, 15, '#ffd166', 'left', 900);
  text(ctx, `MOVE ${u.move}`, PANEL_X + 158, 74, 14, '#ffffff', 'left', 900);
  text(ctx, `RNG ${u.range[0]}-${u.range[1]}`, PANEL_X + 86, 92, 13, '#ffffff', 'left', 900);
  text(ctx, `WT ${weightDots(u.weight)}`, PANEL_X + 158, 92, 13, '#ffd166', 'left', 900);
  bar(ctx, PANEL_X + 86, 60, 148, 6, u.hp / u.maxHp, '#5fd68a');
}
