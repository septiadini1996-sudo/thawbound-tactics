import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { textShadow } from '../ui/text-styles-for-every-panel.js';
export function updateFx(dt) {
  for (const p of G.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
    p.life -= dt;
  }
  G.particles = G.particles.filter((p) => p.life > 0);
  for (const f of G.floaters) {
    f.y -= 34 * dt;
    f.life -= dt;
  }
  G.floaters = G.floaters.filter((f) => f.life > 0);
  G.shake = Math.max(0, G.shake - dt * 14);
}
export function drawFx(ctx) {
  for (const p of G.particles) {
    ctx.globalAlpha = Math.min(1, p.life * 1.6);
    ctx.fillStyle = p.color;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.x * 0.05);
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  for (const f of G.floaters) {
    ctx.globalAlpha = Math.min(1, f.life);
    textShadow(ctx, f.text, f.x, f.y, f.text.length > 8 ? 17 : 20, f.color, 'center', 900);
  }
  ctx.globalAlpha = 1;
}
