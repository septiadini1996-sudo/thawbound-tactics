import { G, crewAlive, tileAt, addLog } from '../engine/game-state-holds-the-whole-lake.js';
import { CLASSES, classById } from '../data/catalog-classes-and-abilities.js';
import { FOES, BOSSES, TERRAIN } from '../data/catalog-foes-bosses-lakes.js';
import { COMBOS } from '../data/catalog-battles-and-combos.js';
import { tileCenter, tileCorners } from '../engine/isometric-grid-math-for-the-lake.js';
import { fallThreshold, weightDots } from '../engine/small-numbers-clamped-and-formatted.js';
import { drawWorld } from './world-backdrop-lake-at-sunset.js';
import { drawUnitAt } from '../draw/draw-one-unit-in-full.js';
import { panel, pill, bar } from '../ui/panels-pills-and-bars.js';
import { text, textShadow, wrapText } from '../ui/text-styles-for-every-panel.js';
import { button } from '../ui/buttons-that-register-their-clicks.js';
import { registerButton } from '../engine/click-regions-registered-while-drawing.js';

export const SQUAD_WEIGHT_CAP = 10;
export const squadWeight = (ids = G.squadPick || []) =>
  ids.reduce((sum, id) => sum + (classById(id)?.weight || 0), 0);
export function toggleSquad(id) {
  G.squadPick = G.squadPick || [];
  const at = G.squadPick.indexOf(id);
  if (at >= 0) { G.squadPick.splice(at, 1); G.squadNote = 'Removed. Pick four crew.'; return true; }
  if (G.squadPick.length >= 4) { G.squadNote = 'Squad full — remove someone first.'; return false; }
  if (squadWeight() + classById(id).weight > SQUAD_WEIGHT_CAP) {
    G.squadNote = `Too heavy: cap is ${SQUAD_WEIGHT_CAP} weight.`; return false;
  }
  G.squadPick.push(id);
  G.squadNote = G.squadPick.length === 4 ? 'Ready. Set sail when you are.' : 'Pick four crew.';
  return true;
}
export function undoMove() {
  const u = G.undo;
  if (!u || G.phase !== 'crew') return false;
  const unit = G.units.find((x) => x.id === u.id && x.alive);
  if (!unit || unit.acted) return false;
  const tile = tileAt(u.tileX, u.tileY);
  if (tile) tile.ice = u.ice;
  Object.assign(unit, { x: u.x, y: u.y, moved: false });
  G.selectedId = unit.id; G.undo = null; G.confirmEnd = false;
  addLog(`${unit.short} steps back. The crack is forgiven.`);
  return true;
}
export function requestEndTurn(run) {
  const ready = crewAlive().filter((u) => !u.acted).length;
  if (ready && !G.confirmEnd) {
    G.confirmEnd = true;
    G.message = `${ready} crew still to act — END TURN again to confirm.`;
    return false;
  }
  G.confirmEnd = false; G.undo = null; run(); return true;
}
export function foeBehavior(foe) {
  if (foe.boss) return `Boss rule: ${foe.rule}`;
  const byKind = {
    wolf: 'Hunts the nearest crew and bites the ice under them.',
    cub: 'Follows the pack, then snaps at the closest ankle.',
    imp: 'Skips to thin ice and taunts crew onto cracks.',
    brute: 'Walks straight at the heaviest crew and hammers down.',
    hag: 'Keeps range and curses the tile, not the body.',
    archer: 'Holds distance; shoots whoever stands thinnest.',
    runner: 'Dashes in, cracks once, and tries to leave.',
  };
  return byKind[foe.kind] || `${foe.verb}s the nearest crew; prefers thin ice.`;
}
function diamond(ctx, x, y, grow = -4) {
  ctx.beginPath();
  tileCorners(x, y, grow).forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.closePath();
}
export function drawDangerTip(ctx) {
  if (!G.overlay) return;
  for (const row of G.tiles) for (const tile of row) {
    const danger = tile.ice <= 35;
    const watch = tile.ice > 35 && tile.ice <= 55;
    if (G.overlay === 'danger' && (danger || watch)) {
      diamond(ctx, tile.x, tile.y);
      ctx.fillStyle = danger ? 'rgba(255,64,48,0.34)' : 'rgba(255,176,32,0.25)'; ctx.fill();
      ctx.strokeStyle = danger ? '#ff5a3c' : '#ffb020'; ctx.lineWidth = 2; ctx.stroke();
      const c = tileCenter(tile.x, tile.y);
      text(ctx, `${tile.ice}%`, c.x, c.y + 3, 12, '#ffffff', 'center', 900);
    }
    if (G.overlay === 'tip' && tile.ice <= 62) {
      const c = tileCenter(tile.x, tile.y);
      const falls = G.units.filter((u) => u.alive && u.x === tile.x && u.y === tile.y
        && tile.ice - 21 <= fallThreshold(u.weight));
      diamond(ctx, tile.x, tile.y, -8);
      ctx.strokeStyle = falls.length ? '#ff5a3c' : '#ffd166'; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(c.x - 22, c.y - 12); ctx.lineTo(c.x + 22, c.y + 12);
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.stroke();
      text(ctx, falls.length ? 'FALLS' : 'CRACKS', c.x, c.y + 24, 10,
        falls.length ? '#ffb3a7' : '#ffe9b8', 'center', 900);
    }
  }
  pill(ctx, 18, 486, 252, 30, 'rgba(8,28,44,0.92)', '#ffd166');
  text(ctx, G.overlay === 'danger' ? 'DANGER · red ice can break' : 'TIP · next crack forecast',
    30, 501, 12.5, '#ffffff', 'left', 900);
}
export function updateFalls(dt) {
  for (const unit of G.units) {
    if (!unit.alive && unit.fallT > 0 && unit.fallT < 1) {
      unit.fallT = Math.min(1, unit.fallT + dt * 0.72);
    }
  }
}
export function drawFallWater(ctx, time) {
  for (const unit of G.units.filter((u) => !u.alive && u.fallT > 0)) {
    const c = tileCenter(unit.x, unit.y), t = Math.min(1, unit.fallT);
    ctx.beginPath(); ctx.ellipse(c.x, c.y + 12, 48, 23, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#06283d'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(c.x, c.y + 10, 42, 19, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#0b4a63'; ctx.fill();
    for (let i = 0; i < 3; i++) {
      const r = 18 + ((time * 34 + i * 17) % 42);
      ctx.beginPath(); ctx.ellipse(c.x, c.y + 11, r, r / 2.2, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(190,240,255,${0.75 - r / 90})`; ctx.lineWidth = 2.4; ctx.stroke();
    }
    for (let i = 0; i < 10; i++) {
      const a = i * 2.399, d = 34 + (i % 4) * 8;
      const x = c.x + Math.cos(a) * d, y = c.y + 10 + Math.sin(a) * d * 0.42;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 11, y + Math.sin(a) * 5 - 7);
      ctx.lineTo(x + Math.cos(a + 0.5) * 8, y + Math.sin(a + 0.5) * 4);
      ctx.closePath(); ctx.fillStyle = i % 2 ? '#eaf9ff' : '#a9ddef'; ctx.fill();
    }
    for (let i = 0; i < 6; i++) {
      const x = c.x + Math.sin(i * 7.1 + time) * 26;
      const y = c.y + 8 - ((time * 22 + i * 9) % 30) * t;
      ctx.beginPath(); ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(220,248,255,0.8)'; ctx.fill();
    }
    if (t < 0.92) {
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2, lift = Math.sin(Math.min(1, t * 1.6) * Math.PI);
        ctx.beginPath();
        ctx.arc(c.x + Math.cos(a) * (16 + t * 34), c.y + 4 + Math.sin(a) * 12 - lift * (18 + i % 5 * 5),
          2.4 + i % 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(235,252,255,0.95)'; ctx.fill();
      }
    }
    ctx.beginPath(); ctx.roundRect(c.x - 76, c.y - 96 - t * 8, 152, 24, 12);
    ctx.fillStyle = 'rgba(7,27,44,0.88)'; ctx.fill();
    text(ctx, 'THROUGH THE ICE', c.x, c.y - 79 - t * 8, 13, '#b8f1ff', 'center', 900);
  }
}
const asCrew = (cls) => ({ ...cls, defId: cls.id, side: 'crew', kind: 'hero',
  hp: cls.hp, maxHp: cls.hp, bobSeed: 1, alive: true, fallT: 0 });
export function drawHowTo(ctx, w, h) {
  drawWorld(ctx, w, h, { props: false });
  textShadow(ctx, 'HOW TO PLAY', 512, 48, 38, '#ffd166', 'center', 900);
  text(ctx, 'Every attack cracks the ice under both of you.', 512, 80, 17, '#ffffff', 'center', 800);
  const cards = [
    ['1 · WEIGHT IS DANGER', 'Heavy crew crack more ice and fall sooner. Light crew can stand where brutes cannot.'],
    ['2 · READ THE FORECAST', 'Damage, hit chance, combo and the ice chain are printed before you commit.'],
    ['3 · THE LAKE ANSWERS', 'At round end the ice thaws, foes act on their printed intent, and broken tiles take bodies.'],
  ];
  cards.forEach(([title, body], i) => {
    const x = 42 + i * 322;
    panel(ctx, x, 112, 298, 410, 'rgba(8,28,44,0.94)', '#5ea6c6');
    text(ctx, title, x + 149, 146, 17, '#ffd166', 'center', 900);
    ctx.beginPath(); ctx.ellipse(x + 149, 286, 118, 58, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#eaf7fc'; ctx.fill(); ctx.strokeStyle = '#7fc4d8'; ctx.lineWidth = 3; ctx.stroke();
    if (i === 0) {
      drawUnitAt(ctx, asCrew(CLASSES[7]), x + 92, 292, 0.72, G.time, { hp: false });
      drawUnitAt(ctx, asCrew(CLASSES[3]), x + 208, 300, 0.82, G.time, { hp: false });
      text(ctx, 'WT ●○○', x + 92, 356, 13, '#12344a', 'center', 900);
      text(ctx, 'WT ●●●', x + 208, 356, 13, '#b33a2b', 'center', 900);
    } else if (i === 1) {
      pill(ctx, x + 34, 218, 230, 92, '#12344a', '#ffd166');
      text(ctx, '7–9 DMG · 85% HIT', x + 149, 248, 20, '#ffffff', 'center', 900);
      text(ctx, 'ICE 62% → 41%', x + 149, 280, 18, '#b8f1ff', 'center', 900);
      text(ctx, 'BRUTE FALLS', x + 149, 356, 17, '#ffb3a7', 'center', 900);
    } else {
      ctx.beginPath(); ctx.ellipse(x + 149, 292, 66, 30, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#07334d'; ctx.fill();
      for (let r = 24; r < 92; r += 22) {
        ctx.beginPath(); ctx.ellipse(x + 149, 292, r, r / 2.2, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(94,166,198,0.8)'; ctx.lineWidth = 3; ctx.stroke();
      }
      text(ctx, 'THROUGH THE ICE', x + 149, 356, 15, '#12344a', 'center', 900);
    }
    wrapText(ctx, body, x + 28, 404, 242, 15, '#eaf7fc', 22);
  });
  button(ctx, 362, 548, 300, 52, '← BACK', 'back', { size: 18 });
  text(ctx, 'G danger · T tip · Z undo · E end turn · C codex · Esc pause · N sound',
    512, 626, 13, '#ffffff', 'center', 800);
}
export function drawSquad(ctx, w, h) {
  drawWorld(ctx, w, h, { props: false });
  G.squadPick = G.squadPick || ['frostbow', 'spearwarden', 'lanternkeeper', 'netcaster'];
  textShadow(ctx, 'CHOOSE YOUR CREW', 512, 42, 34, '#ffd166', 'center', 900);
  text(ctx, `Pick 4 · total weight ${squadWeight()}/${SQUAD_WEIGHT_CAP} · heavy crew crack more ice`,
    512, 72, 16, '#ffffff', 'center', 800);
  CLASSES.forEach((cls, i) => {
    const x = 34 + (i % 4) * 244, y = 92 + Math.floor(i / 4) * 138;
    const picked = G.squadPick.includes(cls.id);
    panel(ctx, x, y, 228, 124, picked ? 'rgba(92,62,8,0.95)' : 'rgba(8,28,44,0.92)',
      picked ? '#ffd166' : '#5ea6c6');
    drawUnitAt(ctx, asCrew(cls), x + 48, y + 96, 0.58, G.time, { hp: false });
    text(ctx, cls.name, x + 88, y + 28, 15, picked ? '#ffd166' : '#ffffff', 'left', 900);
    text(ctx, `HP ${cls.hp} · MOVE ${cls.move}`, x + 88, y + 52, 12.5, '#cfe8f2', 'left', 800);
    text(ctx, `RANGE ${cls.range[0]}-${cls.range[1]} · WT ${weightDots(cls.weight)}`,
      x + 88, y + 74, 12.5, '#cfe8f2', 'left', 800);
    text(ctx, picked ? '✓ IN SQUAD' : 'click to add', x + 88, y + 100, 12,
      picked ? '#5fd68a' : '#9fcbe2', 'left', 900);
    registerButton(x, y, 228, 124, `squad:${cls.id}`, cls.name);
  });
  text(ctx, G.squadNote || 'Pick four crew.', 512, 528, 15, '#ffe9b8', 'center', 900);
  button(ctx, 282, 548, 210, 52, '← MENU', 'menu', { size: 17 });
  button(ctx, 532, 548, 210, 52, 'SET SAIL →', 'setSail',
    { size: 18, fill: '#b97d10', top: '#ffd166', color: '#2e1f0e' });
}
export function drawPause(ctx) {
  ctx.fillStyle = 'rgba(4,14,28,0.72)'; ctx.fillRect(0, 0, 1024, 640);
  panel(ctx, 332, 92, 360, 456, 'rgba(8,28,44,0.98)', '#ffd166');
  textShadow(ctx, 'PAUSED', 512, 142, 36, '#ffd166', 'center', 900);
  text(ctx, `Battle ${G.battleNumber}/36 · Round ${G.turn}/${G.roundLimit || 10}`,
    512, 174, 15, '#cfe8f2', 'center', 800);
  [['RESUME', 'resume'], ['HOW TO PLAY', 'howto'], ['CODEX', 'codex'],
    ['ABANDON BATTLE', 'abandon'], ['QUIT TO TITLE', 'quit']]
    .forEach(([label, action], i) => button(ctx, 392, 202 + i * 62, 240, 50, label, action,
      { size: 17, fill: i ? '#12344a' : '#b97d10', top: i ? '#1b4a66' : '#ffd166',
        color: i ? '#ffffff' : '#2e1f0e' }));
}
function scrollRows(ctx, rows, render) {
  // Ten rows fill the codex panel to its foot: no dead empty band under
  // the catalogue, and one more combo of the 72 is visible at a glance.
  const max = Math.max(0, rows.length - 10);
  G.codexScroll = Math.max(0, Math.min(max, G.codexScroll || 0));
  rows.slice(G.codexScroll, G.codexScroll + 10).forEach((row, i) => render(row, 370 + i * 24.5));
  if (max) {
    bar(ctx, 966, 352, 8, 238, (G.codexScroll + 10) / rows.length, '#ffd166');
    text(ctx, 'wheel / ↑↓ scroll', 880, 612, 11, '#9fcbe2', 'center', 800);
  }
}
export function drawCodexList(ctx) {
  if (G.codexTab === 'foes') {
    text(ctx, '24 FOES · 6 BOSSES · HOW THEY HUNT', 60, 346, 20, '#ffd166', 'left', 900);
    scrollRows(ctx, [...FOES, ...BOSSES], (foe, y) => {
      text(ctx, foe.name, 60, y, 13.5, foe.boss ? '#ffb3a7' : '#ffffff', 'left', 900);
      text(ctx, `HP ${foe.hp} WT ${weightDots(foe.weight)}`, 300, y, 12, '#b8f1ff', 'left', 800);
      text(ctx, foeBehavior(foe), 440, y, 12, '#eaf7fc', 'left', 700);
    });
    return true;
  }
  if (G.codexTab === 'terrain') {
    text(ctx, '36 TERRAIN RULES', 60, 346, 20, '#ffd166', 'left', 900);
    scrollRows(ctx, TERRAIN, (rule, y) => {
      text(ctx, rule.name, 60, y, 13.5, '#ffffff', 'left', 900);
      text(ctx, rule.desc || rule.effect || rule.rule || '', 330, y, 12, '#eaf7fc', 'left', 700);
    });
    return true;
  }
  if (G.codexTab === 'combos') {
    text(ctx, 'ALL 72 COMBOS THAT CHAIN', 60, 346, 20, '#ffd166', 'left', 900);
    scrollRows(ctx, COMBOS, (combo, y) => {
      text(ctx, combo.name, 60, y, 13.5, '#ffffff', 'left', 900);
      text(ctx, combo.effect, 470, y, 12.5, '#b8f1ff', 'left', 800);
    });
    return true;
  }
  if (G.codexTab === 'statuses') {
    const rows = [
      ['BRACED', 'Anchored for 1 round: weight does not crack the tile.'],
      ['THIN ICE', 'Forecast shows the fall before you commit.'],
      ['THROUGH THE ICE', 'Body sinks under the snow board; rings mark the hole.'],
      ['COMBO', 'Ability plus ice state adds damage or extra crack.'],
      ['INTENT', 'Every foe prints its next target and damage.'],
      ['DANGER / TIP', 'G paints weak ice. T forecasts cracks and falls.'],
      ['UNDO', 'Z takes back the last move before an ability is used.'],
      ['ROUND LIMIT', 'Finish the objective before the printed round ends.'],
      ['SOUND', 'N toggles sound; the menu button shows its state.'],
    ];
    text(ctx, 'STATUSES · WHAT THE LAKE MEANS', 60, 346, 20, '#ffd166', 'left', 900);
    scrollRows(ctx, rows, ([name, desc], y) => {
      text(ctx, name, 60, y, 14, '#ffd166', 'left', 900);
      text(ctx, desc, 300, y, 13, '#ffffff', 'left', 700);
    });
    return true;
  }
  return false;
}
