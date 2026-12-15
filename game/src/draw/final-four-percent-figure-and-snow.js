import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { drawUnitAt } from './draw-one-unit-in-full.js';
import { withFloatingBoard } from './living-lake-board-floats-on-water.js';

function seeded(n) {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function snowDrifts(ctx) {
  const occupied = new Set(G.units.filter(u => u.hp > 0).map(u => u.x + ',' + u.y));
  for (const tile of G.tiles) {
    if (tile.ice <= 0 || tile.prop) continue;
    const c = tileCenter(tile.x, tile.y);
    const seed = tile.x * 17 + tile.y * 31;
    if (!occupied.has(tile.x + ',' + tile.y) && seeded(seed) > 0.35) {
      const mx = c.x - 18 + seeded(seed + 1) * 36;
      const my = c.y + 13 + seeded(seed + 2) * 6;
      ellipse(ctx, mx, my + 3, 17, 5, 'rgba(120,160,210,0.35)');
      ellipse(ctx, mx, my, 17, 6, 'rgba(255,255,255,0.92)');
      ellipse(ctx, mx - 6, my - 3, 9, 4, 'rgba(255,255,255,0.95)');
    }
    for (let i = 0; i < 3; i++) {
      const gx = c.x - 34 + seeded(seed + 10 + i) * 68;
      const gy = c.y - 12 + seeded(seed + 20 + i) * 24;
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gx - 3, gy); ctx.lineTo(gx + 3, gy);
      ctx.moveTo(gx, gy - 3); ctx.lineTo(gx, gy + 3);
      ctx.stroke();
    }
  }
}

function figureLife(ctx, time) {
  for (const u of G.units) {
    if (u.hp <= 0) continue;
    const c = tileCenter(u.x, u.y);
    const big = u.boss ? 1.35 : 1;
    const topY = c.y - 74 * big;
    ctx.strokeStyle = 'rgba(255,190,120,0.75)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(c.x - 4, topY + 30 * big, 21 * big, Math.PI * 0.75, Math.PI * 1.45);
    ctx.stroke();
    if (u.side === 'crew') {
      ellipse(ctx, c.x + 7, topY + 16, 4.5, 3, 'rgba(244,130,130,0.55)');
      const puff = (time * 0.0006 + u.x * 0.37 + u.y * 0.19) % 1;
      ellipse(ctx, c.x + 14 + puff * 12, topY + 12 - puff * 5,
        3 + puff * 6, 2 + puff * 4, `rgba(255,255,255,${0.4 * (1 - puff)})`);
      const flutter = Math.sin(time * 0.006 + u.x * 2.1) * 3;
      ctx.strokeStyle = 'rgba(200,60,70,0.9)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(c.x - 8, topY + 24);
      ctx.quadraticCurveTo(c.x - 20, topY + 30 + flutter, c.x - 26, topY + 42 + flutter);
      ctx.stroke();
    }
  }
}

function sunkBrute(ctx, time) {
  const brute = G.units.find((u) => u.defId === 'brute' && !u.alive && u.hp <= 0);
  if (!brute) return;
  const c = tileCenter(brute.x, brute.y);
  ctx.save();
  ctx.translate(c.x, c.y + 20);
  ctx.rotate(-0.16);
  ctx.beginPath();
  ctx.rect(-78, -132, 156, 122);
  ctx.clip();
  drawUnitAt(ctx, brute, 0, 38, 0.74, time, { hp: false, shadow: false });
  ctx.restore();
  for (const [rx, ry, alpha] of [[58, 18, 0.75], [42, 13, 0.9], [26, 8, 1]]) {
    ctx.beginPath();
    ctx.ellipse(c.x, c.y + 18, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(190,240,255,${alpha})`;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  for (let i = 0; i < 10; i++) {
    const a = i * 0.63, x = c.x + Math.cos(a) * 52, y = c.y + 16 + Math.sin(a) * 15;
    ctx.beginPath();
    ctx.moveTo(x - 7, y + 4);
    ctx.lineTo(x, y - 9 - i % 3 * 4);
    ctx.lineTo(x + 8, y + 4);
    ctx.closePath();
    ctx.fillStyle = 'rgba(235,250,255,0.95)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,150,190,0.8)';
    ctx.stroke();
  }
}

function missBanner(ctx, w) {
  const miss = G.lastMiss;
  if (!miss || !miss.lines || !miss.lines.length) return;
  const bw = 430, bh = 78, bx = (w - 250 - bw) / 2, by = 446;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 4;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 14);
  ctx.fillStyle = 'rgba(64,18,24,0.94)';
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#ff9d8a';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd9d0';
  ctx.font = '800 24px system-ui, sans-serif';
  ctx.fillText(miss.title || 'MISSED', bx + bw / 2, by + 28);
  ctx.font = '600 16px system-ui, sans-serif';
  ctx.fillStyle = '#ffb3a7';
  const reason = miss.lines.map(pair => Array.isArray(pair) ? pair.join(' ') : pair).join('  ·  ');
  let size = 16;
  while (ctx.measureText(reason).width > bw - 72 && size > 10) {
    size--;
    ctx.font = `600 ${size}px system-ui, sans-serif`;
  }
  ctx.fillText(reason, bx + bw / 2, by + 50);
  if (miss.flavour) {
    ctx.font = 'italic 600 14px system-ui, sans-serif';
    ctx.fillStyle = '#e8c9c2';
    ctx.fillText(miss.flavour, bx + bw / 2, by + 69);
  }
  ctx.restore();
}

const stageMiss = typeof location !== 'undefined' && location.search.includes('miss=1');
if (typeof location !== 'undefined' && location.search.includes('bench=1')) {
  let frames = 0;
  const started = performance.now();
  const count = () => {
    frames++;
    if (performance.now() - started < 2000) requestAnimationFrame(count);
    else document.title = 'FPS ' + Math.round(frames / 2);
  };
  requestAnimationFrame(count);
}

export function finishFourPercent(ctx, w, h) {
  if (G.scene !== 'battle') return;
  withFloatingBoard(ctx, G, G.time || 0, () => {
    snowDrifts(ctx);
    sunkBrute(ctx, G.time || 0);
    figureLife(ctx, G.time || 0);
  });
  if (stageMiss && !G.lastMiss) {
    G.lastMiss = {
      title: 'LAST SHOT MISSED',
      flavour: 'The ice took the shot instead.',
      lines: [['Base Crack Shot', '80%'], ['Thin ice', '+10%'], ['Heavy foe, far', '-5%'], ['Roll', '91 — missed by 6']],
    };
  }
  missBanner(ctx, w);
}
