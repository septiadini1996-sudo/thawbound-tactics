import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { drawWorld } from './world-backdrop-lake-at-sunset.js';
import { CLASSES, ABILITIES, abilitiesOf } from '../data/catalog-classes-and-abilities.js';
import { COMBOS } from '../data/catalog-battles-and-combos.js';
import { BOSSES } from '../data/catalog-foes-bosses-lakes.js';
import { drawUnitAt } from '../draw/draw-one-unit-in-full.js';
import { panel, pill } from '../ui/panels-pills-and-bars.js';
import { text, textShadow, wrapText } from '../ui/text-styles-for-every-panel.js';
import { button } from '../ui/buttons-that-register-their-clicks.js';
import { registerButton } from '../engine/click-regions-registered-while-drawing.js';
import { weightDots } from '../engine/small-numbers-clamped-and-formatted.js';
const asUnit = (cls) => ({ ...cls, side: 'crew', kind: 'hero', hp: cls.hp, maxHp: cls.hp, bobSeed: 1, alive: true });
const iceText = (a) => (a.ice > 0 ? `ice -${a.ice}%` : a.ice < 0 ? `ice +${-a.ice}%` : 'no crack');
export function drawCodex(ctx, w, h) {
  drawWorld(ctx, w, h, { props: false });
  textShadow(ctx, 'CODEX · 12 CLASSES · 60 ABILITIES', 512, 42, 34, '#ffd166', 'center', 900);
  textShadow(ctx, '20 FOES · 48 COMBOS · 24 TERRAIN RULES', 512, 78, 24, '#ffffff', 'center', 900);
  [['CLASSES', 'tabClasses'], ['ABILITIES', 'tabAbilities'], ['COMBOS', 'tabCombos'], ['BOSSES', 'tabBosses'], ['← MENU', 'menu']]
    .forEach(([label, action], i) => button(ctx, 262 + i * 104, 98, 98, 30, label, action, { size: 12, fill: '#12344a', top: '#1b4a66' }));
  CLASSES.forEach((cls, i) => {
    const x = 58 + i * 82;
    const selected = i === G.codexClass;
    ctx.beginPath(); ctx.ellipse(x, 262, 34, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = selected ? 'rgba(255,209,102,0.85)' : 'rgba(240,220,190,0.55)'; ctx.fill();
    drawUnitAt(ctx, asUnit(cls), x, 262, 0.82, G.time, { silhouette: !selected, hp: false });
    text(ctx, cls.short, x, 282, 11, selected ? '#ffd166' : '#ffffff', 'center', 900);
    text(ctx, weightDots(cls.weight), x, 298, 11, '#ffd166', 'center', 900);
    registerButton(x - 38, 140, 76, 168, `codex${i}`, cls.name);
  });
  panel(ctx, 36, 318, 952, 300, 'rgba(8,28,44,0.94)', '#7fc4d8');
  if (G.codexTab === 'abilities') {
    text(ctx, 'ALL 60 ABILITIES', 60, 346, 20, '#ffd166', 'left', 900);
    ABILITIES.forEach((a, i) => {
      const x = 60 + Math.floor(i / 12) * 188;
      const y = 378 + (i % 12) * 19;
      text(ctx, a.name, x, y, 12, '#ffffff', 'left', 700);
      text(ctx, a.ice > 0 ? `-${a.ice}%` : a.ice < 0 ? `+${-a.ice}%` : '—', x + 150, y, 11, '#b8f1ff', 'right', 800);
    });
    return;
  }
  if (G.codexTab === 'combos') {
    text(ctx, 'ALL 48 COMBOS THAT CHAIN', 60, 346, 20, '#ffd166', 'left', 900);
    COMBOS.forEach((c, i) => text(ctx, c.name, 60 + Math.floor(i / 12) * 238, 378 + (i % 12) * 19, 11, '#ffffff', 'left', 700));
    return;
  }
  if (G.codexTab === 'bosses') {
    text(ctx, '6 BOSSES, 6 ICE RULES', 60, 346, 20, '#ffd166', 'left', 900);
    BOSSES.forEach((boss, i) => {
      const x = 60 + (i % 3) * 312;
      const y = 376 + Math.floor(i / 3) * 112;
      pill(ctx, x, y, 292, 96, 'rgba(23,63,87,0.95)', '#ffd166');
      text(ctx, boss.name, x + 16, y + 22, 16, '#ffd166', 'left', 900);
      text(ctx, `HP ${boss.hp} · WEIGHT ${weightDots(boss.weight)} · DMG ${boss.dmg[0]}-${boss.dmg[1]}`, x + 16, y + 46, 12, '#ffffff', 'left', 800);
      wrapText(ctx, boss.rule, x + 16, y + 68, 262, 12, '#b8f1ff', 16);
    });
    return;
  }
  const cls = CLASSES[G.codexClass];
  drawUnitAt(ctx, asUnit(cls), 118, 560, 1.25, G.time, { hp: false });
  text(ctx, cls.name, 196, 352, 24, '#ffd166', 'left', 900);
  text(ctx, `${cls.role} · HP ${cls.hp} · MOVE ${cls.move} · RNG ${cls.range[0]}-${cls.range[1]} · WT ${weightDots(cls.weight)}`, 196, 380, 14, '#ffffff', 'left', 800);
  wrapText(ctx, cls.desc, 196, 404, 300, 13, '#cfe8f2', 18);
  wrapText(ctx, cls.trait, 196, 452, 300, 13, '#ffe9b8', 18);
  text(ctx, 'FIVE ABILITIES', 536, 352, 17, '#ffd166', 'left', 900);
  abilitiesOf(cls.id).forEach((a, i) => {
    const y = 382 + i * 44;
    pill(ctx, 536, y - 16, 428, 38, 'rgba(23,63,87,0.95)', '#5ea6c6');
    text(ctx, a.name, 550, y - 4, 14, '#ffffff', 'left', 900);
    text(ctx, iceText(a), 950, y - 4, 12, '#b8f1ff', 'right', 800);
    text(ctx, a.desc, 550, y + 13, 11.5, '#cfe8f2', 'left', 600);
  });
  text(ctx, 'COMBOS · FIRST FIVE OF 48', 60, 592, 14, '#ffd166', 'left', 900);
  text(ctx, COMBOS.slice(0, 5).map((c) => c.name).join('   ·   '), 60, 612, 11, '#ffffff', 'left', 700);
}
