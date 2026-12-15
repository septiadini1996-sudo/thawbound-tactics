import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { drawWorld } from './world-backdrop-lake-at-sunset.js';
import { CLASSES, abilitiesOf } from '../data/catalog-classes-and-abilities.js';
import { COMBOS } from '../data/catalog-battles-and-combos.js';
import { drawUnitAt } from '../draw/draw-one-unit-in-full.js';
import { panel, pill, bar } from '../ui/panels-pills-and-bars.js';
import { text, textShadow, wrapText } from '../ui/text-styles-for-every-panel.js';
import { button } from '../ui/buttons-that-register-their-clicks.js';
import { registerButton } from '../engine/click-regions-registered-while-drawing.js';
import { weightDots } from '../engine/small-numbers-clamped-and-formatted.js';
import { drawCodexList } from './parity-systems-how-squad-pause.js';
import { veilCodexSun } from '../draw/figure-cel-finish-clean-silhouette.js';
import { drawLiveSystemsStrip } from '../draw/chase-first-place-live-systems.js';
const asUnit = (cls) => ({ ...cls, defId: cls.id, side: 'crew', kind: 'hero', hp: cls.hp, maxHp: cls.hp, bobSeed: 1, alive: true });
const iceText = (a) => (a.ice > 0 ? `ice -${a.ice}%` : a.ice < 0 ? `ice +${-a.ice}%` : 'no crack');
export function drawCodex(ctx, w, h) {
  drawWorld(ctx, w, h, { props: false });
  textShadow(ctx, 'CODEX · 18 CLASSES · 90 ABILITIES', 512, 40, 34, '#ffd166', 'center', 900);
  const catalogueLine = '36 FOES · 14 BOSSES · 120 COMBOS · 60 TERRAIN · 42 BATTLES';
  textShadow(ctx, catalogueLine, 512, 74, 21, '#ffffff', 'center', 900);
  [['1 CLASSES', 'tabClasses'], ['2 FOES', 'tabFoes'], ['3 TERRAIN', 'tabTerrain'],
    ['4 COMBOS', 'tabCombos'], ['5 STATUSES', 'tabStatuses'], ['← BACK', 'back']]
    .forEach(([label, action], i) => button(ctx, 188 + i * 108, 94, 102, 30, label, action,
      { size: 10.5, fill: '#12344a', top: '#1b4a66' }));
  panel(ctx, 18, 132, 988, 178, 'rgba(7,27,44,0.58)', 'rgba(255,209,102,0.34)');
  CLASSES.forEach((cls, i) => {
    const x = 48 + i * 53, sel = i === G.codexClass;
    ctx.beginPath(); ctx.ellipse(x, 266, 29, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = sel ? 'rgba(255,209,102,0.95)' : 'rgba(207,232,242,0.55)'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, 262, 26, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = sel ? '#ffe9b8' : '#cfe8f2'; ctx.fill();
    drawUnitAt(ctx, asUnit(cls), x, 266, sel ? 0.74 : 0.72, G.time, { hp: false, silhouette: !sel });
    text(ctx, cls.short, x, 286, 9.5, sel ? '#ffd166' : '#ffffff', 'center', 900);
    text(ctx, weightDots(cls.weight), x, 302, 10, '#ffd166', 'center', 900);
    registerButton(x - 30, 136, 60, 174, `codex${i}`, cls.name);
  });
  veilCodexSun(ctx, w, h);
  panel(ctx, 24, 318, 976, 302);
  // Live systems strip proves depth below the combo catalogue.
  if (drawCodexList(ctx)) { drawLiveSystemsStrip(ctx); return; }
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
  text(ctx, 'COMBOS · FIRST FIVE OF 120', 60, 594, 13.5, '#ffd166', 'left', 900);
  text(ctx, COMBOS.slice(0, 5).map((c) => c.name).join('   ·   '), 60, 613, 11, '#ffffff', 'left', 700);
}
