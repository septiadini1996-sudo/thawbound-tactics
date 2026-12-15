// Character richness: one readable signature per class at TIPWATER figure size.
// Silhouette first (backpack, bell, stone, quiver), then face life, then cloth.
// Drawn over the body so every class names itself without a label.
import { poly, circ, ell, seg, SIL, shadeColor } from './unit-body-coat-belt-and-boots.js';

export function drawCharacterRichness(ctx, x, y, s, u, sil, time = 0) {
  const id = u.defId || u.kind, b = s * (u.bulk || 1), h = s * (u.hgt || 1);
  const C = (c) => (sil ? SIL : c), trim = C(u.trim || '#ffd166');
  const ink = C('rgba(16,18,44,0.9)'), gold = C('#ffd166'), steel = C('#cfe0ea');
  const leather = C('#6b4423'), rope = C('#c9a86a'), white = C('#fff6e2');
  const shY = y - 80 * h, hipY = y - 48 * h, hy = y - 95 * h, r = 15 * s;
  const sway = sil ? 0 : Math.sin(time * 2.6 + (u.bobSeed || 0)) * 3 * s;

  // --- signature silhouette behind the shoulders ---
  if (id === 'frostbow' || id === 'archer') { // quiver with three arrow heads
    poly(ctx, [[x - 30 * b, shY - 16 * s], [x - 18 * b, shY - 20 * s], [x - 14 * b, hipY], [x - 26 * b, hipY]], leather, ink, 2 * s);
    for (const dx of [-27, -22, -17]) {
      seg(ctx, x + dx * b, shY - 14 * s, x + (dx - 3) * b, shY - 34 * s, 2.4 * s, rope);
      poly(ctx, [[x + (dx - 6) * b, shY - 32 * s], [x + dx * b, shY - 32 * s], [x + (dx - 3) * b, shY - 40 * s]], steel, ink, 1.4 * s);
    }
  }
  if (id === 'bellringer') { // bell on a back pole, the class in one shape
    seg(ctx, x - 24 * b, hipY, x - 24 * b, shY - 44 * s, 4 * s, leather);
    poly(ctx, [[x - 36 * b, shY - 26 * s], [x - 12 * b, shY - 26 * s], [x - 17 * b, shY - 46 * s], [x - 31 * b, shY - 46 * s]], gold, ink, 2.2 * s);
    circ(ctx, x - 24 * b, shY - 21 * s, 4 * s, C('#b8860b'));
  }
  if (id === 'stonehaul') { // anchor stone carried on the back, chain over shoulder
    ell(ctx, x - 26 * b, shY - 6 * s, 15 * s, 19 * s, C('#77879a'), 0.3);
    circ(ctx, x - 26 * b, shY - 20 * s, 5 * s, C('#4c5a6a'));
    for (let i = 0; i < 5; i++) circ(ctx, x + (-16 + i * 8) * b, shY + (2 + i * 6) * s, 2.6 * s, steel);
  }
  if (id === 'icebreaker') { // ice shard trophy + huge pauldron
    poly(ctx, [[x - 34 * b, shY + 6 * s], [x - 22 * b, shY - 40 * s], [x - 14 * b, shY + 2 * s]], C('#bfe6f5'), ink, 2 * s);
    ell(ctx, x + 24 * b, shY + 2 * s, 13 * s, 10 * s, steel);
    seg(ctx, x + 15 * b, shY - 2 * s, x + 33 * b, shY - 2 * s, 2.4 * s, ink);
  }
  if (id === 'spearwarden') { // pauldron pair + chest diamond emblem
    ell(ctx, x - 24 * b, shY + 2 * s, 11 * s, 9 * s, steel);
    ell(ctx, x + 24 * b, shY + 2 * s, 11 * s, 9 * s, steel);
    poly(ctx, [[x, shY + 12 * s], [x + 8 * b, shY + 22 * s], [x, shY + 32 * s], [x - 8 * b, shY + 22 * s]], trim, ink, 1.8 * s);
  }
  if (id === 'netcaster') { // net draped over one shoulder, grid readable
    for (let i = 0; i < 4; i++) {
      seg(ctx, x + (-30 + i * 7) * b, shY - 4 * s, x + (-24 + i * 7) * b, hipY + 8 * s, 1.6 * s, rope);
      seg(ctx, x - 31 * b, shY + (2 + i * 9) * s, x - 8 * b, shY + (8 + i * 9) * s, 1.6 * s, rope);
    }
    circ(ctx, x - 20 * b, hipY + 10 * s, 4 * s, gold);
  }
  if (id === 'lanternkeeper') { // warm halo + tall collar points
    if (!sil) { const g = ctx.createRadialGradient(x + 34 * b, hipY, 2, x + 34 * b, hipY, 34 * s);
      g.addColorStop(0, 'rgba(255,190,90,0.5)'); g.addColorStop(1, 'rgba(255,190,90,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + 34 * b, hipY, 34 * s, 0, 7); ctx.fill(); }
    poly(ctx, [[x - 16 * b, shY + 4 * s], [x - 20 * b, shY - 18 * s], [x - 6 * b, shY - 4 * s]], trim, ink, 1.8 * s);
    poly(ctx, [[x + 16 * b, shY + 4 * s], [x + 20 * b, shY - 18 * s], [x + 6 * b, shY - 4 * s]], trim, ink, 1.8 * s);
  }
  if (id === 'mender') { // satchel with bold cross + flowing scarf
    poly(ctx, [[x + 18 * b, hipY - 6 * s], [x + 38 * b, hipY - 2 * s], [x + 36 * b, hipY + 20 * s], [x + 17 * b, hipY + 16 * s]], white, ink, 2 * s);
    ctx.fillStyle = C('#d64545');
    ctx.fillRect(x + 25 * b, hipY + 1 * s, 5 * s, 14 * s); ctx.fillRect(x + 20.5 * b, hipY + 5.5 * s, 14 * s, 5 * s);
  }
  if (id === 'scout' || id === 'runner') { // long trailing scarf, speed in the silhouette
    poly(ctx, [[x - 8 * b, shY - 2 * s], [x - 46 * b, shY + 8 * s + sway], [x - 44 * b, shY + 18 * s + sway], [x - 6 * b, shY + 10 * s]], trim, ink, 2 * s);
    seg(ctx, x - 12 * b, hy - 6 * s, x + 12 * b, hy - 6 * s, 4 * s, leather); // goggle band
  }
  if (id === 'sledrunner') { // rope coil + sled runner under the boots
    for (let i = 0; i < 3; i++) { ctx.strokeStyle = rope; ctx.lineWidth = 2.4 * s;
      ctx.beginPath(); ctx.arc(x - 26 * b, hipY + 2 * s, (9 - i * 2.6) * s, 0, 7); ctx.stroke(); }
    seg(ctx, x - 34 * b, y - 1 * s, x + 34 * b, y - 1 * s, 4 * s, leather);
    seg(ctx, x + 34 * b, y - 1 * s, x + 42 * b, y - 9 * s, 4 * s, leather);
  }
  if (id === 'hookhand') { // the hook itself, big and curved
    ctx.strokeStyle = steel; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x + 38 * b, hipY - 16 * s, 11 * s, -0.4, 3.6); ctx.stroke();
    seg(ctx, x + 31 * b, hipY - 2 * s, x + 36 * b, hipY - 12 * s, 5 * s, leather);
  }
  if (id === 'coalcook') { // apron, ladle, steam curls
    poly(ctx, [[x - 13 * b, shY + 14 * s], [x + 13 * b, shY + 14 * s], [x + 16 * b, hipY + 18 * s], [x - 16 * b, hipY + 18 * s]], white, ink, 1.8 * s);
    seg(ctx, x + 30 * b, hipY - 18 * s, x + 38 * b, hipY + 6 * s, 3.4 * s, steel);
    ell(ctx, x + 29 * b, hipY - 22 * s, 7 * s, 5 * s, steel);
    if (!sil) for (const dx of [-8, 2]) { ctx.strokeStyle = 'rgba(255,246,226,0.8)'; ctx.lineWidth = 2.4 * s;
      ctx.beginPath(); ctx.arc(x + dx * b, hy - r - 12 * s, 6 * s, 3.4, 6.2); ctx.stroke(); }
  }
  if (id === 'brute') { // spiked pauldron, horn rings, scarred belly
    ell(ctx, x - 30 * b, shY + 4 * s, 15 * s, 12 * s, C('#5a4632'));
    for (const dx of [-40, -30, -20]) poly(ctx, [[x + (dx - 4) * b, shY - 4 * s], [x + (dx + 4) * b, shY - 4 * s], [x + dx * b, shY - 18 * s]], steel, ink, 1.6 * s);
    seg(ctx, x - 8 * b, hipY + 2 * s, x + 10 * b, hipY + 14 * s, 2.6 * s, C('rgba(120,40,30,0.85)'));
    circ(ctx, x - 17 * b, hy - 12 * s, 4 * s, gold); circ(ctx, x + 17 * b, hy - 12 * s, 4 * s, gold);
  }
  if (id === 'hag') { // shawl fringe + crystal staff head
    for (let i = 0; i < 6; i++) seg(ctx, x + (-22 + i * 9) * b, hipY + 12 * s, x + (-24 + i * 9) * b, hipY + 26 * s, 3 * s, trim);
    poly(ctx, [[x + 36 * b, shY - 44 * s], [x + 44 * b, shY - 30 * s], [x + 36 * b, shY - 16 * s], [x + 28 * b, shY - 30 * s]], C('#b388ff'), ink, 2 * s);
  }

  // --- cloth life shared by all: fur collar, coat fold, mitten cuffs ---
  ell(ctx, x, shY + 3 * s, 17 * b, 6.5 * s, white);
  seg(ctx, x - 4 * b, shY + 12 * s, x - 7 * b, hipY + 16 * s, 2.2 * s, C('rgba(16,18,44,0.45)'));
  seg(ctx, x + 6 * b, shY + 12 * s, x + 9 * b, hipY + 16 * s, 2.2 * s, C('rgba(255,220,170,0.5)'));

  // --- face life: bigger eyes with glint, brow, nose, cold breath ---
  if (!sil && id !== 'hag') {
    for (const d of [-1, 1]) {
      circ(ctx, x + d * r * 0.38, hy - r * 0.05, 2.9 * s, '#241a12');
      circ(ctx, x + d * r * 0.38 + 1 * s, hy - r * 0.16, 1.1 * s, '#fff6e2');
      seg(ctx, x + d * r * 0.16, hy - r * 0.42, x + d * r * 0.58, hy - r * (id === 'brute' ? 0.3 : 0.46), 2.6 * s, '#3a2a18');
    }
    seg(ctx, x, hy + r * 0.08, x - 1.6 * s, hy + r * 0.34, 2 * s, 'rgba(150,90,55,0.8)');
    const puff = 0.5 + 0.5 * Math.sin(time * 1.7 + (u.bobSeed || 0) * 3);
    ell(ctx, x + r * 1.15, hy + r * 0.55, (4 + puff * 4) * s, (2.6 + puff * 2) * s, 'rgba(240,248,255,0.55)');
  }
}
