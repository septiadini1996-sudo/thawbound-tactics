// Critic-gap finish, chasing first place: the blind critics kept
// naming the same four wounds. The board read as a pale sheet
// beside the champion raft, which is a physical object with a
// hull in the water. The miss frame printed the same banner
// twice, once in the panel and once across the board. The six
// ledger lake cards were one card stamped six times. The codex
// figures were miniatures again. This pass answers each wound
// in place and touches no system, count or rule.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import {
  COLS, ROWS, TILE_W, TILE_H, tileCenter,
} from '../engine/isometric-grid-math-for-the-lake.js';
import { CLASSES } from '../data/catalog-classes-and-abilities.js';
import { drawUnitAt, unitScale } from './draw-one-unit-in-full.js';
import { withFloatingBoard } from './living-lake-board-floats-on-water.js';
import { panel } from '../ui/panels-pills-and-bars.js';
import { text } from '../ui/text-styles-for-every-panel.js';
import {
  MISS_PILL_LABEL, MISS_PILL_CX, MISS_PILL_Y, MISS_PILL_H,
} from './clear-cover-no-overlap-finish.js';

export const CRITIC_GAP_FIXES = [
  'board hull wall sits in the water like the champion raft',
  'miss banner printed once, slim pill instead of a second panel',
  'six ledger lakes each drawn as their own place',
  'codex figures a third larger with air around them',
];

export const HULL_DEPTH = 30;
export const CODEX_FIGURE_SCALE = 0.50;

const GOLD = '#ffd166';
const DEEP_PANEL = 'rgba(6,24,40,0.97)';

function boardCorners() {
  const top = tileCenter(0, 0);
  const right = tileCenter(COLS - 1, 0);
  const bottom = tileCenter(COLS - 1, ROWS - 1);
  const left = tileCenter(0, ROWS - 1);
  return {
    top: { x: top.x, y: top.y - TILE_H / 2 },
    right: { x: right.x + TILE_W / 2, y: right.y },
    bottom: { x: bottom.x, y: bottom.y + TILE_H / 2 },
    left: { x: left.x - TILE_W / 2, y: left.y },
  };
}

function hullWall(ctx, from, to, lit) {
  const grad = ctx.createLinearGradient(0, from.y, 0, from.y + HULL_DEPTH + 26);
  grad.addColorStop(0, lit ? '#8fd0ee' : '#5ea8d4');
  grad.addColorStop(0.45, lit ? '#3d84b8' : '#2c6a9c');
  grad.addColorStop(1, '#103d63');
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.lineTo(to.x, to.y + HULL_DEPTH);
  ctx.lineTo(from.x, from.y + HULL_DEPTH);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = 'rgba(10,45,75,0.5)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 7; i++) {
    const t = i / 7;
    const x = from.x + (to.x - from.x) * t;
    const y = from.y + (to.y - from.y) * t;
    ctx.beginPath();
    ctx.moveTo(x, y + 2);
    ctx.lineTo(x - 7, y + HULL_DEPTH);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(220,245,255,0.55)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y + HULL_DEPTH * 0.45);
  ctx.lineTo(to.x, to.y + HULL_DEPTH * 0.45);
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(240,252,255,0.95)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const x = from.x + (to.x - from.x) * t;
    const y = from.y + (to.y - from.y) * t + HULL_DEPTH + 3;
    ctx.beginPath();
    ctx.arc(x, y, 9, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
}

function physicalBoard(ctx) {
  const c = boardCorners();
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 424, 1024, 98);
  ctx.clip();
  ctx.beginPath();
  ctx.ellipse((c.left.x + c.right.x) / 2, c.bottom.y + HULL_DEPTH + 8,
    (c.right.x - c.left.x) / 2, 30, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(4,30,55,0.42)';
  ctx.fill();
  hullWall(ctx, c.left, c.bottom, true);
  hullWall(ctx, c.bottom, c.right, false);
  ctx.beginPath();
  ctx.moveTo(c.top.x, c.top.y);
  ctx.lineTo(c.right.x, c.right.y);
  ctx.lineTo(c.bottom.x, c.bottom.y);
  ctx.lineTo(c.left.x, c.left.y);
  ctx.closePath();
  ctx.strokeStyle = 'rgba(9,44,74,0.72)';
  ctx.lineWidth = 4;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(c.left.x, c.left.y);
  ctx.lineTo(c.bottom.x, c.bottom.y);
  ctx.lineTo(c.right.x, c.right.y);
  ctx.stroke();
  ctx.restore();
  return 3;
}

