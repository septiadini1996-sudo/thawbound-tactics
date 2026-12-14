import { shadeColor } from './unit-body-coat-belt-and-boots.js';
export function drawHead(ctx, x, y, s, unit, silhouette) {
  const skin = silhouette ? '#241a3e' : unit.skin;
  const coat = silhouette ? '#241a3e' : unit.color;
  const dark = silhouette ? '#241a3e' : shadeColor(unit.color, -46);
  const headY = y - 76 * s;
  const circle = (cx, cy, r, fill) => {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
  };
  circle(x, headY, 15 * s, skin);
  ctx.strokeStyle = silhouette ? skin : 'rgba(90,55,30,0.55)';
  ctx.lineWidth = 1.6 * s; ctx.stroke();
  if (unit.beard) {
    ctx.beginPath();
    ctx.moveTo(x - 12 * s, headY + 4 * s);
    ctx.quadraticCurveTo(x, headY + 34 * s, x + 12 * s, headY + 4 * s);
    ctx.quadraticCurveTo(x, headY + 13 * s, x - 12 * s, headY + 4 * s);
    ctx.fillStyle = silhouette ? skin : '#e8e2d4'; ctx.fill();
  }
  const eyes = () => {
    if (silhouette) return;
    circle(x - 5.4 * s, headY - 1 * s, 1.9 * s, '#26221e');
    circle(x + 5.4 * s, headY - 1 * s, 1.9 * s, '#26221e');
    circle(x - 9.6 * s, headY + 4.6 * s, 3 * s, 'rgba(240,140,110,0.55)');
    circle(x + 9.6 * s, headY + 4.6 * s, 3 * s, 'rgba(240,140,110,0.55)');
    if (!unit.beard) {
      ctx.strokeStyle = '#8a5a38'; ctx.lineWidth = 1.8 * s;
      ctx.beginPath(); ctx.arc(x, headY + 4 * s, 5.4 * s, 0.25, Math.PI - 0.25); ctx.stroke();
    }
  };
  eyes();
  const hat = unit.hat || 'cap';
  if (hat === 'hood') {
    ctx.beginPath();
    ctx.arc(x, headY - 2 * s, 17.5 * s, Math.PI * 0.95, Math.PI * 2.05);
    ctx.quadraticCurveTo(x + 19 * s, headY + 16 * s, x + 12 * s, headY + 15 * s);
    ctx.lineTo(x - 12 * s, headY + 15 * s);
    ctx.quadraticCurveTo(x - 19 * s, headY + 16 * s, x - 17.5 * s, headY - 2 * s);
    ctx.fillStyle = coat; ctx.fill();
    ctx.beginPath(); ctx.arc(x, headY, 14.6 * s, Math.PI, Math.PI * 2);
    ctx.fillStyle = skin; ctx.fill();
    eyes();
  } else if (hat === 'point') {
    ctx.beginPath();
    ctx.moveTo(x - 16 * s, headY - 8 * s);
    ctx.lineTo(x + 3 * s, headY - 46 * s);
    ctx.lineTo(x + 16 * s, headY - 8 * s);
    ctx.closePath(); ctx.fillStyle = coat; ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 3 * s, headY - 46 * s);
    ctx.lineTo(x + 16 * s, headY - 8 * s);
    ctx.lineTo(x + 4 * s, headY - 8 * s);
    ctx.closePath(); ctx.fillStyle = dark; ctx.fill();
    ctx.fillStyle = silhouette ? coat : '#ffd166';
    ctx.fillRect(x - 17 * s, headY - 11 * s, 34 * s, 5 * s);
    circle(x + 3 * s, headY - 46 * s, 3.6 * s, silhouette ? coat : '#ffd166');
  } else if (hat === 'helm') {
    ctx.beginPath();
    ctx.arc(x, headY - 3 * s, 16.4 * s, Math.PI, Math.PI * 2);
    ctx.lineTo(x + 16.4 * s, headY + 3 * s);
    ctx.lineTo(x - 16.4 * s, headY + 3 * s);
    ctx.closePath();
    ctx.fillStyle = silhouette ? coat : '#7d94ad'; ctx.fill();
    ctx.fillStyle = silhouette ? coat : '#5d748c';
    ctx.fillRect(x - 16.4 * s, headY - 1 * s, 32.8 * s, 4.6 * s);
    ctx.fillStyle = silhouette ? coat : unit.plume;
    ctx.beginPath();
    ctx.moveTo(x - 3 * s, headY - 19 * s);
    ctx.quadraticCurveTo(x + 16 * s, headY - 30 * s, x + 20 * s, headY - 14 * s);
    ctx.quadraticCurveTo(x + 8 * s, headY - 17 * s, x + 3 * s, headY - 17 * s);
    ctx.closePath(); ctx.fill();
  } else if (hat === 'horns') {
    ctx.strokeStyle = silhouette ? coat : '#e8e2d4';
    ctx.lineWidth = 6 * s; ctx.lineCap = 'round';
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(x + dir * 12 * s, headY - 10 * s);
      ctx.quadraticCurveTo(x + dir * 28 * s, headY - 16 * s, x + dir * 27 * s, headY - 30 * s);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, headY - 4 * s, 15.6 * s, Math.PI, Math.PI * 2);
    ctx.lineTo(x + 15.6 * s, headY + 2 * s);
    ctx.lineTo(x - 15.6 * s, headY + 2 * s);
    ctx.closePath();
    ctx.fillStyle = silhouette ? coat : '#8d99ae'; ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(x, headY - 4 * s, 15.8 * s, Math.PI, Math.PI * 2);
    ctx.lineTo(x + 15.8 * s, headY + 1 * s);
    ctx.lineTo(x - 15.8 * s, headY + 1 * s);
    ctx.closePath(); ctx.fillStyle = coat; ctx.fill();
    circle(x, headY - 20 * s, 4 * s, silhouette ? coat : unit.plume);
  }
}
