// Paint helpers and crew body.
export const SIL = '#241a3e';
export function shadeColor(hex, amt) {
  if (!hex.startsWith('#')) return hex;
  const n = parseInt(hex.slice(1), 16), cl = (v) => Math.max(0, Math.min(255, v));
  return `rgb(${cl((n >> 16) + amt)},${cl(((n >> 8) & 255) + amt)},${cl((n & 255) + amt)})`;
}
export function poly(ctx, pts, fill, stroke, lw = 2) {
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
export function circ(ctx, cx, cy, r, fill) {
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
}
export function ell(ctx, cx, cy, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
}
export function seg(ctx, x1, y1, x2, y2, w, color) {
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
export function richColor(hex) { // push muted cloth toward sunset saturation
  if (!hex || !hex.startsWith('#')) return hex;
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = (r + g + b) / 3, f = (v) => Math.max(0, Math.min(255, Math.round(m + (v - m) * 1.45)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
export function drawBody(ctx, x, y, s, u, sil) {
  const coat = sil ? SIL : richColor(u.color), dark = sil ? SIL : shadeColor(u.color, -52);
  const lite = sil ? SIL : shadeColor(u.color, 36), trim = sil ? SIL : u.trim;
  const b = (u.bulk || 1) * 1.18 * s, h = (u.hgt || 1) * s, robe = u.hat === 'point' ? 12 : 0;
  const id = u.defId || u.kind;
  if (id === 'stonehaul') { // millstone carried on the back
    circ(ctx, x - 26 * b, y - 66 * h, 24 * s, sil ? SIL : '#77879a');
    circ(ctx, x - 26 * b, y - 66 * h, 8 * s, sil ? SIL : '#4c5a6a');
  }
  if (id === 'sledrunner') { // rescue sled at her feet, runners spread wide
    seg(ctx, x - 44 * s, y - 2 * s, x + 34 * s, y - 2 * s, 4 * s, sil ? SIL : '#7a4a26');
    ctx.fillStyle = sil ? SIL : '#a8763e'; ctx.fillRect(x - 38 * s, y - 13 * s, 62 * s, 7 * s);
    ctx.fillStyle = sil ? SIL : '#e8dcc0'; ctx.fillRect(x - 30 * s, y - 22 * s, 34 * s, 10 * s);
  }
  // Legs in a stance, fur-trimmed boots planted apart.
  for (const d of [-1, 1]) {
    poly(ctx, [[x + d * 4 * b, y - 38 * h], [x + d * 13 * b, y - 38 * h],
      [x + d * 16 * b, y - 6 * s], [x + d * 6 * b, y - 6 * s]], sil ? SIL : '#33404f');
    poly(ctx, [[x + d * 5 * b, y - 8 * s], [x + d * 18 * b, y - 8 * s],
      [x + d * 20 * b, y], [x + d * 4 * b, y]], sil ? SIL : '#2a1d12');
    ctx.fillStyle = trim; ctx.fillRect(x + d * 5 * b - (d < 0 ? 12 * b : 0), y - 11 * s, 13 * b, 4 * s);
  }
  // Rounded coat, cel shade, sunset edge.
  const sh = 20 * b, sk = (26 + robe * 0.4) * b, top = y - 82 * h, hem = y - (30 - robe) * h;
  ctx.beginPath(); ctx.moveTo(x - sh, top + 8 * s);
  ctx.quadraticCurveTo(x - sh, top - 4 * s, x - sh * 0.4, top - 4 * s);
  ctx.quadraticCurveTo(x, top - 8 * s, x + sh * 0.4, top - 4 * s);
  ctx.quadraticCurveTo(x + sh, top - 4 * s, x + sh, top + 8 * s);
  ctx.quadraticCurveTo(x + sk, hem - 6 * s, x + sk * 0.7, hem);
  ctx.quadraticCurveTo(x, hem + 5 * s, x - sk * 0.7, hem);
  ctx.quadraticCurveTo(x - sk, hem - 6 * s, x - sh, top + 8 * s);
  ctx.fillStyle = coat; ctx.fill();
  ctx.strokeStyle = sil ? SIL : 'rgba(20,24,52,0.62)'; ctx.lineWidth = 2.1 * s; ctx.stroke();
  poly(ctx, [[x + 3 * b, top], [x + sh, top + 4 * s], [x + sk, hem], [x + 5 * b, hem]], dark);
  poly(ctx, [[x - sh, top + 4 * s], [x - sh + 7 * b, top], [x - sk + 8 * b, hem], [x - sk, hem]], lite);
  seg(ctx, x - sh + 1, top + 5 * s, x - sk + 1, hem - 2, 2.6 * s, sil ? SIL : 'rgba(255,196,130,0.75)');
  if (u.kind === 'brute') ell(ctx, x, y - 52 * h, 17 * b, 15 * h, sil ? SIL : shadeColor(u.color, 22)); // belly
  // Fur collar, chest strap, belt with buckle, hem trim.
  ell(ctx, x, top + 3 * s, sh * 0.98, 8.4 * s, sil ? SIL : '#f0e4cc');
  ell(ctx, x - sh * 0.4, top + 1 * s, sh * 0.4, 5 * s, sil ? SIL : '#fff6e2');
  seg(ctx, x - sh * 0.8, top + 10 * s, x + sh * 0.8, y - 50 * h, 6 * s, sil ? SIL : '#5d3a18');
  ctx.fillStyle = sil ? SIL : '#4a2c12'; ctx.fillRect(x - sk * 0.92, y - 52 * h, sk * 1.84, 8 * s);
  circ(ctx, x, y - 48 * h, 5 * s, sil ? SIL : '#ffd166');
  ctx.fillStyle = trim; ctx.fillRect(x - sk, hem - 5 * s, sk * 2, 5 * s);
  // Arms reach for the weapon; mittens, not bare dots.
  seg(ctx, x - sh, top + 8 * s, x - 31 * b, y - 46 * h, 13 * s, coat);
  seg(ctx, x + sh, top + 8 * s, x + 31 * b, y - 54 * h, 13 * s, dark);
  circ(ctx, x - 31 * b, y - 45 * h, 7.2 * s, sil ? SIL : u.trim);
  circ(ctx, x + 31 * b, y - 54 * h, 7.2 * s, sil ? SIL : u.trim);
  if (id === 'coalcook') { // ember pot carried front, steam curling
    ell(ctx, x - 30 * b, y - 34 * h, 13 * s, 11 * s, sil ? SIL : '#3a3a42');
    ell(ctx, x - 30 * b, y - 42 * h, 11 * s, 4 * s, sil ? SIL : '#ff9a3c');
  }
  if (id === 'mender') { // herb satchel with a cross
    ctx.fillStyle = sil ? SIL : '#e8f4fa'; ctx.fillRect(x - 34 * b, y - 44 * h, 17 * s, 19 * s);
    ctx.fillStyle = sil ? SIL : '#c1442e';
    ctx.fillRect(x - 27.5 * b, y - 41 * h, 4 * s, 13 * s); ctx.fillRect(x - 32 * b, y - 36.5 * h, 13 * s, 4 * s);
  }
  if (id === 'netcaster') { // net draped over one shoulder
    ctx.strokeStyle = sil ? SIL : 'rgba(220,245,235,0.9)'; ctx.lineWidth = 1.7 * s;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(x - 24 * b, top + 6 * s + i * 9 * s);
      ctx.quadraticCurveTo(x - 34 * b, top + 26 * s + i * 9 * s, x - 22 * b, top + 40 * s + i * 8 * s); ctx.stroke();
    }
  }
  if (id === 'frostbow') { // quiver of white arrows on the back
    seg(ctx, x - 20 * b, top + 4 * s, x - 28 * b, y - 44 * h, 9 * s, sil ? SIL : '#6e4a26');
    for (let i = 0; i < 3; i++) seg(ctx, x - 20 * b + i * 4 * s, top, x - 24 * b + i * 5 * s, top - 13 * s, 2.4 * s, sil ? SIL : '#e8f4fa');
  }
}
