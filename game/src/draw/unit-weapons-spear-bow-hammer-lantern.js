// Weapons at heroic scale: each one names its owner across the board.
import { lanternGlow } from './snowfall-and-lantern-glow.js';
import { poly, circ, seg, SIL } from './unit-body-coat-belt-and-boots.js';
export function drawWeapon(ctx, x, y, s, u, sil, time = 0) {
  const ink = sil ? SIL : '#4a3826', steel = sil ? SIL : '#d7e6f2';
  const b = (u.bulk || 1) * s, h = (u.hgt || 1) * s;
  const hx = x + 30 * b, hy = y - 54 * h, w = u.weapon || 'spear';
  if (w === 'spear') { // banner spear taller than the man
    seg(ctx, hx, y - 2 * s, hx, y - 128 * h, 4.6 * s, ink);
    poly(ctx, [[hx, y - 152 * h], [hx + 8 * s, y - 126 * h], [hx - 8 * s, y - 126 * h]], steel);
    poly(ctx, [[hx, y - 124 * h], [hx + 26 * s, y - 116 * h], [hx, y - 106 * h]], sil ? SIL : u.plume);
  } else if (w === 'bow') { // longbow drawn, arrow nocked at the foe
    ctx.strokeStyle = ink; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(hx - 6 * s, hy - 16 * s, 42 * s, -1.18, 1.18); ctx.stroke();
    const tx = hx - 6 * s + Math.cos(1.18) * 42 * s;
    seg(ctx, tx, hy - 16 * s - Math.sin(1.18) * 42 * s, tx, hy - 16 * s + Math.sin(1.18) * 42 * s, 1.8 * s,
      sil ? SIL : 'rgba(255,255,255,0.85)');
    seg(ctx, x - 16 * s, hy - 16 * s, hx + 38 * s, hy - 16 * s, 3.4 * s, ink);
    poly(ctx, [[hx + 48 * s, hy - 16 * s], [hx + 36 * s, hy - 21 * s], [hx + 36 * s, hy - 11 * s]], steel);
  } else if (w === 'hammer') { // maul with a head like a millstone
    seg(ctx, hx - 10 * s, hy + 26 * s, hx + 26 * s, hy - 40 * s, 6 * s, ink);
    ctx.save(); ctx.translate(hx + 30 * s, hy - 48 * s); ctx.rotate(0.48);
    ctx.fillStyle = sil ? SIL : '#93a7ba'; ctx.fillRect(-23 * s, -15 * s, 46 * s, 30 * s);
    ctx.fillStyle = sil ? SIL : '#67798c'; ctx.fillRect(4 * s, -15 * s, 19 * s, 30 * s);
    ctx.fillStyle = sil ? SIL : '#ffd166'; ctx.fillRect(-23 * s, -3 * s, 46 * s, 6 * s);
    ctx.restore();
  } else if (w === 'lantern' || w === 'staff') {
    seg(ctx, hx, y - 2 * s, hx, y - 116 * h, 4.6 * s, ink);
    if (w === 'lantern') { // caged lantern swinging from the pole, real glow
      if (!sil) lanternGlow(ctx, hx + 13 * s, y - 96 * h, time, 62 * s);
      seg(ctx, hx, y - 116 * h, hx + 13 * s, y - 112 * h, 3 * s, ink);
      ctx.fillStyle = sil ? SIL : '#3a2c18'; ctx.fillRect(hx + 2 * s, y - 112 * h, 22 * s, 32 * s);
      ctx.fillStyle = sil ? SIL : '#ffcf6e'; ctx.fillRect(hx + 6 * s, y - 107 * h, 14 * s, 22 * s);
      circ(ctx, hx + 13 * s, y - 96 * h, 4.6 * s, sil ? SIL : '#fff3c4');
    } else { // frost crystal staff, shards around the orb
      circ(ctx, hx, y - 124 * h, 9 * s, sil ? SIL : '#b8f1ff');
      for (let i = 0; i < 5; i++) {
        const a = i / 5 * Math.PI * 2;
        poly(ctx, [[hx + Math.cos(a) * 11 * s, y - 124 * h + Math.sin(a) * 11 * s],
          [hx + Math.cos(a) * 19 * s, y - 124 * h + Math.sin(a) * 19 * s],
          [hx + Math.cos(a + 0.5) * 11 * s, y - 124 * h + Math.sin(a + 0.5) * 11 * s]], sil ? SIL : '#7fd4ea');
      }
    }
  } else if (w === 'net') { // cast net billowing wide, weighted rim
    ctx.strokeStyle = sil ? SIL : 'rgba(225,248,238,0.95)'; ctx.lineWidth = 1.9 * s;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.moveTo(hx - 6 * s, hy - 38 * s + i * 14 * s);
      ctx.quadraticCurveTo(hx + 30 * s, hy - 26 * s + i * 14 * s, hx + 42 * s, hy - 44 * s + i * 15 * s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(hx + i * 10 * s, hy - 44 * s);
      ctx.quadraticCurveTo(hx + 8 * s + i * 10 * s, hy, hx + i * 10 * s, hy + 22 * s); ctx.stroke();
    }
    seg(ctx, hx - 12 * s, hy + 26 * s, hx + 2 * s, hy - 40 * s, 4 * s, ink);
  } else if (w === 'bell') { // hand bell big as a bucket, gold and ringing
    seg(ctx, hx, hy + 14 * s, hx, hy - 34 * s, 4.6 * s, ink);
    ctx.beginPath(); ctx.moveTo(hx - 17 * s, hy - 34 * s);
    ctx.quadraticCurveTo(hx, hy - 66 * s, hx + 17 * s, hy - 34 * s);
    ctx.lineTo(hx + 22 * s, hy - 20 * s); ctx.lineTo(hx - 22 * s, hy - 20 * s); ctx.closePath();
    ctx.fillStyle = sil ? SIL : '#f2b83c'; ctx.fill();
    ctx.fillStyle = sil ? SIL : '#c98a1d'; ctx.fillRect(hx - 22 * s, hy - 24 * s, 44 * s, 5 * s);
    circ(ctx, hx, hy - 14 * s, 5 * s, sil ? SIL : '#8a5a10');
  } else if (w === 'hook') { // boat hook with rope coil at the hip
    seg(ctx, hx, y - 2 * s, hx, y - 108 * h, 4.6 * s, ink);
    ctx.strokeStyle = steel; ctx.lineWidth = 5.4 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(hx + 11 * s, y - 114 * h, 13 * s, Math.PI * 0.9, Math.PI * 2.2); ctx.stroke();
    ctx.strokeStyle = sil ? SIL : '#c9a876'; ctx.lineWidth = 3.4 * s;
    ctx.beginPath(); ctx.arc(x - 26 * b, y - 50 * h, 10 * s, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x - 26 * b, y - 50 * h, 6 * s, 0, Math.PI * 2); ctx.stroke();
  } else if (w === 'sling') { // sling whirling overhead, stone ready
    ctx.strokeStyle = ink; ctx.lineWidth = 3.4 * s;
    ctx.beginPath(); ctx.moveTo(hx, hy - 6 * s);
    ctx.quadraticCurveTo(hx + 34 * s, hy - 44 * s, hx + 42 * s, hy - 12 * s); ctx.stroke();
    circ(ctx, hx + 42 * s, hy - 12 * s, 6.4 * s, sil ? SIL : '#93a7ba');
  }
  if (u.shield) { // kite shield planted like a door, ice diamond blazon
    const sx = x - 34 * b, sy = y - 52 * h;
    poly(ctx, [[sx, sy - 34 * s], [sx + 21 * s, sy - 22 * s], [sx + 19 * s, sy + 16 * s],
      [sx, sy + 38 * s], [sx - 19 * s, sy + 16 * s], [sx - 21 * s, sy - 22 * s]],
      sil ? SIL : u.color, sil ? SIL : '#d7e6f2', 3.4 * s);
    poly(ctx, [[sx, sy - 16 * s], [sx + 11 * s, sy], [sx, sy + 16 * s], [sx - 11 * s, sy]], sil ? SIL : '#e8f4fa');
  }
}
