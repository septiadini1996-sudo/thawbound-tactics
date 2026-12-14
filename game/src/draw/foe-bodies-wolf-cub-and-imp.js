// Beasts nothing like the crew: maned wolf, round cub, winged imp.
import { shadeColor, poly, circ, ell, seg, SIL } from './unit-body-coat-belt-and-boots.js';
export function drawBeast(ctx, x, y, s, u, sil) {
  const fur = sil ? SIL : u.color, dark = sil ? SIL : shadeColor(u.color, -48);
  const lite = sil ? SIL : shadeColor(u.color, 34), cub = u.kind === 'cub';
  if (cub) { // bear cub: round body, round ears, stub snout, big paws
    ell(ctx, x, y - 34 * s, 34 * s, 30 * s, fur);
    ell(ctx, x + 8 * s, y - 26 * s, 20 * s, 18 * s, lite);
    circ(ctx, x + 26 * s, y - 62 * s, 21 * s, fur);
    for (const d of [-1, 1]) { circ(ctx, x + 26 * s + d * 15 * s, y - 80 * s, 8.4 * s, dark); circ(ctx, x + 26 * s + d * 15 * s, y - 80 * s, 4 * s, lite); }
    ell(ctx, x + 40 * s, y - 54 * s, 12 * s, 8.6 * s, lite);
    if (!sil) { circ(ctx, x + 50 * s, y - 57 * s, 3.6 * s, '#26221e'); circ(ctx, x + 32 * s, y - 66 * s, 2.8 * s, '#26221e'); }
    for (const dx of [-24, 18]) ell(ctx, x + dx * s, y - 4 * s, 13 * s, 6.4 * s, dark);
    seg(ctx, x - 32 * s, y - 40 * s, x - 44 * s, y - 56 * s, 9 * s, dark);
    return;
  }
  // Wolf: long body, spiked mane, bushy tail up, jaws open on teeth.
  const by = y - 44 * s;
  seg(ctx, x - 46 * s, by - 6 * s, x - 72 * s, by - 34 * s, 13 * s, dark);
  seg(ctx, x - 72 * s, by - 34 * s, x - 62 * s, by - 8 * s, 10 * s, fur);
  for (const dx of [-38, -22, 26, 40]) {
    seg(ctx, x + dx * s, by + 16 * s, x + (dx + 3) * s, y - 4 * s, 9 * s, dark);
    ell(ctx, x + (dx + 6) * s, y - 3 * s, 8 * s, 4 * s, dark);
  }
  ell(ctx, x, by, 52 * s, 27 * s, fur);
  ell(ctx, x + 14 * s, by + 8 * s, 34 * s, 17 * s, dark);
  for (let i = 0; i < 6; i++) // mane spikes along the neck and back
    poly(ctx, [[x + (6 + i * 8) * s, by - 22 * s], [x + (12 + i * 8) * s, by - 40 * s], [x + (18 + i * 8) * s, by - 20 * s]], dark);
  const hx = x + 56 * s, hy = by - 20 * s;
  poly(ctx, [[hx - 16 * s, hy - 12 * s], [hx - 8 * s, hy - 34 * s], [hx + 2 * s, hy - 14 * s]], dark);
  poly(ctx, [[hx + 2 * s, hy - 14 * s], [hx + 12 * s, hy - 34 * s], [hx + 16 * s, hy - 10 * s]], dark);
  ell(ctx, hx, hy, 21 * s, 18 * s, fur);
  poly(ctx, [[hx + 12 * s, hy - 4 * s], [hx + 38 * s, hy + 3 * s], [hx + 14 * s, hy + 10 * s]], lite); // upper jaw
  poly(ctx, [[hx + 12 * s, hy + 12 * s], [hx + 32 * s, hy + 16 * s], [hx + 10 * s, hy + 19 * s]], dark); // lower jaw
  if (!sil) {
    circ(ctx, hx + 36 * s, hy + 2 * s, 4 * s, '#26221e');
    circ(ctx, hx + 8 * s, hy - 6 * s, 3 * s, '#ffb703');
    for (let i = 0; i < 3; i++) poly(ctx, [[hx + (18 + i * 7) * s, hy + 8 * s], [hx + (22 + i * 7) * s, hy + 8 * s], [hx + (20 + i * 7) * s, hy + 15 * s]], '#ffffff');
    ctx.fillStyle = '#c1442e'; ctx.fillRect(hx - 20 * s, hy + 10 * s, 26 * s, 6.4 * s);
  }
}
export function drawImp(ctx, x, y, s, u, sil, time) {
  const body = sil ? SIL : u.color, cy = y - 58 * s + Math.sin(time * 4 + u.bobSeed) * 5 * s;
  for (const d of [-1, 1]) { // bat wings, scalloped
    ctx.beginPath(); ctx.moveTo(x, cy - 10 * s);
    ctx.quadraticCurveTo(x + d * 44 * s, cy - 42 * s, x + d * 50 * s, cy - 8 * s);
    ctx.quadraticCurveTo(x + d * 36 * s, cy - 16 * s, x + d * 30 * s, cy + 2 * s);
    ctx.quadraticCurveTo(x + d * 16 * s, cy - 4 * s, x, cy + 6 * s);
    ctx.fillStyle = sil ? SIL : 'rgba(255,140,60,0.9)'; ctx.fill();
  }
  seg(ctx, x, cy + 26 * s, x - 14 * s, cy + 44 * s, 5 * s, body); // tail with spade tip
  poly(ctx, [[x - 14 * s, cy + 44 * s], [x - 24 * s, cy + 52 * s], [x - 8 * s, cy + 54 * s]], body);
  ell(ctx, x, cy + 14 * s, 18 * s, 23 * s, body);
  ell(ctx, x, cy + 20 * s, 11 * s, 14 * s, sil ? SIL : shadeColor(u.color, 40));
  circ(ctx, x, cy - 18 * s, 16 * s, body);
  for (const d of [-1, 1]) poly(ctx, [[x + d * 10 * s, cy - 30 * s], [x + d * 20 * s, cy - 50 * s], [x + d * 19 * s, cy - 24 * s]],
    sil ? SIL : '#7a2c14');
  if (!sil) for (const d of [-1, 1]) circ(ctx, x + d * 6 * s, cy - 19 * s, 2.8 * s, '#ffe9b8');
}
