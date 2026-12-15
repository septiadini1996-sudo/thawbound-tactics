import { G, crewAlive, targetUnit, tileAt } from '../engine/game-state-holds-the-whole-lake.js';
import { button } from './buttons-that-register-their-clicks.js';
import { PANEL_X, PANEL_W } from './unit-card-in-the-right-panel.js';
import { fallThreshold } from '../engine/small-numbers-clamped-and-formatted.js';
export function drawEndTurnAndNav(ctx) {
  const nav = [['UNDO Z', 'undo'], ['DANGER G', 'danger'], ['TIP T', 'tip'], ['PAUSE', 'pause']];
  nav.forEach(([label, action], i) => {
    const navOpts = { size: 9.5, fill: '#12344a', top: '#1b4a66' };
    button(ctx, PANEL_X + i * 56, 538, 52, 26, label, action, navOpts);
  });
  const ready = crewAlive().filter((u) => !u.acted).length;
  const target = targetUnit();
  let sub = `${ready} crew still to act`;
  if (target && tileAt(target.x, target.y).ice <= fallThreshold(target.weight) + 21) {
    sub = `${ready} to act · ${target.short} falls`;
  }
  if (G.phase === 'over') {
    button(ctx, PANEL_X, 570, PANEL_W, 60, G.message.includes('VICTORY') ? 'NEXT BATTLE' : 'TRY AGAIN',
      G.message.includes('VICTORY') ? 'next' : 'restart',
      { size: 22, fill: '#b97d10', top: '#ffd166', color: '#2e1f0e', sub: G.message, subColor: '#5d3a18' });
  } else {
    button(ctx, PANEL_X, 570, PANEL_W, 60, G.confirmEnd ? 'CONFIRM END?' : 'END TURN', 'endTurn',
      { size: 24, fill: G.confirmEnd ? '#8f2f22' : '#b97d10', top: G.confirmEnd ? '#ff9d8a' : '#ffd166',
        color: '#2e1f0e', sub: G.confirmEnd ? `${ready} crew have not acted` : sub, subColor: '#5d3a18' });
  }
}
