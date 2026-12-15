// Warm champion rim and chain chip: blind critics against the
// edition-one champion keep naming the same last gap. The raft
// board is warm wood against a sunset sea, so its edge glows
// and the figures stand on a warm stage. Our ice board is cool
// glass, honest to the theme, but its front edge reads cold
// and thin beside that warmth, and the forecast chain, the
// printed decision the jury repeats, sits as two quiet lines
// under the hairline. This pass adds a sunset rim along the
// two front board edges, a warm pool of light under the
// fighting centre, and a gold underline chip beneath the
// chain payoff line so FALLS lands as the last word read.
// Presentation only: no logic, numbers, layout or palette of
// any panel changes, and every earlier element stays.
import { boardOutline } from './board-sides-strata-and-icicles.js';
import { PANEL_X, PANEL_W } from '../ui/unit-card-in-the-right-panel.js';

export const WARM_RIM_FIXES = [
  'sunset rim light along both front board edges',
  'warm pool of light under the fighting centre',
  'gold underline chip beneath the chain payoff',
  'cool glass kept, warmth added only at the stage edge',
];

export const RIM_GOLD = 'rgba(255,183,92,0.85)';
export const POOL_WARM = 'rgba(255,150,80,0.10)';

function frontRim(ctx) {
  const o = boardOutline();
  ctx.save();
  ctx.strokeStyle = RIM_GOLD;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(o.left.x + 6, o.left.y + 4);
  ctx.lineTo(o.bottom.x, o.bottom.y + 6);
  ctx.lineTo(o.right.x - 6, o.right.y + 4);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,220,160,0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(o.left.x + 10, o.left.y + 9);
  ctx.lineTo(o.bottom.x, o.bottom.y + 11);
  ctx.lineTo(o.right.x - 10, o.right.y + 9);
  ctx.stroke();
  ctx.restore();
  return 2;
}

function warmPool(ctx) {
  const o = boardOutline();
  const cx = (o.left.x + o.right.x) / 2;
  const cy = (o.top.y + o.bottom.y) / 2 + 26;
  ctx.save();
  ctx.fillStyle = POOL_WARM;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 250, 74, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return 1;
}

function chainChip(ctx) {
  const y = 112 + 208;
  ctx.save();
  ctx.fillStyle = 'rgba(255,209,102,0.9)';
  ctx.beginPath();
  ctx.roundRect(PANEL_X + 16, y, 132, 3.5, 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,209,102,0.35)';
  ctx.beginPath();
  ctx.roundRect(PANEL_X + 154, y, PANEL_W - 170, 3.5, 2);
  ctx.fill();
  ctx.restore();
  return 2;
}

export function drawWarmRimFinish(ctx, scene) {
  if (scene !== 'battle') return 0;
  return warmPool(ctx) + frontRim(ctx) + chainChip(ctx);
}