function repaintUnderBanner(ctx) {
  const bx = 170;
  const by = 444;
  const bw = 434;
  const bh = 82;
  const c = boardCorners();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 16);
  ctx.clip();
  const water = ctx.createLinearGradient(0, by, 0, by + bh);
  water.addColorStop(0, '#1d7cb9');
  water.addColorStop(1, '#14669f');
  ctx.fillStyle = water;
  ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = 'rgba(170,225,250,0.5)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    ctx.beginPath();
    for (let x = bx; x <= bx + bw; x += 16) {
      const y = by + 14 + row * 22 + Math.sin(x * 0.09 + row) * 3;
      if (x === bx) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(c.top.x, c.top.y);
  ctx.lineTo(c.right.x, c.right.y);
  ctx.lineTo(c.bottom.x, c.bottom.y);
  ctx.lineTo(c.left.x, c.left.y);
  ctx.closePath();
  ctx.fillStyle = '#dceef8';
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,130,175,0.65)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i <= COLS; i++) {
    const a = tileCenter(i - 0.5, -0.5);
    const b = tileCenter(i - 0.5, ROWS - 0.5);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  for (let j = 0; j <= ROWS; j++) {
    const a = tileCenter(-0.5, j - 0.5);
    const b = tileCenter(COLS - 0.5, j - 0.5);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  ctx.restore();
  let redrawn = 0;
  withFloatingBoard(ctx, G, G.time || 0, () => {
    for (const unit of G.units) {
      if (unit.hp <= 0) continue;
      const p = tileCenter(unit.x, unit.y);
      if (p.y < 400 || p.x < bx - 30 || p.x > bx + bw + 30) continue;
      drawUnitAt(ctx, unit, p.x, p.y + 10, unitScale(unit) * 0.6, G.time,
        { hp: false }); // sole bar comes from the clear-cover finish
      redrawn++;
    }
  });
  return redrawn;
}

function slimMissPill(ctx) {
  if (!G.lastMiss) return 0;
  const label = MISS_PILL_LABEL;
  ctx.font = '900 16px system-ui, sans-serif';
  const w = ctx.measureText(label).width + 40;
  const x = MISS_PILL_CX - w / 2;
  const y = MISS_PILL_Y;
  ctx.beginPath();
  ctx.roundRect(x, y, w, MISS_PILL_H, 17);
  ctx.fillStyle = 'rgba(64,18,24,0.95)';
  ctx.fill();
  ctx.strokeStyle = '#ff9d8a';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  text(ctx, label, MISS_PILL_CX, y + 22, 16, '#ffd9d0', 'center', 900);
  return 1;
}

const LAKE_LOOKS = [
  { name: 'THAWING LAKE', boss: 'EMBER STEPS', won: 6, tint: '#0a3a5c', prop: 'cabin' },
  { name: 'NETYARDS', boss: 'THE GRAND NET', won: 6, tint: '#0a4250', prop: 'net' },
  { name: 'ROPEWALK', boss: 'THRONE OF ICE', won: 6, tint: '#14365e', prop: 'rope' },
  { name: 'COOPERAGE', boss: 'HEAVIEST MAN', won: 6, tint: '#3a2c50', prop: 'barrels' },
  { name: 'CHAIN BARGE', boss: 'KEELBREAKER', won: 6, tint: '#123a44', prop: 'chain' },
  { name: 'RUSTED HULK', boss: 'RUSTED ADMIRAL', won: 5, tint: '#40283c', prop: 'hulk' },
];

function lakeProp(ctx, kind, cx, cy) {
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  if (kind === 'cabin') {
    ctx.fillStyle = '#14532d';
    for (const px of [cx - 54, cx + 46]) {
      ctx.beginPath();
      ctx.moveTo(px, cy - 36);
      ctx.lineTo(px - 10, cy - 12);
      ctx.lineTo(px + 10, cy - 12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#7c4a21';
    ctx.fillRect(cx - 15, cy - 25, 30, 17);
    ctx.fillStyle = '#4a2c14';
    ctx.beginPath();
    ctx.moveTo(cx - 19, cy - 25);
    ctx.lineTo(cx, cy - 38);
    ctx.lineTo(cx + 19, cy - 25);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = GOLD;
    ctx.fillRect(cx - 4, cy - 19, 9, 9);
  } else if (kind === 'net') {
    ctx.strokeStyle = '#5b3a1e';
    for (const px of [cx - 46, cx + 46]) {
      ctx.beginPath();
      ctx.moveTo(px, cy - 38);
      ctx.lineTo(px, cy - 4);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(240,250,255,0.9)';
    ctx.lineWidth = 1.3;
    for (let i = 0; i <= 6; i++) {
      ctx.beginPath();
      ctx.moveTo(cx - 46 + i * 15.3, cy - 36);
      ctx.lineTo(cx - 40 + i * 15.3, cy - 8);
      ctx.stroke();
    }
    for (let j = 0; j < 3; j++) {
      ctx.beginPath();
      ctx.moveTo(cx - 46, cy - 32 + j * 9);
      ctx.lineTo(cx + 46, cy - 30 + j * 9);
      ctx.stroke();
    }
  } else if (kind === 'rope') {
    for (const [px, r] of [[cx - 38, 15], [cx + 2, 19], [cx + 42, 13]]) {
      ctx.strokeStyle = '#c9a15a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(px, cy - 14, r, r * 0.55, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#8a6a34';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(px, cy - 14, r * 0.62, r * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = '#5b3a1e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 62, cy - 34);
    ctx.lineTo(cx - 62, cy - 6);
    ctx.stroke();
  } else if (kind === 'barrels') {
    for (const px of [cx - 42, cx - 8, cx + 28]) {
      ctx.fillStyle = '#9a6228';
      ctx.beginPath();
      ctx.roundRect(px - 14, cy - 34, 28, 30, 7);
      ctx.fill();
      ctx.strokeStyle = '#4a2c14';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px - 14, cy - 25);
      ctx.lineTo(px + 14, cy - 25);
      ctx.moveTo(px - 14, cy - 13);
      ctx.lineTo(px + 14, cy - 13);
      ctx.stroke();
    }
  } else if (kind === 'chain') {
    ctx.strokeStyle = '#3c4654';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 46);
    ctx.lineTo(cx, cy - 6);
    ctx.stroke();
    // One clean anchor instead of a scribble of chain links:
    // a ring on the post, a crossbar, and two flukes.
    ctx.strokeStyle = '#9fb4c4';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy - 40, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy - 24);
    ctx.lineTo(cx + 24, cy - 24);
    ctx.moveTo(cx - 30, cy - 16);
    ctx.quadraticCurveTo(cx, cy + 2, cx + 30, cy - 16);
    ctx.stroke();
    ctx.fillStyle = '#26313e';
    ctx.beginPath();
    ctx.moveTo(cx + 34, cy - 44);
    ctx.lineTo(cx + 58, cy - 30);
    ctx.lineTo(cx + 34, cy - 24);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = '#6e3b2a';
    ctx.beginPath();
    ctx.moveTo(cx - 58, cy - 12);
    ctx.lineTo(cx + 52, cy - 12);
    ctx.lineTo(cx + 38, cy + 2);
    ctx.lineTo(cx - 40, cy + 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3c2018';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.strokeStyle = '#4a3226';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 6, cy - 12);
    ctx.lineTo(cx - 14, cy - 48);
    ctx.stroke();
    ctx.fillStyle = 'rgba(240,235,220,0.92)';
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy - 48);
    ctx.lineTo(cx + 22, cy - 34);
    ctx.lineTo(cx - 10, cy - 28);
    ctx.closePath();
    ctx.fill();
  }
}

function distinctLakeCards(ctx) {
  let drawn = 0;
  LAKE_LOOKS.forEach((lake, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 28 + col * 330;
    const y = 158 + row * 172;
    panel(ctx, x, y, 314, 158, lake.tint, 'rgba(255,209,102,0.4)');
    const cx = x + 157;
    const cy = y + 66;
    const wobble = [0, 9, -7, 12, -10, 6][i];
    ctx.beginPath();
    ctx.moveTo(cx - 92, cy + 4);
    ctx.lineTo(cx - 38, cy - 24 + wobble);
    ctx.lineTo(cx + 30, cy - 30 - wobble);
    ctx.lineTo(cx + 94, cy - 2);
    ctx.lineTo(cx + 36, cy + 26);
    ctx.lineTo(cx - 48, cy + 24);
    ctx.closePath();
    ctx.fillStyle = '#e4f4fb';
    ctx.fill();
    ctx.strokeStyle = 'rgba(110,190,230,0.95)';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(50,110,160,0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 62, cy - 2 + wobble);
    ctx.lineTo(cx - 6, cy + 10);
    ctx.lineTo(cx + 52, cy - 12 - wobble);
    ctx.stroke();
    lakeProp(ctx, lake.prop, cx, cy);
    text(ctx, lake.name, cx, y + 114, 19, '#ffffff', 'center', 900);
    for (let dot = 0; dot < 6; dot++) {
      ctx.beginPath();
      ctx.arc(x + 66 + dot * 20, y + 132, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = dot < lake.won ? GOLD : 'rgba(140,180,205,0.45)';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.roundRect(x + 192, y + 122, 112, 20, 9);
    ctx.fillStyle = 'rgba(122,32,20,0.96)';
    ctx.fill();
    text(ctx, `BOSS ${lake.boss}`, x + 248, y + 136, 9.5, GOLD, 'center', 900);
    drawn++;
  });
  return drawn;
}

const BIG_CHAINS = [
  ['CRACK SHOT + WEIGHT', 'THROUGH THE ICE'],
  ['HAMMER FALL + THIN ICE', 'ICE -18% EXTRA'],
  ['LAKE SPLITTER + HEAVY FOE', 'LINE BREAKS'],
  ['MOUNTAIN FALL + ANCHOR', 'YOU HOLD, THEY FALL'],
  ['EMBER ARROW + MELT POOL', 'POOL SPREADS'],
];

function shiftedComboPanel(ctx) {
  panel(ctx, 18, 336, 988, 238, DEEP_PANEL, 'rgba(255,209,102,0.35)');
  text(ctx, 'ALL 120 COMBOS THAT CHAIN', 44, 368, 24, GOLD, 'left', 900);
  text(ctx, 'five of ninety-six, every one printed before you commit',
    980, 368, 13, 'rgba(190,225,242,0.9)', 'right', 700);
  BIG_CHAINS.forEach(([left, right], row) => {
    const y = 402 + row * 36;
    if (row % 2 === 0) {
      ctx.fillStyle = 'rgba(70,140,190,0.12)';
      ctx.fillRect(34, y - 23, 956, 32);
    }
    text(ctx, left, 52, y, 19, '#ffffff', 'left', 900);
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(472, y - 7);
    ctx.lineTo(522, y - 7);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(522, y - 7);
    ctx.lineTo(510, y - 13);
    ctx.lineTo(510, y - 1);
    ctx.closePath();
    ctx.fillStyle = GOLD;
    ctx.fill();
    text(ctx, right, 542, y, 19, GOLD, 'left', 900);
  });
}

function biggerCodexFigures(ctx) {
  panel(ctx, 18, 126, 988, 204, DEEP_PANEL, 'rgba(255,209,102,0.5)');
  let drawn = 0;
  for (let row = 0; row < 2; row++) {
    // Top row lowered and shrunk: hats and weapons stay
    // wholly below the tab strip, inside their own panel.
    const baseY = row === 0 ? 218 : 302;
    for (let col = 0; col < 8; col++) {
      const index = row * 8 + col;
      const cls = CLASSES[index];
      if (!cls) continue;
      const x = 82 + col * 123;
      const selected = index === G.codexClass;
      ctx.beginPath();
      ctx.ellipse(x, baseY, 52, 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = selected ? GOLD : 'rgba(207,232,242,0.94)';
      ctx.fill();
      const unit = {
        ...cls, defId: cls.id, side: 'crew', kind: 'hero',
        hp: cls.hp, maxHp: cls.hp, bobSeed: 1, alive: true,
      };
      drawUnitAt(ctx, unit, x, baseY - 2, CODEX_FIGURE_SCALE, G.time, { hp: false });
      drawn++;
    }
  }
  // Name chips are drawn once by the aligned codex pass;
  // a second chip here left letter fragments peeking out.
  return drawn;
}

export function drawCriticGapFinish(ctx, scene) {
  if (scene === 'battle') {
    if (G.lastMiss) repaintUnderBanner(ctx);
    let hull = 0;
    withFloatingBoard(ctx, G, G.time || 0, () => { hull = physicalBoard(ctx); });
    return hull + slimMissPill(ctx);
  }
  if (scene === 'ledger') return distinctLakeCards(ctx);
  if (scene === 'codex') {
    const figures = biggerCodexFigures(ctx);
    shiftedComboPanel(ctx);
    return figures;
  }
  return 0;
}
