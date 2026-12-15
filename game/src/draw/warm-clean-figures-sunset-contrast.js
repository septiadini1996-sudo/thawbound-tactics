// Warm clean finish: the blind critics kept naming the same last
// gap against the champion raft. Our catalogue, payoff and printed
// decision already match or beat his numbers, but his wooden board
// is warm against a cool sea, so every figure pops in one glance,
// while our pale ice, pale coats and bright cyan water all sit at
// the same temperature and the eye has to work. This pass gives
// the scene one warm key light and lets the cold stay cold: a low
// gold glow on the sunset side of the sky and water, a warm rim
// arc on the sunset side of every living figure, a faint warm
// reflection pooled on the ice under each figure's feet, and a
// gold catch-light along the two front edges of the ice sheet
// where the low sun would strike the slab. The codex figures get
// the same rim and a warm plinth line so the roster reads as one
// crew under one light. Presentation only: no score logic, no
// physics, no seeded randomness, no counts, no layout moves.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';

export const WARM_CLEAN_FIXES = [
  'one warm key light on the sunset side of sky and water',
  'warm rim arc on the sunset side of every living figure',
  'warm reflection pooled on the ice under every figure',
  'gold catch-light along the front edges of the ice sheet',
  'codex figures share the same rim and warm plinth line',
];

export const WARM_RIM_ALPHA = 0.34;
export const WARM_GLOW_ALPHA = 0.16;

// The low sun sits off the left horizon, so the warm side of
// every figure is its left side. One open arc, never a closed
// outline: a closed ring would read as a selection marker and
// fight the gold and red decision rings already on the board.
function rimArc(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, Math.PI * 0.8, Math.PI * 1.3);
  ctx.strokeStyle = `rgba(255,196,110,${WARM_RIM_ALPHA})`;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.stroke();
  return 1;
}

function warmPool(ctx, x, y, rx, ry) {
  const glow = ctx.createRadialGradient(x, y, 2, x, y, rx);
  glow.addColorStop(0, 'rgba(255,190,105,0.30)');
  glow.addColorStop(1, 'rgba(255,190,105,0)');
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  ctx.translate(-x, -y);
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return 1;
}

// Battle: warm key light first, clipped to the world side of
// the frame so the navy panels keep their clean cold contrast,
// then the figure rims and pools, then the slab catch-light.
function battleWarmth(ctx) {
  let drawn = 0;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 792, 640);
  ctx.clip();
  const sun = ctx.createRadialGradient(120, 128, 10, 120, 128, 460);
  sun.addColorStop(0, `rgba(255,176,92,${WARM_GLOW_ALPHA + 0.1})`);
  sun.addColorStop(0.55, `rgba(255,150,90,${WARM_GLOW_ALPHA * 0.55})`);
  sun.addColorStop(1, 'rgba(255,150,90,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 792, 640);
  const deep = ctx.createLinearGradient(0, 430, 0, 640);
  deep.addColorStop(0, 'rgba(6,34,64,0)');
  deep.addColorStop(1, 'rgba(6,34,64,0.34)');
  ctx.fillStyle = deep;
  ctx.fillRect(0, 430, 792, 210);
  ctx.restore();
  drawn += 2;
  if (Array.isArray(G.units)) {
    for (const unit of G.units) {
      if (!unit || unit.alive === false) continue;
      const c = tileCenter(unit.x, unit.y);
      drawn += warmPool(ctx, c.x - 6, c.y + 15, 42, 11);
      drawn += rimArc(ctx, c.x - 3, c.y - 34, 27, 40);
    }
  }
  // Front slab edges: left corner to bottom corner to right
  // corner of the sheet, struck gold where the sun catches it.
  const left = { x: 8, y: 316 };
  const bottom = { x: 428, y: 504 };
  const right = { x: 784, y: 342 };
  ctx.beginPath();
  ctx.moveTo(left.x, left.y);
  ctx.lineTo(bottom.x, bottom.y);
  ctx.lineTo(right.x, right.y);
  ctx.strokeStyle = 'rgba(255,205,130,0.75)';
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(left.x, left.y + 7);
  ctx.lineTo(bottom.x, bottom.y + 7);
  ctx.lineTo(right.x, right.y + 7);
  ctx.strokeStyle = 'rgba(255,170,95,0.35)';
  ctx.lineWidth = 5;
  ctx.stroke();
  drawn += 2;
  return drawn;
}

// Codex: sixteen figures, two rows of eight, same warm rim on
// the sunset side and one warm plinth line under each figure so
// the roster stops reading as cold cut-outs on a dark panel.
function codexWarmth(ctx) {
  let drawn = 0;
  for (let i = 0; i < 16; i++) {
    const row = Math.floor(i / 8);
    const col = i % 8;
    const x = 82 + col * 123;
    const baseY = row === 0 ? 208 : 302;
    drawn += warmPool(ctx, x - 4, baseY + 4, 40, 9);
    drawn += rimArc(ctx, x - 3, baseY - 40, 25, 38);
    ctx.beginPath();
    ctx.moveTo(x - 38, baseY + 9);
    ctx.lineTo(x + 38, baseY + 9);
    ctx.strokeStyle = 'rgba(255,205,130,0.5)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.stroke();
    drawn++;
  }
  return drawn;
}

// Ledger: the warm grade low over the whole frame, and each
// lake floe glazed blue glass with a gold front edge, the same
// material as the battle sheet, so the six cards stop reading
// as flat white paper diamonds. The glaze stays translucent:
// cabin, nets, rope coils, barrels, chain and hull still show
// through it, only colder and deeper than before.
function ledgerWarmth(ctx) {
  const sun = ctx.createRadialGradient(140, 90, 10, 140, 90, 560);
  sun.addColorStop(0, 'rgba(255,176,92,0.14)');
  sun.addColorStop(1, 'rgba(255,176,92,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 1024, 640);
  let drawn = 1;
  for (let i = 0; i < 6; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cx = 185 + col * 330;
    const cy = 224 + row * 172;
    const glass = ctx.createLinearGradient(cx, cy - 40, cx, cy + 36);
    glass.addColorStop(0, 'rgba(190,230,250,0.30)');
    glass.addColorStop(0.6, 'rgba(90,170,225,0.34)');
    glass.addColorStop(1, 'rgba(30,105,175,0.42)');
    ctx.beginPath();
    ctx.moveTo(cx - 108, cy);
    ctx.lineTo(cx, cy - 40);
    ctx.lineTo(cx + 108, cy);
    ctx.lineTo(cx, cy + 36);
    ctx.closePath();
    ctx.fillStyle = glass;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 108, cy);
    ctx.lineTo(cx, cy + 36);
    ctx.lineTo(cx + 108, cy);
    ctx.strokeStyle = 'rgba(255,205,130,0.8)';
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 60, cy - 14);
    ctx.lineTo(cx - 18, cy + 2);
    ctx.lineTo(cx + 34, cy - 10);
    ctx.strokeStyle = 'rgba(240,252,255,0.55)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    drawn++;
  }
  return drawn;
}

export function drawWarmCleanFinish(ctx, scene) {
  if (scene === 'battle') return battleWarmth(ctx);
  if (scene === 'codex') return codexWarmth(ctx);
  if (scene === 'ledger') return ledgerWarmth(ctx);
  return 0;
}
