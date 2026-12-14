import { G, crewAlive } from './game-state-holds-the-whole-lake.js';
export function handleKey(key, actions) {
  const k = key.toLowerCase();
  if (k >= '1' && k <= '5') { G.abilityIndex = Number(k) - 1; return; }
  if (k === 'tab') {
    const crew = crewAlive();
    const i = crew.findIndex((u) => u.id === G.selectedId);
    const next = crew[(i + 1) % crew.length];
    if (next) { G.selectedId = next.id; G.abilityIndex = 0; }
    return;
  }
  if (k === 'enter' || k === ' ') actions.endTurn && actions.endTurn();
  else if (k === 'escape' || k === 'm') actions.menu && actions.menu();
  else if (k === 'c') actions.codex && actions.codex();
  else if (k === 'a') actions.atlas && actions.atlas();
  else if (k === 'l') actions.ledger && actions.ledger();
  else if (k === 'b') actions.battle && actions.battle();
  else if (k === 's') actions.sound && actions.sound();
  else if (k === 'n') actions.next && actions.next();
}
