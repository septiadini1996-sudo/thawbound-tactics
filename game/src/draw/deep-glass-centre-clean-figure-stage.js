// Deep glass centre, clean figure stage. The champion raft
// reads warm and solid because its centre is deep material,
// not pale wash, and every figure stands on a clear stage.
// Our board centre still bleached toward white, so figures
// floated on brightness instead of standing on ice. This
// pass sinks a blue glass heart into every empty tile, the
// weaker the ice the deeper the blue, with one bright facet
// edge catching the sunset. Occupied tiles stay untouched,
// so no figure is ever washed. Under each living figure a
// thin team-colour foot ring and a darker contact core say
// whose side stands there before the eye reads the sprite.
// Codex plinths gain the same contact core, and the ledger
// corners take a warm vignette so the campaign page feels
// printed, not pasted. Presentation only; no rule moves.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { tileCenter, TILE_W, TILE_H }
  from '../engine/isometric-grid-math-for-the-lake.js';

export const GLASS_STAGE_FIXES = [
  'empty tiles sink a blue glass heart, weaker ice deeper',
  'one bright facet edge per tile catches the sunset',
  'occupied tiles untouched so figures never wash out',
  'team-colour foot ring under every living figure',
  'darker contact core grounds figure and codex plinth',
];

export const GLASS_HEART_ALPHA = 0.34;
export const FOOT_RING_WIDTH = 2.4;

// Depth of blue for a tile: strong ice stays pale, thin ice
// shows the lake through it. Pure, so the selftest can pin
// the direction without a canvas.
export function glassDepth(ice) {
  const clamped = Math.max(0, Math.min(100, ice));
  return (100 - clamped) / 100;
}

function glassHeart(ctx, cx, cy, ice) {
  const depth = glassDepth(ice);
  const w = TILE_W * 0.34;
  const h = TILE_H * 0.34;
  const grad = ctx.createLinearGradient(cx, cy - h, cx, cy + h);
  grad.addColorStop(0, `rgba(120,205,240,${0.10 + depth * 0.16})`);
  grad.addColorStop(1, `rgba(16,84,150,${GLASS_HEART_ALPHA * (0.45 + depth)})`);
  ctx.beginPath();
  ctx.moveTo(cx, cy - h);
  ctx.lineTo(cx + w, cy);
  ctx.lineTo(cx, cy + h);
  ctx.lineTo(cx - w, cy);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  // Sunset facet: the upper-left edge only, one clean stroke.
  ctx.beginPath();
  ctx.moveTo(cx - w, cy);
  ctx.lineTo(cx, cy - h);
  ctx.lineTo(cx + w * 0.55, cy - h * 0.45);
  ctx.strokeStyle = 'rgba(255,224,170,0.55)';
  ctx.lineWidth = 1.6;
  ctx.lineJoin = 'round';
  ctx.stroke();
  return 1;
}

function footStage(ctx, cx, cy, side) {
  ctx.beginPath();
  ctx.ellipse(cx + 3, cy + 16, 30, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(8,38,66,0.38)';
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx, cy + 15, 34, 10.5, 0, 0, Math.PI * 2);
  ctx.strokeStyle = side === 'crew'
    ? 'rgba(94,234,212,0.75)' : 'rgba(255,138,101,0.75)';
  ctx.lineWidth = FOOT_RING_WIDTH;
  ctx.stroke();
  return 1;
}

function battleGlass(ctx) {
  let drawn = 0;
  const units = Array.isArray(G.units) ? G.units : [];
  const occupied = new Set(
    units.filter((u) => u && u.hp > 0).map((u) => u.x + ',' + u.y));
  if (Array.isArray(G.tiles)) {
    for (const row of G.tiles) {
      for (const tile of row) {
        if (!tile || occupied.has(tile.x + ',' + tile.y)) continue;
        if (tile.ice <= 0) continue;
        const c = tileCenter(tile.x, tile.y);
        drawn += glassHeart(ctx, c.x, c.y, tile.ice);
      }
    }
  }
  for (const unit of units) {
    if (!unit || unit.hp <= 0 || unit.alive === false) continue;
    const c = tileCenter(unit.x, unit.y);
    drawn += footStage(ctx, c.x, c.y, unit.side);
  }
  return drawn;
}

function codexStage(ctx) {
  let drawn = 0;
  for (let i = 0; i < 16; i++) {
    const row = Math.floor(i / 8);
    const col = i % 8;
    const x = 82 + col * 123;
    const baseY = row === 0 ? 208 : 302;
    ctx.beginPath();
    ctx.ellipse(x + 2, baseY + 6, 34, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(4,18,34,0.45)';
    ctx.fill();
    drawn += 1;
  }
  return drawn;
}

function ledgerVignette(ctx) {
  const grad = ctx.createRadialGradient(512, 300, 240, 512, 320, 720);
  grad.addColorStop(0, 'rgba(255,170,90,0)');
  grad.addColorStop(1, 'rgba(40,14,40,0.30)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 640);
  return 1;
}

export function drawGlassStageFinish(ctx, scene) {
  if (scene === 'battle') return battleGlass(ctx);
  if (scene === 'codex') return codexStage(ctx);
  if (scene === 'ledger') return ledgerVignette(ctx);
  return 0;
}
