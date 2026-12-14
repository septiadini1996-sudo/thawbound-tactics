import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { text } from '../ui/text-styles-for-every-panel.js';
export function drawCracks(ctx, tile, time) {
  const c = tileCenter(tile.x, tile.y);
  if (tile.ice <= 0) {
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, 40, 19, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#0a3d55';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, 27, 12, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#062a3d';
    ctx.fill();
    ctx.strokeStyle = '#e8f6fc';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(160,220,240,0.7)';
    ctx.lineWidth = 1.6;
    const ripple = 12 + Math.sin(time * 2.4 + tile.crackSeed) * 4;
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, ripple + 12, (ripple + 12) / 2, 0, 0, Math.PI * 2);
    ctx.stroke();
    return;
  }
  const severity = tile.ice < 30 ? 3 : tile.ice < 50 ? 2 : tile.ice < 72 ? 1 : 0;
  if (!severity) return;
  ctx.strokeStyle = severity === 3 ? 'rgba(16,44,74,0.95)' : severity === 2 ? 'rgba(36,84,124,0.72)' : 'rgba(60,120,165,0.3)';
  ctx.lineWidth = severity === 3 ? 2.6 : 1.6;
  const arms = 2 + severity * 2;
  for (let i = 0; i < arms; i++) {
    const ang = (i / arms) * Math.PI * 2 + (tile.crackSeed % 10) / 6;
    const len = 14 + severity * 9 + ((tile.crackSeed + i * 37) % 12);
    const pulse = severity === 3 ? Math.sin(time * 5 + i) * 2 : 0;
    ctx.beginPath();
    ctx.moveTo(c.x, c.y);
    ctx.lineTo(c.x + Math.cos(ang) * (len + pulse), c.y + Math.sin(ang) * (len + pulse) * 0.5);
    ctx.stroke();
    if (severity >= 2) {
      const mx = c.x + Math.cos(ang) * len * 0.6;
      const my = c.y + Math.sin(ang) * len * 0.3;
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.lineTo(mx + Math.cos(ang + 0.9) * 12, my + Math.sin(ang + 0.9) * 6);
      ctx.stroke();
    }
  }
  if (tile.terrain === 'melt-pool') {
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, 26, 12, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(70,170,205,0.55)';
    ctx.fill();
  }
  if (severity === 3) text(ctx, `${tile.ice}%`, c.x, c.y + 16, 11, '#c1442e', 'center', 900);
}
