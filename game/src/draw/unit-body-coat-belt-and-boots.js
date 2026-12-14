export function shadeColor(hex, amt) {
  if (!hex.startsWith('#')) return hex;
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `rgb(${r},${g},${b})`;
}
export function drawBody(ctx, x, y, s, unit, silhouette) {
  const coat = silhouette ? '#241a3e' : unit.color;
  const dark = silhouette ? '#241a3e' : shadeColor(unit.color, -42);
  const trim = silhouette ? '#241a3e' : unit.trim;
  // Legs and boots.
  ctx.fillStyle = silhouette ? coat : '#3a3a4a';
  ctx.fillRect(x - 13 * s, y - 22 * s, 10 * s, 20 * s);
  ctx.fillRect(x + 3 * s, y - 22 * s, 10 * s, 20 * s);
  ctx.fillStyle = silhouette ? coat : '#2a2118';
  ctx.fillRect(x - 15 * s, y - 5 * s, 14 * s, 6 * s);
  ctx.fillRect(x + 1 * s, y - 5 * s, 14 * s, 6 * s);
  // Coat: wide trapezoid, darker cel shade on the right half.
  ctx.beginPath();
  ctx.moveTo(x - 17 * s, y - 62 * s);
  ctx.lineTo(x + 17 * s, y - 62 * s);
  ctx.lineTo(x + 22 * s, y - 18 * s);
  ctx.lineTo(x - 22 * s, y - 18 * s);
  ctx.closePath();
  ctx.fillStyle = coat;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 2 * s, y - 62 * s);
  ctx.lineTo(x + 17 * s, y - 62 * s);
  ctx.lineTo(x + 22 * s, y - 18 * s);
  ctx.lineTo(x + 2 * s, y - 18 * s);
  ctx.closePath();
  ctx.fillStyle = dark;
  ctx.fill();
  ctx.strokeStyle = silhouette ? coat : 'rgba(20,24,48,0.65)';
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.moveTo(x - 17 * s, y - 62 * s);
  ctx.lineTo(x + 17 * s, y - 62 * s);
  ctx.lineTo(x + 22 * s, y - 18 * s);
  ctx.lineTo(x - 22 * s, y - 18 * s);
  ctx.closePath();
  ctx.stroke();
  // Trim, belt, buckle.
  ctx.fillStyle = trim;
  ctx.fillRect(x - 19 * s, y - 24 * s, 38 * s, 5 * s);
  ctx.fillStyle = silhouette ? coat : '#5d3a18';
  ctx.fillRect(x - 19 * s, y - 40 * s, 38 * s, 7 * s);
  ctx.fillStyle = silhouette ? coat : '#ffd166';
  ctx.beginPath();
  ctx.arc(x, y - 36 * s, 4.4 * s, 0, Math.PI * 2);
  ctx.fill();
  // Arms.
  ctx.strokeStyle = coat;
  ctx.lineWidth = 10 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 16 * s, y - 56 * s);
  ctx.lineTo(x - 27 * s, y - 34 * s);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 16 * s, y - 56 * s);
  ctx.lineTo(x + 27 * s, y - 40 * s);
  ctx.stroke();
  ctx.fillStyle = silhouette ? coat : unit.skin;
  ctx.beginPath(); ctx.arc(x - 27 * s, y - 33 * s, 5.4 * s, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 27 * s, y - 39 * s, 5.4 * s, 0, Math.PI * 2); ctx.fill();
}
