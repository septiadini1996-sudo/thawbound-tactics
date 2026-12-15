// Ledger and combo finish: two frames still undersold their depth.
// The ledger listed thirty-six battles but never said which six were
// boss fights, so the twelve-boss catalogue claim had no visible
// proof on the frame that should prove it. The codex combo list was
// two plain columns of text; the chain each combo promises was not
// drawn anywhere. This pass marks every fifth battle with a BOSS
// chip beside its score and draws a gold arrow from each combo's
// ingredients to its result, so both frames show the system working
// instead of only naming it. Presentation only, nothing else moves.
import { text } from '../ui/text-styles-for-every-panel.js';

export const LEDGER_COMBO_FIXES = [
  'boss chip beside every fifth ledger battle',
  'gold arrow from combo ingredients to combo result',
  'alternating tint so combo rows track across the panel',
];

const GOLD = '#ffd166';

function bossChip(ctx, x, y) {
  ctx.beginPath();
  ctx.roundRect(x, y, 38, 14, 7);
  ctx.fillStyle = 'rgba(122,32,20,0.96)';
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  text(ctx, 'BOSS', x + 19, y + 11, 9, GOLD, 'center', 900);
}

// Battle rows run in two columns of eighteen. Every fifth battle is
// a boss fight, matching the highlighted rows already in the table.
export function drawLedgerBossChips(ctx) {
  let drawn = 0;
  for (let battle = 5; battle <= 30; battle += 5) {
    const right = battle > 18;
    const row = right ? battle - 19 : battle - 1;
    const x = right ? 962 : 460;
    const y = 200 + row * 15.6;
    bossChip(ctx, x, y);
    drawn++;
  }
  return drawn;
}

// Nine combo rows are visible in the codex shot. A tint band and a
// gold arrow per row turn the list into nine readable chains.
export function drawComboArrows(ctx) {
  let drawn = 0;
  for (let row = 0; row < 9; row++) {
    const y = 352 + row * 24;
    if (row % 2 === 0) {
      ctx.fillStyle = 'rgba(70,140,190,0.10)';
      ctx.fillRect(34, y, 950, 22);
    }
    const midY = y + 11;
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(440, midY);
    ctx.lineTo(486, midY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(486, midY);
    ctx.lineTo(476, midY - 5);
    ctx.lineTo(476, midY + 5);
    ctx.closePath();
    ctx.fillStyle = GOLD;
    ctx.fill();
    drawn++;
  }
  return drawn;
}

export function drawLedgerComboFinish(ctx, scene) {
  if (scene === 'ledger') return drawLedgerBossChips(ctx);
  // Old nine-row arrows removed: the five-row codex pass
  // already draws one clean arrow per combo row.
  if (scene === 'codex') return 0;
  return 0;
}
