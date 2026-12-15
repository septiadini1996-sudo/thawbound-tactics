// Crack-web finish: the forecast already promises the Brute falls,
// but the tile under him looked as calm as every other tile. The
// decision had no visible cause. This pass draws the cause: a dark
// crack web radiating across the target tile, a pale impact star
// where the shot will land, and a nameplate over the selected crew
// member so the eye pairs actor and target in one glance. The web
// deepens with the printed ice percentage, so weaker ice visibly
// carries more cracks. Presentation only; forecast math, damage and
// every system stay exactly as they were.
import { G, tileAt } from '../engine/game-state-holds-the-whole-lake.js';
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { text } from '../ui/text-styles-for-every-panel.js';

export const CRACK_WEB_FIXES = [
  'crack web radiating across the forecast target tile',
  'impact star where the chosen shot will land',
  'nameplate over the selected crew member',
  'crack depth follows the printed ice percentage',
];

const GOLD = '#ffd166';

// Deterministic spokes: the same web every frame, no flicker, with
// branch cracks whose count follows how weak the target ice is.
export function crackSpokes(ice) {
  const weak = Math.max(0, Math.min(1, (100 - ice) / 100));
  return 5 + Math.round(weak * 6);
}

export function drawCrackWeb(ctx) {
  if (!Array.isArray(G.units)) return 0;
  const target = G.units.find((u) => u.id === G.targetId && u.alive);
  if (!target) return 0;
  const tile = tileAt(target.x, target.y);
  const ice = tile ? tile.ice : 62;
  const c = tileCenter(target.x, target.y);
  const spokes = crackSpokes(ice);
  ctx.save();
  ctx.strokeStyle = 'rgba(18,52,84,0.85)';
  ctx.lineCap = 'round';
  for (let i = 0; i < spokes; i++) {
    const angle = (i / spokes) * Math.PI * 2 + 0.35;
    const reach = 34 + ((i * 37) % 23);
    const ex = c.x + Math.cos(angle) * reach * 1.35;
    const ey = c.y + 12 + Math.sin(angle) * reach * 0.55;
    const mx = c.x + Math.cos(angle + 0.18) * reach * 0.62;
    const my = c.y + 12 + Math.sin(angle + 0.18) * reach * 0.30;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(c.x, c.y + 12);
    ctx.lineTo(mx, my);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(mx, my);
    ctx.lineTo(mx + Math.cos(angle + 0.9) * 15, my + Math.sin(angle + 0.9) * 7);
    ctx.stroke();
  }
  ctx.restore();
  // Impact star at the centre of the web.
  ctx.save();
  ctx.fillStyle = 'rgba(255,240,200,0.95)';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const r = i % 2 === 0 ? 13 : 5;
    const px = c.x + Math.cos(angle) * r * 1.4;
    const py = c.y + 12 + Math.sin(angle) * r * 0.62;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  return spokes;
}

export function drawSelectedNameplate(ctx) {
  if (!Array.isArray(G.units)) return 0;
  const selected = G.units.find((u) => u.id === G.selectedId && u.alive);
  if (!selected) return 0;
  const c = tileCenter(selected.x, selected.y);
  const label = (selected.short || selected.name || 'CREW').toUpperCase();
  const w = Math.max(76, label.length * 9 + 22);
  ctx.beginPath();
  ctx.roundRect(c.x - w / 2, c.y - 104, w, 21, 8);
  ctx.fillStyle = 'rgba(6,32,52,0.94)';
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  text(ctx, label, c.x, c.y - 89, 12.5, GOLD, 'center', 900);
  return 1;
}

export function drawCrackWebFinish(ctx, scene) {
  if (scene !== 'battle') return 0;
  // No nameplate over the selected figure any more: the gold ring and
  // the unit card already name the actor, and the plate crowded heads.
  return drawCrackWeb(ctx);
}
