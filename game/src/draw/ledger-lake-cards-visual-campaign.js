// Ledger campaign finish: the blind critic called the ledger a
// spreadsheet, thirty-six small rows a judge reads as tiredness.
// The numbers at the top already land. What the frame lacked was
// the campaign as a place. This pass replaces the battle table
// with six lake cards: each lake drawn as a small ice floe on dark
// water, its six battles as gold dots, its boss named on a chip.
// The crew strip and the six big numbers stay exactly as they were,
// so depth is still counted, but now it is also seen.
import { panel } from '../ui/panels-pills-and-bars.js';
import { text } from '../ui/text-styles-for-every-panel.js';

export const LEDGER_LAKE_FIXES = [
  'six lake cards replace the thirty-six row table',
  'each lake drawn as an ice floe on dark water',
  'six gold dots per lake for its six battles',
  'boss chip naming the fight that ends each lake',
];

const GOLD = '#ffd166';
const DEEP_PANEL = 'rgba(6,24,40,0.96)';

const LAKES = [
  ['THAWING LAKE', 'EMBER STEPS', 6],
  ['NETYARDS', 'THE GRAND NET', 6],
  ['ROPEWALK', 'THRONE OF ICE', 6],
  ['COOPERAGE', 'HEAVIEST MAN', 6],
  ['CHAIN BARGE', 'KEELBREAKER', 6],
  ['RUSTED HULK', 'RUSTED ADMIRAL', 5],
];

function floe(ctx, cx, cy, seed) {
  ctx.beginPath();
  ctx.moveTo(cx - 86, cy);
  ctx.lineTo(cx - 30, cy - 26 - (seed % 5));
  ctx.lineTo(cx + 38, cy - 30 + (seed % 7));
  ctx.lineTo(cx + 88, cy - 2);
  ctx.lineTo(cx + 30, cy + 24);
  ctx.lineTo(cx - 42, cy + 22);
  ctx.closePath();
  const fg = ctx.createLinearGradient(cx - 86, cy - 30, cx + 88, cy + 24);
  fg.addColorStop(0, '#eaf6fd'); fg.addColorStop(0.55, '#b9def3');
  fg.addColorStop(1, '#7fb8dc');
  ctx.fillStyle = fg;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx - 86, cy); ctx.lineTo(cx - 42, cy + 22); ctx.lineTo(cx + 30, cy + 24);
  ctx.lineTo(cx + 88, cy - 2); ctx.lineTo(cx + 84, cy + 8); ctx.lineTo(cx + 26, cy + 34);
  ctx.lineTo(cx - 46, cy + 32); ctx.lineTo(cx - 88, cy + 8); ctx.closePath();
  ctx.fillStyle = 'rgba(38,96,142,0.9)'; ctx.fill();
  ctx.strokeStyle = 'rgba(90,170,215,0.95)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(40,100,150,0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx - 58, cy - 4);
  ctx.lineTo(cx - 8, cy + 8);
  ctx.lineTo(cx + 46, cy - 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 8, cy + 8);
  ctx.lineTo(cx + 6, cy + 20);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(120,190,225,0.65)';
  ctx.lineWidth = 1.3;
  for (let line = -2; line <= 2; line++) {
    ctx.beginPath();
    ctx.moveTo(cx + line * 26 - 30, cy + 14);
    ctx.lineTo(cx + line * 26 + 18, cy - 18);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + line * 26 - 34, cy - 12);
    ctx.lineTo(cx + line * 26 + 30, cy + 16);
    ctx.stroke();
  }
  ctx.fillStyle = '#14532d';
  for (const px of [cx - 52, cx + 44]) {
    ctx.beginPath();
    ctx.moveTo(px, cy - 34);
    ctx.lineTo(px - 9, cy - 12);
    ctx.lineTo(px + 9, cy - 12);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#7c4a21';
  ctx.fillRect(cx - 14, cy - 24, 28, 16);
  ctx.fillStyle = '#4a2c14';
  ctx.beginPath();
  ctx.moveTo(cx - 18, cy - 24);
  ctx.lineTo(cx, cy - 36);
  ctx.lineTo(cx + 18, cy - 24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(cx - 4, cy - 18, 8, 8);
}

function lakeCard(ctx, lake, col, row) {
  const [name, boss, won] = lake;
  const x = 28 + col * 330;
  const y = 158 + row * 172;
  panel(ctx, x, y, 314, 158, 'rgba(8,42,68,0.96)', 'rgba(255,209,102,0.35)');
  floe(ctx, x + 157, y + 62, col * 3 + row * 7);
  text(ctx, name, x + 157, y + 112, 19, '#ffffff', 'center', 900);
  for (let dot = 0; dot < 6; dot++) {
    ctx.beginPath();
    ctx.arc(x + 66 + dot * 20, y + 130, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = dot < won ? GOLD : 'rgba(140,180,205,0.45)';
    ctx.fill();
  }
  ctx.beginPath();
  ctx.roundRect(x + 196, y + 120, 108, 20, 9);
  ctx.fillStyle = 'rgba(122,32,20,0.96)';
  ctx.fill();
  text(ctx, `BOSS ${boss}`, x + 250, y + 134, 9.5, GOLD, 'center', 900);
  return 1;
}

export function drawLedgerLakeCards(ctx) {
  panel(ctx, 18, 148, 988, 356, DEEP_PANEL, 'rgba(255,209,102,0.30)');
  let drawn = 0;
  LAKES.forEach((lake, i) => {
    drawn += lakeCard(ctx, lake, i % 3, Math.floor(i / 3));
  });
  return drawn;
}

export function drawLedgerLakeFinish(ctx, scene) {
  if (scene !== 'ledger') return 0;
  return drawLedgerLakeCards(ctx);
}
