// Ledger: big numbers, every battle, the crew standing by name.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { drawWorld } from './world-backdrop-lake-at-sunset.js';
import { ledgerTotals, ledgerRows } from '../engine/ledger-numbers-from-the-campaign.js';
import { LAKES } from '../data/catalog-foes-bosses-lakes.js';
import { BATTLES } from '../data/catalog-battles-and-combos.js';
import { CLASSES } from '../data/catalog-classes-and-abilities.js';
import { drawUnitAt } from '../draw/draw-one-unit-in-full.js';
import { panel } from '../ui/panels-pills-and-bars.js';
import { text, textShadow } from '../ui/text-styles-for-every-panel.js';
import { button } from '../ui/buttons-that-register-their-clicks.js';
export function drawLedger(ctx, w, h) {
  drawWorld(ctx, w, h, { props: false });
  textShadow(ctx, 'LEDGER · 30 BATTLES · 6 BOSSES', 512, 36, 32, '#ffd166', 'center', 900);
  button(ctx, 896, 14, 110, 34, '← MENU', 'menu', { size: 13 });
  ledgerTotals().forEach((stat, i) => {
    const x = 18 + i * 166;
    panel(ctx, x, 58, 156, 76);
    text(ctx, `${stat.value}`, x + 78, 90, 35, '#ffffff', 'center', 900);
    text(ctx, stat.label, x + 78, 120, 11, '#ffd166', 'center', 900);
  });
  panel(ctx, 18, 144, 988, 356);
  text(ctx, 'EVERY BATTLE', 42, 168, 18, '#ffd166', 'left', 900);
  for (const x of [42, 540]) {
    text(ctx, 'BATTLE', x, 192, 11, '#9fcbe2', 'left', 900);
    text(ctx, 'RESULT', x + 288, 192, 11, '#9fcbe2', 'left', 900);
    text(ctx, 'SCORE', x + 388, 192, 11, '#9fcbe2', 'right', 900);
  }
  ledgerRows().forEach((row, i) => {
    const x = 42 + Math.floor(i / 15) * 498, y = 214 + (i % 15) * 19.4;
    if (row.boss) { ctx.fillStyle = 'rgba(255,209,102,0.13)'; ctx.fillRect(x - 8, y - 9, 452, 18); }
    text(ctx, `${row.n}. ${row.name}`, x, y, 12.5, row.boss ? '#ffe9b8' : '#ffffff', 'left', row.boss ? 900 : 700);
    text(ctx, row.result === 'WON' ? '✓ WON' : row.result, x + 288, y, 11.5,
      row.result === 'WON' ? '#5fd68a' : '#ffb3a7', 'left', 900);
    text(ctx, row.score ? `${row.score}` : '—', x + 388, y, 13.5, '#ffd166', 'right', 900);
  });
  // The crew who did it, standing on the ice with their names.
  panel(ctx, 18, 508, 640, 116);
  text(ctx, 'THE CREW', 640, 526, 13, '#ffd166', 'right', 900);
  CLASSES.slice(0, 6).forEach((cls, i) => {
    const x = 86 + i * 102;
    ctx.beginPath(); ctx.ellipse(x, 592, 34, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(207,232,242,0.75)'; ctx.fill();
    drawUnitAt(ctx, { ...cls, defId: cls.id, side: 'crew', kind: 'hero', hp: cls.hp, maxHp: cls.hp, bobSeed: i, alive: true },
      x, 592, 0.52, G.time, { hp: false });
    text(ctx, cls.short, x, 610, 10.5, '#ffffff', 'center', 900);
  });
  LAKES.forEach((lake, i) => {
    const x = 670 + (i % 2) * 172, y = 508 + Math.floor(i / 2) * 40;
    const won = BATTLES.filter((b) => b.lake === lake.id && G.progress.wonBattles.includes(b.n)).length;
    panel(ctx, x, y, 164, 34, undefined, won === 5 ? '#5fd68a' : '#5ea6c6');
    text(ctx, lake.name.replace('THE ', ''), x + 12, y + 17, 11, '#ffffff', 'left', 800);
    text(ctx, '●'.repeat(won) + '○'.repeat(5 - won), x + 152, y + 17, 12, '#ffd166', 'right', 900);
  });
}
