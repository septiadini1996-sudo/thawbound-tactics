// Chase depth finish: after the critic gaps closed, the frames
// still sat flatter than the champion raft scene. The sea had no
// foreground, the ledger floes had no hulls, and the codex
// selection did not glow. This pass adds near ice in the front
// corners of the battle water, hull walls and wave lines under
// every ledger floe, and a gold spotlight behind the selected
// codex figure. No system, count or rule moves.
import { G } from '../engine/game-state-holds-the-whole-lake.js';

export const CHASE_DEPTH_FIXES = [
  'foreground ice chunks give the battle sea depth',
  'ledger floes gain hull walls and wave lines',
  'selected codex figure stands in a gold spotlight',
];

function foregroundChunk(ctx, x, y, s, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  ctx.beginPath();
  ctx.ellipse(0, 16, 74, 15, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(4,30,55,0.4)';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-72, 8);
  ctx.lineTo(-30, -16);
  ctx.lineTo(34, -20);
  ctx.lineTo(74, 4);
  ctx.lineTo(40, 18);
  ctx.lineTo(-38, 18);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, -20, 0, 18);
  grad.addColorStop(0, '#f2fbff');
  grad.addColorStop(0.6, '#c4e6f5');
  grad.addColorStop(1, '#7fb8d9');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,140,190,0.9)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,160,205,0.7)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-44, 2);
  ctx.lineTo(-4, -8);
  ctx.lineTo(38, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-4, -8);
  ctx.lineTo(6, 12);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(240,252,255,0.9)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.arc(i * 30, 20, 13, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }
  ctx.restore();
  return 1;
}

function battleForeground(ctx) {
  let drawn = 0;
  drawn += foregroundChunk(ctx, 74, 500, 0.92, 1);
  drawn += foregroundChunk(ctx, 698, 496, 0.72, -1);
  drawn += foregroundChunk(ctx, 150, 150, 0.42, 1);
  ctx.strokeStyle = 'rgba(255,205,130,0.5)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const x = 250 + i * 46;
    const y = 498 + (i % 3) * 7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 24, y);
    ctx.stroke();
  }
  return drawn;
}

function ledgerHulls(ctx) {
  let drawn = 0;
  for (let i = 0; i < 6; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cx = 28 + col * 330 + 157;
    const cy = 158 + row * 172 + 66;
    ctx.beginPath();
    ctx.moveTo(cx - 92, cy + 6);
    ctx.lineTo(cx + 94, cy);
    ctx.lineTo(cx + 40, cy + 27);
    ctx.lineTo(cx - 48, cy + 25);
    ctx.closePath();
    ctx.strokeStyle = 'rgba(120,200,240,0.0)';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 70, cy + 16);
    ctx.lineTo(cx + 66, cy + 12);
    ctx.lineTo(cx + 40, cy + 27);
    ctx.lineTo(cx - 48, cy + 25);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, cy + 10, 0, cy + 28);
    grad.addColorStop(0, 'rgba(110,190,230,0.85)');
    grad.addColorStop(1, 'rgba(16,70,115,0.9)');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(190,235,255,0.85)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (let s = -2; s <= 2; s++) {
      ctx.beginPath();
      ctx.arc(cx + s * 34, cy + 31, 12, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
    }
    drawn++;
  }
  return drawn;
}

function codexSpotlight(ctx) {
  const index = G.codexClass || 0;
  const row = Math.floor(index / 8);
  const col = index % 8;
  const x = 82 + col * 123;
  const baseY = row === 0 ? 208 : 302;
  const glow = ctx.createRadialGradient(x, baseY - 34, 6, x, baseY - 34, 62);
  glow.addColorStop(0, 'rgba(255,209,102,0.34)');
  glow.addColorStop(1, 'rgba(255,209,102,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 62, baseY - 96, 124, 124);
  return 1;
}

export function drawChaseDepthFinish(ctx, scene) {
  if (scene === 'battle') return battleForeground(ctx);
  if (scene === 'ledger') return ledgerHulls(ctx);
  if (scene === 'codex') return codexSpotlight(ctx);
  return 0;
}
