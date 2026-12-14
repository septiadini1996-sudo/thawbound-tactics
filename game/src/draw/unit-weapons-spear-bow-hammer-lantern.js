import { lanternGlow } from './snowfall-and-lantern-glow.js';
export function drawWeapon(ctx, x, y, s, unit, silhouette, time = 0) {
  const ink = silhouette ? '#241a3e' : '#4a3826';
  const steel = silhouette ? '#241a3e' : '#cfdbe6';
  const hx = x + 28 * s;
  const hy = y - 40 * s;
  ctx.lineCap = 'round';
  const line = (x1, y1, x2, y2, w, color = ink) => {
    ctx.strokeStyle = color; ctx.lineWidth = w * s;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  };
  const w = unit.weapon || 'spear';
  if (w === 'spear') {
    line(hx, y - 4 * s, hx, y - 104 * s, 4);
    ctx.beginPath();
    ctx.moveTo(hx, y - 122 * s); ctx.lineTo(hx + 7 * s, y - 102 * s); ctx.lineTo(hx - 7 * s, y - 102 * s);
    ctx.closePath(); ctx.fillStyle = steel; ctx.fill();
    ctx.fillStyle = silhouette ? ink : unit.plume;
    ctx.beginPath();
    ctx.moveTo(hx, y - 100 * s); ctx.lineTo(hx + 20 * s, y - 94 * s); ctx.lineTo(hx, y - 86 * s);
    ctx.closePath(); ctx.fill();
  } else if (w === 'bow') {
    ctx.strokeStyle = ink; ctx.lineWidth = 4 * s;
    ctx.beginPath(); ctx.arc(hx - 4 * s, hy - 8 * s, 30 * s, -1.15, 1.15); ctx.stroke();
    const tx = hx - 4 * s + Math.cos(-1.15) * 30 * s;
    line(tx, hy - 8 * s + Math.sin(-1.15) * 30 * s, tx, hy - 8 * s + Math.sin(1.15) * 30 * s, 1.6,
      silhouette ? ink : 'rgba(255,255,255,0.8)');
    line(x - 6 * s, hy - 8 * s, hx + 26 * s, hy - 8 * s, 3);
  } else if (w === 'hammer') {
    line(hx - 6 * s, hy + 16 * s, hx + 12 * s, hy - 34 * s, 5);
    ctx.save(); ctx.translate(hx + 14 * s, hy - 40 * s); ctx.rotate(0.5);
    ctx.fillStyle = silhouette ? ink : '#8d99ae';
    ctx.fillRect(-17 * s, -11 * s, 34 * s, 22 * s);
    ctx.fillStyle = silhouette ? ink : '#6d7d90';
    ctx.fillRect(2 * s, -11 * s, 15 * s, 22 * s);
    ctx.restore();
  } else if (w === 'lantern' || w === 'staff') {
    line(hx, y - 2 * s, hx, y - 92 * s, 4);
    if (w === 'lantern') {
      if (!silhouette) lanternGlow(ctx, hx + 10 * s, y - 78 * s, time, 52 * s);
      line(hx, y - 92 * s, hx + 10 * s, y - 90 * s, 2.6);
      ctx.fillStyle = silhouette ? ink : '#3a2c18';
      ctx.fillRect(hx + 2 * s, y - 90 * s, 16 * s, 24 * s);
      ctx.fillStyle = silhouette ? ink : '#ffcf6e';
      ctx.fillRect(hx + 5 * s, y - 86 * s, 10 * s, 16 * s);
    } else {
      ctx.fillStyle = silhouette ? ink : '#b8f1ff';
      ctx.beginPath(); ctx.arc(hx, y - 98 * s, 7 * s, 0, Math.PI * 2); ctx.fill();
    }
  } else if (w === 'net') {
    ctx.strokeStyle = silhouette ? ink : 'rgba(220,240,230,0.9)';
    ctx.lineWidth = 1.8 * s;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(hx - 4 * s, hy - 26 * s + i * 11 * s);
      ctx.quadraticCurveTo(hx + 22 * s, hy - 18 * s + i * 11 * s, hx + 30 * s, hy - 30 * s + i * 12 * s);
      ctx.stroke();
    }
    line(hx - 8 * s, hy + 18 * s, hx + 4 * s, hy - 30 * s, 3.4);
  } else if (w === 'bell') {
    line(hx, hy + 10 * s, hx, hy - 30 * s, 4);
    ctx.beginPath();
    ctx.moveTo(hx - 13 * s, hy - 30 * s);
    ctx.quadraticCurveTo(hx, hy - 52 * s, hx + 13 * s, hy - 30 * s);
    ctx.lineTo(hx + 16 * s, hy - 20 * s); ctx.lineTo(hx - 16 * s, hy - 20 * s);
    ctx.closePath();
    ctx.fillStyle = silhouette ? ink : '#ffd166'; ctx.fill();
  } else if (w === 'hook') {
    line(hx, y - 2 * s, hx, y - 84 * s, 4);
    ctx.strokeStyle = steel; ctx.lineWidth = 4.4 * s;
    ctx.beginPath(); ctx.arc(hx + 8 * s, y - 90 * s, 10 * s, Math.PI * 0.9, Math.PI * 2.15); ctx.stroke();
  } else if (w === 'sling') {
    ctx.strokeStyle = ink; ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.quadraticCurveTo(hx + 24 * s, hy - 26 * s, hx + 30 * s, hy - 6 * s);
    ctx.stroke();
    ctx.fillStyle = silhouette ? ink : '#8d99ae';
    ctx.beginPath(); ctx.arc(hx + 30 * s, hy - 6 * s, 5 * s, 0, Math.PI * 2); ctx.fill();
  }
  if (unit.shield) {
    const sx = x - 32 * s;
    const sy = y - 42 * s;
    ctx.beginPath(); ctx.arc(sx, sy, 19 * s, 0, Math.PI * 2);
    ctx.fillStyle = silhouette ? ink : unit.color; ctx.fill();
    ctx.strokeStyle = silhouette ? ink : '#d7e6f2'; ctx.lineWidth = 3 * s; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sx, sy - 10 * s); ctx.lineTo(sx + 8 * s, sy);
    ctx.lineTo(sx, sy + 10 * s); ctx.lineTo(sx - 8 * s, sy);
    ctx.closePath();
    ctx.fillStyle = silhouette ? ink : '#e8f4fa'; ctx.fill();
  }
}
