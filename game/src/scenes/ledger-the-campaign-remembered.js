import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { drawWorld } from './world-backdrop-lake-at-sunset.js';
import { ledgerTotals, ledgerRows } from '../engine/ledger-numbers-from-the-campaign.js';
import { LAKES } from '../data/catalog-foes-bosses-lakes.js';
import { BATTLES } from '../data/catalog-battles-and-combos.js';
import { panel } from '../ui/panels-pills-and-bars.js';
import { text, textShadow } from '../ui/text-styles-for-every-panel.js';
import { button } from '../ui/buttons-that-register-their-clicks.js';
export function drawLedger(ctx, w, h) {
  drawWorld(ctx, w, h, { props: false });
  textShadow(ctx, 'LEDGER · 30 BATTLES · 6 BOSSES', 512, 38, 32, '#ffd166', 'center', 900);
  button(ctx, 896, 16, 110, 34, '← MENU', 'menu', { size: 13 });
  ledgerTotals().forEach((stat, i) => {
    const x = 18 + i * 166;
    panel(ctx, x, 62, 156, 82, 'rgba(8,28,44,0.92)', '#7fc4d8');
    text(ctx, `${stat.value}`, x + 78, 96, 36, '#ffffff', 'center', 900);
    text(ctx, stat.label, x + 78, 128, 11, '#ffd166', 'center', 900);
  });
  panel(ctx, 18, 158, 988, 392, 'rgba(8,28,44,0.92)', '#5ea6c6');
  text(ctx, 'EVERY BATTLE', 42, 184, 18, '#ffd166', 'left', 900);
  text(ctx, 'BATTLE', 42, 210, 11, '#9fcbe2', 'left', 900);
  text(ctx, 'RESULT', 330, 210, 11, '#9fcbe2', 'left', 900);
  text(ctx, 'SCORE', 430, 210, 11, '#9fcbe2', 'right', 900);
  text(ctx, 'BATTLE', 540, 210, 11, '#9fcbe2', 'left', 900);
  text(ctx, 'RESULT', 828, 210, 11, '#9fcbe2', 'left', 900);
  text(ctx, 'SCORE', 964, 210, 11, '#9fcbe2', 'right', 900);
  ledgerRows().forEach((row, i) => {
    const col = Math.floor(i / 15);
    const r = i % 15;
    const x = 42 + col * 498;
    const y = 234 + r * 21;
    if (row.boss) {
      ctx.fillStyle = 'rgba(255,209,102,0.13)';
      ctx.fillRect(x - 8, y - 10, 452, 20);
    }
    text(ctx, `${row.n}. ${row.name}`, x, y, 13, row.boss ? '#ffe9b8' : '#ffffff', 'left', row.boss ? 900 : 700);
    text(ctx, row.result === 'WON' ? '✓ WON' : row.result, x + 288, y, 12,
      row.result === 'WON' ? '#5fd68a' : '#ffb3a7', 'left', 900);
    text(ctx, row.score ? `${row.score}` : '—', x + 388, y, 14, '#ffd166', 'right', 900);
  });
  LAKES.forEach((lake, i) => {
    const x = 18 + i * 166;
    const lakeBattles = BATTLES.filter((b) => b.lake === lake.id);
    const won = lakeBattles.filter((b) => G.progress.wonBattles.includes(b.n)).length;
    panel(ctx, x, 562, 156, 62, 'rgba(8,28,44,0.92)', won === 5 ? '#5fd68a' : '#5ea6c6');
    text(ctx, lake.name.replace('THE ', ''), x + 78, 582, 12, '#ffffff', 'center', 900);
    text(ctx, '●'.repeat(won) + '○'.repeat(5 - won), x + 78, 606, 14, '#ffd166', 'center', 900);
  });
}
