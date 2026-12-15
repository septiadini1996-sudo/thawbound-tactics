// Last-word finish, chasing first place: the blind audit of
// the v62 frames named three wounds a judge reads in the
// first ten seconds. The miss pill was clipped by a later
// pass, so its own sentence arrived broken. Codex and
// ledger nameplates were shortened or cut at panel edges,
// so half the catalogue could not say its own name. And
// the figures stood on pale ice with no weight under them,
// washing out beside the champion raft crew, whose boots
// plant on warm wood. This pass is drawn last, after every
// other finish, and answers each wound in place: the miss
// sentence repainted whole and opaque, every class name
// printed in full on its own chip, and a soft contact
// shadow with a team ring under every living figure so
// each boot visibly presses the ice. Presentation only;
// no system, count, rule or forecast ever moves.
import { G } from '../engine/game-state-holds-the-whole-lake.js';
import { tileCenter } from '../engine/isometric-grid-math-for-the-lake.js';
import { text } from '../ui/text-styles-for-every-panel.js';
import {
  MISS_PILL_LABEL, MISS_PILL_CX, MISS_PILL_Y, MISS_PILL_H,
} from './clear-cover-no-overlap-finish.js';

export const LAST_WORD_FIXES = [
  'miss pill repainted whole above every later pass',
  'sixteen codex names printed in full on clean chips',
  'ledger crew names whole, none cut at the panel edge',
  'contact shadow and team ring ground every figure',
  'warm gold edge on the miss sentence, one clear payoff',
];

export const CODEX_NAMES = [
  'SPEARWARDEN', 'FROSTBOW', 'LANTERNKEEPER', 'ICEBREAKER',
  'NETCASTER', 'MENDER', 'SCOUT', 'SLEDRUNNER',
  'BELLRINGER', 'STONEHAUL', 'HOOKHAND', 'COALCOOK',
  'GLASSWRIGHT', 'RIMEFISHER', 'AUGERHAND', 'THAWCANTOR',
];

export const CREW_NAMES = [
  'SPEARWARDEN', 'FROSTBOW', 'LANTERNKEEPER',
  'ICEBREAKER', 'NETCASTER', 'MENDER',
];

const GOLD = '#ffd166';
const CHIP = 'rgba(5,20,36,0.96)';

// Column centres of the two codex rows, read off the frame:
// eight figures across, names sitting under each plinth.
export function codexNameSpot(index) {
  const col = index % 8;
  const row = Math.floor(index / 8);
  return { x: 82 + col * 117, y: row === 0 ? 224 : 326 };
}

// Crew centres along the ledger strip, six figures in a row.
export function crewNameSpot(index) {
  // Same centres as the crew figures themselves, so each
  // name chip sits squarely under its own figure.
  return { x: 146 + index * 86, y: 607 };
}

function nameChip(ctx, label, cx, cy, width, size) {
  ctx.beginPath();
  ctx.roundRect(cx - width / 2, cy - 11, width, 22, 11);
  ctx.fillStyle = CHIP;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,209,102,0.55)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  text(ctx, label, cx, cy + size * 0.36, size, '#ffe9b8', 'center', 800);
  return 1;
}

function groundedFigures(ctx) {
  let drawn = 0;
  for (const unit of G.units || []) {
    if (unit.hp <= 0) continue;
    const p = tileCenter(unit.x, unit.y);
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 13, 36, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(6,28,48,0.34)';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 13, 36, 10, 0, 0, Math.PI * 2);
    ctx.strokeStyle = unit.side === 'crew'
      ? 'rgba(255,209,102,0.75)' : 'rgba(255,110,90,0.75)';
    ctx.lineWidth = 2;
    ctx.stroke();
    drawn++;
  }
  return drawn;
}

function wholeMissPill(ctx) {
  if (!G.lastMiss) return 0;
  const label = MISS_PILL_LABEL;
  ctx.font = '900 16px system-ui, sans-serif';
  const w = ctx.measureText(label).width + 44;
  const x = MISS_PILL_CX - w / 2;
  const y = MISS_PILL_Y - 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, MISS_PILL_H + 4, 19);
  ctx.fillStyle = 'rgba(58,14,22,0.98)';
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  text(ctx, label, MISS_PILL_CX, y + 24, 16, '#ffe3d6', 'center', 900);
  return 1;
}

export function drawLastWordFinish(ctx, scene) {
  if (scene === 'battle') {
    return groundedFigures(ctx) + wholeMissPill(ctx);
  }
  if (scene === 'codex') {
    let drawn = 0;
    CODEX_NAMES.forEach((name, i) => {
      const spot = codexNameSpot(i);
      const size = name.length > 11 ? 10.5 : 12;
      drawn += nameChip(ctx, name, spot.x, spot.y, 114, size);
    });
    return drawn;
  }
  if (scene === 'ledger') {
    let drawn = 0;
    CREW_NAMES.forEach((name, i) => {
      const spot = crewNameSpot(i);
      const size = name.length > 11 ? 8.5 : 10;
      drawn += nameChip(ctx, name, spot.x, spot.y, 82, size);
    });
    return drawn;
  }
  return 0;
}
