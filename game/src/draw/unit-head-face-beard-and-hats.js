// Heads with faces: brows, nose, beard colours, hats that name the class.
import { shadeColor, poly, circ, seg, SIL } from './unit-body-coat-belt-and-boots.js';
const BEARD = { lanternkeeper: '#f0e8d8', mender: '#cfd4da', icebreaker: '#7a4a26', hookhand: '#3a2c20', brute: '#4a3220' };
export function drawHead(ctx, x, y, s, u, sil) {
  const skin = sil ? SIL : u.skin, coat = sil ? SIL : u.color, dark = sil ? SIL : shadeColor(u.color, -46);
  const h = (u.hgt || 1) * s, hy = y - 95 * h, r = (u.kind === 'brute' ? 14.6 : 15) * s, id = u.defId || u.kind;
  if (u.kind === 'hag') // wild grey hair explodes around the face
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * (0.85 + i * 0.16);
      seg(ctx, x + Math.cos(a) * r, hy + Math.sin(a) * r * 0.6,
        x + Math.cos(a) * r * 2.5, hy + Math.sin(a) * r * 1.7 + 14 * s, 6 * s, sil ? SIL : '#aab3bd');
    }
  circ(ctx, x, hy, r, skin);
  ctx.strokeStyle = sil ? SIL : 'rgba(90,55,30,0.5)'; ctx.lineWidth = 1.6 * s; ctx.stroke();
  ell2(ctx, x - r * 0.55, hy + r * 0.45, r * 0.34, sil ? SIL : 'rgba(240,140,110,0.5)');
  ell2(ctx, x + r * 0.55, hy + r * 0.45, r * 0.34, sil ? SIL : 'rgba(240,140,110,0.5)');
  if (u.beard) { // beard to the belt, colour names the man
    const bc = sil ? SIL : (BEARD[id] || '#e8e2d4'), bl = u.kind === 'brute' ? 1.9 : 3.1;
    poly(ctx, [[x - r * 0.92, hy + r * 0.35], [x + r * 0.92, hy + r * 0.35],
      [x + r * 0.55, hy + r * (bl - 0.6)], [x, hy + r * bl], [x - r * 0.55, hy + r * (bl - 0.6)]], bc);
  }
  if (!sil) { // eyes, brows, nose, mouth: a face, not two dots
    const angry = u.side === 'foe';
    for (const d of [-1, 1]) {
      circ(ctx, x + d * r * 0.38, hy - r * 0.08, 2 * s, '#26221e');
      seg(ctx, x + d * r * 0.62, hy - r * (angry ? 0.32 : 0.42), x + d * r * 0.16, hy - r * (angry ? 0.5 : 0.46), 2.4 * s, '#4a3826');
    }
    seg(ctx, x, hy + r * 0.05, x - r * 0.14, hy + r * 0.42, 2 * s, 'rgba(150,95,55,0.8)');
    if (u.kind === 'hag') poly(ctx, [[x - 2 * s, hy + r * 0.2], [x + 7 * s, hy + r * 0.75], [x - 3 * s, hy + r * 0.6]], skin);
    if (!u.beard) {
      ctx.strokeStyle = '#8a5a38'; ctx.lineWidth = 2 * s;
      ctx.beginPath(); ctx.arc(x, hy + r * 0.34, r * 0.36, 0.3, Math.PI - 0.3); ctx.stroke();
    }
    if (u.kind === 'brute') for (const d of [-1, 1]) // tusks over the beard
      poly(ctx, [[x + d * r * 0.5, hy + r * 0.75], [x + d * r * 0.72, hy + r * 0.75], [x + d * r * 0.6, hy + r * 0.25]], '#f4ecd8');
  }
  const hat = u.hat || 'cap';
  if (hat === 'hood') { // deep hood with fur rim, face in shadow-light
    ctx.beginPath(); ctx.arc(x, hy - r * 0.15, r * 1.32, Math.PI * 0.92, Math.PI * 2.08);
    ctx.quadraticCurveTo(x + r * 1.45, hy + r * 1.5, x + r * 0.8, hy + r * 1.35);
    ctx.lineTo(x - r * 0.8, hy + r * 1.35);
    ctx.quadraticCurveTo(x - r * 1.45, hy + r * 1.5, x - r * 1.32, hy - r * 0.15);
    ctx.fillStyle = coat; ctx.fill();
    circ(ctx, x, hy + r * 0.08, r * 0.94, skin); // face sits inside the hood
    if (!sil) {
      for (const d of [-1, 1]) {
        circ(ctx, x + d * r * 0.36, hy, 2 * s, '#26221e');
        seg(ctx, x + d * r * 0.6, hy - r * 0.34, x + d * r * 0.15, hy - r * 0.4, 2.4 * s, '#4a3826');
      }
      ctx.strokeStyle = '#8a5a38'; ctx.lineWidth = 2 * s;
      ctx.beginPath(); ctx.arc(x, hy + r * 0.36, r * 0.34, 0.3, Math.PI - 0.3); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(x, hy - r * 0.1, r * 1.18, Math.PI * 1.02, Math.PI * 1.98);
    ctx.strokeStyle = sil ? SIL : '#e8dcc8'; ctx.lineWidth = 4.4 * s; ctx.stroke();
  } else if (hat === 'point') { // tall bent point, gold band, bell tip
    const bend = id === 'lanternkeeper' ? 14 : id === 'bellringer' ? -8 : 6;
    poly(ctx, [[x - r * 1.25, hy - r * 0.55], [x + bend * s, hy - r * 3.3], [x + r * 1.25, hy - r * 0.55]], coat);
    poly(ctx, [[x + bend * s, hy - r * 3.3], [x + r * 1.25, hy - r * 0.55], [x + r * 0.3, hy - r * 0.55]], dark);
    ctx.fillStyle = sil ? SIL : '#ffd166'; ctx.fillRect(x - r * 1.3, hy - r * 0.78, r * 2.6, 5 * s);
    circ(ctx, x + bend * s, hy - r * 3.3, 4 * s, sil ? SIL : '#ffd166');
  } else if (hat === 'helm') { // steel helm, nose guard, red plume sweeping back
    ctx.beginPath(); ctx.arc(x, hy - r * 0.2, r * 1.18, Math.PI, Math.PI * 2);
    ctx.lineTo(x + r * 1.18, hy + r * 0.25); ctx.lineTo(x - r * 1.18, hy + r * 0.25); ctx.closePath();
    ctx.fillStyle = sil ? SIL : '#8fa8bf'; ctx.fill();
    ctx.fillStyle = sil ? SIL : '#5d748c'; ctx.fillRect(x - r * 1.18, hy - r * 0.05, r * 2.36, 4.6 * s);
    ctx.fillRect(x - 2.4 * s, hy, 4.8 * s, r * 0.62);
    poly(ctx, [[x - 3 * s, hy - r * 1.35], [x + r * 1.5, hy - r * 1.9], [x + r * 1.75, hy - r * 0.8],
      [x + r * 0.4, hy - r * 1.1]], sil ? SIL : u.plume);
  } else if (hat === 'horns') { // horned helm, horns wide as shoulders
    for (const d of [-1, 1]) {
      ctx.strokeStyle = sil ? SIL : '#efe6d0'; ctx.lineWidth = 6.4 * s; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x + d * r * 0.85, hy - r * 0.7);
      ctx.quadraticCurveTo(x + d * r * 2.1, hy - r * 0.9, x + d * r * 2.05, hy - r * 2); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(x, hy - r * 0.25, r * 1.14, Math.PI, Math.PI * 2);
    ctx.lineTo(x + r * 1.14, hy + r * 0.2); ctx.lineTo(x - r * 1.14, hy + r * 0.2); ctx.closePath();
    ctx.fillStyle = sil ? SIL : '#7d8fa3'; ctx.fill();
    ctx.fillStyle = sil ? SIL : '#ffd166'; ctx.fillRect(x - r * 1.14, hy - r * 0.02, r * 2.28, 4 * s);
  } else { // fur cap with ear flaps and a pompom
    ctx.beginPath(); ctx.arc(x, hy - r * 0.3, r * 1.16, Math.PI, Math.PI * 2);
    ctx.lineTo(x + r * 1.16, hy + r * 0.1); ctx.lineTo(x - r * 1.16, hy + r * 0.1); ctx.closePath();
    ctx.fillStyle = coat; ctx.fill();
    ctx.fillStyle = sil ? SIL : '#e8dcc8'; ctx.fillRect(x - r * 1.16, hy - r * 0.12, r * 2.32, 5 * s);
    for (const d of [-1, 1]) ctx.fillRect(x + d * r * 1.02 - 3.4 * s, hy, 6.8 * s, r * 0.85);
    circ(ctx, x, hy - r * 1.5, 4.4 * s, sil ? SIL : u.plume);
  }
  if (id === 'scout') { // scarf streaming behind
    poly(ctx, [[x - r * 0.7, hy + r * 0.9], [x - r * 2.6, hy + r * 1.7], [x - r * 2.3, hy + r * 2.2], [x - r * 0.5, hy + r * 1.5]],
      sil ? SIL : '#c1442e');
  }
}
function ell2(ctx, cx, cy, r, fill) { circ(ctx, cx, cy, r, fill); }
