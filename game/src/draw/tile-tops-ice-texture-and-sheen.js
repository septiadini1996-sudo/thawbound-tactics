import { tileCorners, tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { terrainById } from '../data/catalog-foes-bosses-lakes.js';
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `rgb(${r},${g},${b})`;
}
export function drawTileTop(ctx, tile, time) {
  const corners = tileCorners(tile.x, tile.y);
  const c = tileCenter(tile.x, tile.y);
  const base = terrainById(tile.terrain).color;
  const checker = (tile.x + tile.y) % 2 === 0 ? 6 : -4;
  const grad = ctx.createLinearGradient(c.x - 46, c.y - 23, c.x + 46, c.y + 23);
  grad.addColorStop(0, shade(base, checker + 14));
  grad.addColorStop(0.55, shade(base, checker));
  grad.addColorStop(1, shade(base, checker - 16));
  ctx.beginPath();
  corners.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,150,180,0.65)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  // Blue veins and trapped bubbles, seeded per tile.
  ctx.strokeStyle = 'rgba(110,180,215,0.5)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 3; i++) {
    const seed = tile.crackSeed + i * 131;
    const sx = c.x + ((seed % 41) - 20);
    const sy = c.y + ((seed % 17) - 8);
    ctx.beginPath();
    ctx.moveTo(sx - 16, sy + 5);
    ctx.quadraticCurveTo(sx, sy - 4, sx + 18, sy + 3);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  for (let i = 0; i < 4; i++) {
    const seed = tile.crackSeed + i * 57;
    ctx.beginPath();
    ctx.arc(c.x + ((seed % 53) - 26), c.y + ((seed % 21) - 10), 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  // Warm sunset sheen sweeping slowly.
  const sheen = 0.05 + 0.04 * Math.sin(time * 0.8 + tile.x * 0.7 + tile.y);
  ctx.fillStyle = `rgba(255,180,100,${sheen})`;
  ctx.beginPath();
  corners.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.closePath();
  ctx.fill();
}
