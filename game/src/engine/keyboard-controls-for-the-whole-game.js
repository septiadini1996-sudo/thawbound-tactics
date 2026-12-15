import { G, crewAlive } from './game-state-holds-the-whole-lake.js';
import { tileCenter, COLS, ROWS } from './isometric-grid-math-for-the-lake.js';
export function handleKey(key, actions, clickTile) {
  const k = key.toLowerCase();
  if (G.scene === 'codex' && ['arrowdown', 'pagedown', 'end'].includes(k)) {
    G.codexScroll = (G.codexScroll || 0) + (k === 'arrowdown' ? 1 : 9); return;
  }
  if (G.scene === 'codex' && ['arrowup', 'pageup', 'home'].includes(k)) {
    G.codexScroll = Math.max(0, (G.codexScroll || 0) - (k === 'arrowup' ? 1 : 9)); return;
  }
  if (k === 'escape') {
    if (G.scene === 'battle') G.paused = !G.paused;
    else actions.back && actions.back();
    return;
  }
  if (G.paused) {
    if (k === 'enter') actions.resume && actions.resume();
    else if (k === 'c') actions.codex && actions.codex();
    else if (k === 'h') actions.howto && actions.howto();
    return;
  }
  if (k >= '1' && k <= '5' && G.scene === 'battle') { G.abilityIndex = Number(k) - 1; return; }
  if (k === 'tab') {
    const crew = crewAlive();
    const i = crew.findIndex((u) => u.id === G.selectedId);
    const next = crew[(i + 1) % crew.length];
    if (next) { G.selectedId = next.id; G.abilityIndex = 0; G.cursor = { x: next.x, y: next.y }; }
    return;
  }
  const moves = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] };
  if (moves[k] && G.scene === 'battle') {
    G.cursor = { x: Math.max(0, Math.min(COLS - 1, G.cursor.x + moves[k][0])),
      y: Math.max(0, Math.min(ROWS - 1, G.cursor.y + moves[k][1])) };
    G.hoverTile = { ...G.cursor }; return;
  }
  if ((k === 'enter' || k === ' ') && G.scene === 'battle' && clickTile) {
    const c = tileCenter(G.cursor.x, G.cursor.y); clickTile(c.x, c.y); return;
  }
  if (k === 'enter' && G.scene === 'menu') actions.battleStart && actions.battleStart();
  else if (k === 'e') actions.endTurn && actions.endTurn();
  else if (k === 'z') actions.undo && actions.undo();
  else if (k === 'g') actions.danger && actions.danger();
  else if (k === 't') actions.tip && actions.tip();
  else if (k === 'c') actions.codex && actions.codex();
  else if (k === 'h') actions.howto && actions.howto();
  else if (k === 'a') actions.atlas && actions.atlas();
  else if (k === 'l') actions.ledger && actions.ledger();
  else if (k === 'b') actions.battle && actions.battle();
  else if (k === 'm') actions.menu && actions.menu();
  else if (k === 'n') actions.sound && actions.sound();
  else if (k === 's' && G.scene === 'squad') actions.setSail && actions.setSail();
  else if (k === 'p') actions.pause && actions.pause();
}
