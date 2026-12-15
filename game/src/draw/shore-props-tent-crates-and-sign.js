// Shore camp at building scale: tent, crate stack, barrels, sign, sled.
import { text } from '../ui/text-styles-for-every-panel.js';
import { poly, ell, seg } from './unit-body-coat-belt-and-boots.js';
const shadow = (ctx, x, y, w) => ell(ctx, x + 6, y + 4, w, w * 0.2, 'rgba(10,40,60,0.4)');
export function drawTent(ctx, x, y, s = 1) {
  shadow(ctx, x, y, 52 * s);
  poly(ctx, [[x - 52 * s, y], [x, y - 68 * s], [x + 52 * s, y]], '#e8dcc0', '#8a6d45', 2.4);
  poly(ctx, [[x, y - 68 * s], [x + 52 * s, y], [x + 14 * s, y]], '#c9b48c');
  poly(ctx, [[x - 52 * s, y], [x, y - 68 * s], [x - 30 * s, y]], 'rgba(255,190,120,0.35)');
  poly(ctx, [[x - 16 * s, y], [x, y - 46 * s], [x + 16 * s, y]], '#4a3826');
  poly(ctx, [[x - 16 * s, y], [x, y - 46 * s], [x - 4 * s, y]], '#ffcf6e');
  seg(ctx, x, y - 68 * s, x, y - 84 * s, 3, '#6e4a26');
  poly(ctx, [[x, y - 84 * s], [x + 22 * s, y - 78 * s], [x, y - 71 * s]], '#c1442e');
  for (const d of [-1, 1]) seg(ctx, x + d * 40 * s, y - 16 * s, x + d * 58 * s, y, 2, 'rgba(90,70,45,0.8)');
}
export function drawCrate(ctx, x, y, s = 1) {
  shadow(ctx, x, y, 20 * s);
  ctx.fillStyle = '#b07a45'; ctx.fillRect(x - 17 * s, y - 30 * s, 34 * s, 30 * s);
  ctx.fillStyle = '#96652f'; ctx.fillRect(x + 4 * s, y - 30 * s, 13 * s, 30 * s);
  ctx.strokeStyle = '#6e4a26'; ctx.lineWidth = 2.2; ctx.strokeRect(x - 17 * s, y - 30 * s, 34 * s, 30 * s);
  seg(ctx, x - 17 * s, y - 30 * s, x + 17 * s, y, 2.2, '#6e4a26');
  seg(ctx, x + 17 * s, y - 30 * s, x - 17 * s, y, 2.2, '#6e4a26');
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(x - 17 * s, y - 33 * s, 34 * s, 4 * s);
}
export function drawBarrel(ctx, x, y, s = 1) {
  shadow(ctx, x, y, 17 * s);
  ell(ctx, x, y - 19 * s, 16 * s, 20 * s, '#8f5a2a');
  ell(ctx, x - 5 * s, y - 22 * s, 7 * s, 15 * s, '#a8763e');
  ctx.strokeStyle = '#3a3a42'; ctx.lineWidth = 2.6;
  for (const dy of [-30, -19, -8]) { ctx.beginPath(); ctx.ellipse(x, y + dy * s, 16 * s, 4.6 * s, 0, 0, Math.PI); ctx.stroke(); }
  ell(ctx, x, y - 38 * s, 13 * s, 4 * s, '#c9a876');
}
export function drawThinIceSign(ctx, x, y) {
  shadow(ctx, x, y, 26);
  ctx.fillStyle = '#6e4a26'; ctx.fillRect(x - 3.4, y - 44, 6.8, 46);
  ctx.fillStyle = '#b07a45'; ctx.fillRect(x - 40, y - 74, 80, 32);
  ctx.strokeStyle = '#5d3a18'; ctx.lineWidth = 2.4; ctx.strokeRect(x - 40, y - 74, 80, 32);
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillRect(x - 40, y - 78, 80, 5);
  text(ctx, 'THIN ICE', x, y - 58, 15, '#2e1f0e', 'center', 900);
}
export function drawCabin(ctx, x, y, s = 1) { // log cabin, lit window, snow roof, chimney smoke
  shadow(ctx, x, y, 58 * s);
  ctx.fillStyle = '#6e4525'; ctx.fillRect(x - 46 * s, y - 52 * s, 92 * s, 52 * s);
  for (let i = 0; i < 5; i++) seg(ctx, x - 46 * s, y - (10 + i * 10) * s, x + 46 * s, y - (10 + i * 10) * s, 2.4 * s, 'rgba(46,28,12,0.6)');
  poly(ctx, [[x + 30 * s, y - 52 * s], [x + 46 * s, y - 52 * s], [x + 46 * s, y], [x + 30 * s, y]], '#59371e');
  poly(ctx, [[x - 56 * s, y - 50 * s], [x, y - 92 * s], [x + 56 * s, y - 50 * s]], '#4a2c18');
  poly(ctx, [[x - 56 * s, y - 50 * s], [x, y - 92 * s], [x + 10 * s, y - 50 * s]], '#f2f7fb');
  poly(ctx, [[x, y - 92 * s], [x + 56 * s, y - 50 * s], [x + 10 * s, y - 50 * s]], '#d8e8f2');
  ctx.fillStyle = '#5d4a3a'; ctx.fillRect(x + 26 * s, y - 92 * s, 13 * s, 26 * s);
  for (let i = 0; i < 3; i++) ell(ctx, x + (34 + i * 7) * s, y - (100 + i * 13) * s, (6 + i * 3) * s, (4 + i * 2) * s, 'rgba(240,240,248,0.55)');
  ctx.fillStyle = '#ffcf6e'; ctx.fillRect(x - 34 * s, y - 40 * s, 20 * s, 20 * s);
  ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 2.4 * s; ctx.strokeRect(x - 34 * s, y - 40 * s, 20 * s, 20 * s);
  seg(ctx, x - 24 * s, y - 40 * s, x - 24 * s, y - 20 * s, 2 * s, '#3a2410');
  ctx.fillStyle = '#3a2410'; ctx.fillRect(x + 8 * s, y - 38 * s, 20 * s, 38 * s);
  circ2(ctx, x + 23 * s, y - 19 * s, 2.2 * s, '#ffd166');
}
function circ2(ctx, x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); }
export function drawSled(ctx, x, y, s = 1) {
  shadow(ctx, x, y, 44 * s);
  ctx.strokeStyle = '#7a4a26'; ctx.lineWidth = 4.4 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 42 * s, y); ctx.lineTo(x + 36 * s, y);
  ctx.quadraticCurveTo(x + 54 * s, y - 2 * s, x + 52 * s, y - 18 * s); ctx.stroke();
  ctx.fillStyle = '#a8763e'; ctx.fillRect(x - 38 * s, y - 20 * s, 72 * s, 9 * s);
  ctx.fillStyle = '#c1442e'; ctx.fillRect(x - 28 * s, y - 38 * s, 42 * s, 19 * s);
  ctx.fillStyle = '#e8dcc0'; ctx.fillRect(x - 28 * s, y - 38 * s, 42 * s, 6 * s);
  seg(ctx, x + 40 * s, y - 14 * s, x + 62 * s, y - 30 * s, 2.6, '#c9a876');
}
