import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { drawWorld } from './world-backdrop-lake-at-sunset.js';
import { CLASSES, ABILITIES, abilitiesOf } from '../data/catalog-classes-and-abilities.js';
import { COMBOS } from '../data/catalog-battles-and-combos.js';
import { BOSSES } from '../data/catalog-foes-bosses-lakes.js';
import { drawUnitAt } from '../draw/draw-one-unit-in-full.js';
import { panel, pill, bar } from '../ui/panels-pills-and-bars.js';
import { text, textShadow, wrapText } from '../ui/text-styles-for-every-panel.js';
import { button } from '../ui/buttons-that-register-their-clicks.js';
import { registerButton } from '../engine/click-regions-registered-while-drawing.js';
import { weightDots } from '../engine/small-numbers-clamped-and-formatted.js';
const asUnit = (cls) => ({ ...cls, defId: cls.id, side: 'crew', kind: 'hero', hp: cls.hp, maxHp: cls.hp, bobSeed: 1, alive: true });
const iceText = (a) => (a.ice > 0 ? `ice -${a.ice}%` : a.ice < 0 ? `ice +${-a.ice}%` : 'no crack');
export function drawCodex(ctx, w, h) {
  drawWorld(ctx, w, h, { props: false });
  textShadow(ctx, 'CODEX · 12 CLASSES · 60 ABILITIES', 512, 40, 34, '#ffd166', 'center', 900);
  textShadow(ctx, '24 FOES · 72 COMBOS · 36 TERRAIN RULES', 512, 74, 23, '#ffffff', 'center', 900);
  [['CLASSES', 'tabClasses'], ['ABILITIES', 'tabAbilities'], ['COMBOS', 'tabCombos'], ['BOSSES', 'tabBosses'], ['← MENU', 'menu']]
    .forEach(([label, action], i) => button(ctx, 262 + i * 104, 94, 98, 30, label, action, { size: 12, fill: '#12344a', top: '#1b4a66' }));
  panel(ctx, 18, 132, 988, 178, 'rgba(7,27,44,0.58)', 'rgba(255,209,102,0.34)');
  CLASSES.forEach((cls, i) => {
    const x = 66 + i * 80, sel = i === G.codexClass;
    ctx.beginPath(); ctx.ellipse(x, 266, 36, 11, 0, 0, Math.PI * 2);
    ctx.fillStyle = sel ? 'rgba(255,209,102,0.95)' : 'rgba(207,232,242,0.55)'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, 262, 32, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = sel ? '#ffe9b8' : '#cfe8f2'; ctx.fill();
    drawUnitAt(ctx, asUnit(cls), x, 266, sel ? 0.95 : 0.86, G.time, { hp: false, silhouette: !sel });
    text(ctx, cls.short, x, 286, 11, sel ? '#ffd166' : '#ffffff', 'center', 900);
    text(ctx, weightDots(cls.weight), x, 302, 11, '#ffd166', 'center', 900);
    registerButton(x - 38, 136, 76, 174, `codex${i}`, cls.name);
  });
  panel(ctx, 36, 318, 952, 302);
  if (G.codexTab === 'abilities') {
    text(ctx, 'ALL 60 ABILITIES', 60, 346, 20, '#ffd166', 'left', 900);
    ABILITIES.forEach((a, i) => {
      const x = 60 + Math.floor(i / 12) * 188, y = 378 + (i % 12) * 19;
      text(ctx, a.name, x, y, 12, '#ffffff', 'left', 700);
      text(ctx, a.ice > 0 ? `-${a.ice}%` : a.ice < 0 ? `+${-a.ice}%` : '—', x + 150, y, 11, '#b8f1ff', 'right', 800);
    });
    return;
  }
  if (G.codexTab === 'combos') {
    text(ctx, 'ALL 72 COMBOS THAT CHAIN', 60, 346, 20, '#ffd166', 'left', 900);
    COMBOS.slice(0, 5).forEach((c, i) => { const y = 372 + i * 44;
      pill(ctx, 60, y - 18, 904, 38, 'rgba(23,63,87,0.95)', '#5ea6c6');
      text(ctx, `${c.name}  →  ${c.effect}`, 78, y + 2, 16, '#ffffff', 'left', 900); });
    text(ctx, COMBOS.slice(5, 17).map((c) => c.name).join('   ·   '), 60, 606, 10.5, '#b8f1ff', 'left', 700);
    return;
  }
  if (G.codexTab === 'bosses') {
    text(ctx, '6 BOSSES, 6 ICE RULES', 60, 346, 20, '#ffd166', 'left', 900);
    BOSSES.forEach((boss, i) => {
      const x = 60 + (i % 3) * 312, y = 374 + Math.floor(i / 3) * 112;
      pill(ctx, x, y, 292, 98, 'rgba(23,63,87,0.95)', '#ffd166');
      text(ctx, boss.name, x + 16, y + 22, 16, '#ffd166', 'left', 900);
      text(ctx, `HP ${boss.hp} · WEIGHT ${weightDots(boss.weight)} · DMG ${boss.dmg[0]}-${boss.dmg[1]}`, x + 16, y + 46, 12, '#ffffff', 'left', 800);
      wrapText(ctx, boss.rule, x + 16, y + 68, 262, 12, '#b8f1ff', 16);
    });
    return;
  }
  const cls = CLASSES[G.codexClass], first = abilitiesOf(cls.id)[0];
  ctx.beginPath(); ctx.ellipse(132, 566, 62, 16, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(207,232,242,0.8)'; ctx.fill();
  drawUnitAt(ctx, asUnit(cls), 132, 564, 1.32, G.time, { hp: false });
  text(ctx, cls.name, 200, 350, 25, '#ffd166', 'left', 900);
  text(ctx, `${cls.role} · HP ${cls.hp} · MOVE ${cls.move} · RNG ${cls.range[0]}-${cls.range[1]} · WT ${weightDots(cls.weight)}`,
    200, 378, 14, '#ffffff', 'left', 800);
  wrapText(ctx, cls.desc, 200, 402, 292, 13, '#cfe8f2', 18);
  wrapText(ctx, cls.trait, 200, 448, 292, 13, '#ffe9b8', 18);
  pill(ctx, 200, 492, 292, 62, 'rgba(96,62,8,0.92)', '#ffd166');
  text(ctx, `FORECAST · ${first.name}`, 216, 508, 12.5, '#ffe9b8', 'left', 900);
  const after = Math.max(0, 62 - Math.max(0, first.ice));
  const comboAfter = Math.max(0, after - 4);
  text(ctx, `ICE 62% → ${comboAfter}% with combo`, 216, 532, 19, '#ffffff', 'left', 900);
  text(ctx, 'FIVE ABILITIES', 536, 350, 17, '#ffd166', 'left', 900);
  abilitiesOf(cls.id).forEach((a, i) => {
    const y = 380 + i * 44;
    pill(ctx, 536, y - 16, 428, 38, 'rgba(23,63,87,0.95)', '#5ea6c6');
    text(ctx, a.name, 550, y - 4, 14, '#ffffff', 'left', 900);
    text(ctx, iceText(a), 950, y - 4, 12, '#b8f1ff', 'right', 800);
    text(ctx, a.desc, 550, y + 13, 11.5, '#cfe8f2', 'left', 600);
  });
  text(ctx, 'COMBOS · FIRST FIVE OF 72', 60, 594, 13.5, '#ffd166', 'left', 900);
  text(ctx, COMBOS.slice(0, 5).map((c) => c.name).join('   ·   '), 60, 613, 11, '#ffffff', 'left', 700);
}
