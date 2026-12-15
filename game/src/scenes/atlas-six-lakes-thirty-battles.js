import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { drawWorld } from './world-backdrop-lake-at-sunset.js';
import { LAKES, foeById } from '../data/catalog-foes-bosses-lakes.js';
import { BATTLES } from '../data/catalog-battles-and-combos.js';
import { drawMiniBoard } from '../draw/mini-board-thumbnail-from-real-terrain.js';
import { panel } from '../ui/panels-pills-and-bars.js';
import { text, textShadow } from '../ui/text-styles-for-every-panel.js';
import { button } from '../ui/buttons-that-register-their-clicks.js';
import { registerButton } from '../engine/click-regions-registered-while-drawing.js';
import { blitCachedLayer } from '../draw/cached-lake-layers-keep-sixty-frames.js';
function paintAtlas(ctx, w, h) {
  drawWorld(ctx, w, h, { props: false });
  textShadow(ctx, 'ROUTE MAP · 6 LAKES · 36 BATTLES', 512, 40, 34, '#ffd166', 'center', 900);
  text(ctx, `${G.progress.wonBattles.length}/36 battles won · ${G.stats.drowned} foes through the ice · ${G.stats.saved} crew saved · score ${G.stats.score}`,
    512, 72, 15, '#ffffff', 'center', 800);
  LAKES.forEach((lake, li) => {
    const x = 18 + li * 166;
    panel(ctx, x, 92, 156, 500, 'rgba(8,28,44,0.88)', '#5ea6c6');
    const short = lake.name.replace('THE ', '');
    text(ctx, short, x + 78, 114, short.length > 12 ? 13 : 15, '#ffd166', 'center', 900);
    text(ctx, `ice ${lake.iceBase}%`, x + 78, 134, 11, '#b8f1ff', 'center', 800);
    const battles = BATTLES.filter((b) => b.lake === lake.id);
    battles.forEach((battle, bi) => {
      const cy = 168 + bi * 64;
      const won = G.progress.wonBattles.includes(battle.n);
      drawMiniBoard(ctx, x + 78, cy, battle, won);
      const next = battle.n === Math.min(36, (Math.max(0, ...G.progress.wonBattles) || 3) + 1);
      if (next) text(ctx, '▶ NEXT', x + 126, cy - 24, 11, '#ffd166', 'center', 900);
      if (won) text(ctx, '✓', x + 140, cy - 24, 16, '#5fd68a', 'center', 900);
      if (bi < 5) {
        ctx.strokeStyle = 'rgba(255,209,102,0.55)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.moveTo(x + 78, cy + 44);
        ctx.lineTo(x + 78, cy + 64);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    });
    battles.forEach((battle, bi) => {
      const cy = 168 + bi * 64;
      const won = G.progress.wonBattles.includes(battle.n);
      ctx.fillStyle = 'rgba(8,28,44,0.94)';
      ctx.fillRect(x + 12, cy + 36, 132, 16);
      text(ctx, `${battle.n}. ${battle.name}`, x + 78, cy + 44, 10.5, won ? '#5fd68a' : '#ffffff', 'center', 800);
    });
    const boss = foeById(lake.boss);
    text(ctx, boss.name, x + 78, 566, boss.name.length > 18 ? 10.5 : 12, '#ffb3a7', 'center', 900);
  });
  panel(ctx, 262, 600, 500, 30, 'rgba(8,28,44,0.92)', '#5ea6c6');
  text(ctx, 'Click a thumbnail to sail there. Every lake ends with a boss.',
    512, 615, 13, '#ffffff', 'center', 700);
}
export function drawAtlas(ctx, w, h) {
  const s = G.stats, sig = `${G.progress.wonBattles}|${s.drowned}|${s.saved}|${s.score}|${G.lake?.id}`;
  blitCachedLayer(ctx, 'atlas', sig, w, h, (layer) => paintAtlas(layer, w, h));
  button(ctx, 896, 18, 110, 34, '← MENU', 'menu', { size: 13 });
  LAKES.forEach((lake, li) => BATTLES.filter((b) => b.lake === lake.id)
    .forEach((b, bi) => registerButton(26 + li * 166, 124 + bi * 64, 140, 96, `battle${b.n}`, b.name)));
}
