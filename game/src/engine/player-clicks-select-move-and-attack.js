import { G, selectedUnit, unitAt, addLog } from './game-state-holds-the-whole-lake.js';
import { screenToTile } from './isometric-grid-math-for-the-lake.js';
import { buttonAt } from './click-regions-registered-while-drawing.js';
import { moveRange } from './move-range-across-cracking-ice.js';
import { abilitiesOf } from '../data/catalog-classes-and-abilities.js';
import { resolveAttack } from './resolve-an-attack-on-both-tiles.js';
import { checkBattleEnd } from './win-lose-and-the-next-battle.js';
import { crackTile } from './crack-the-ice-and-spread-the-damage.js';
import { checkFall } from './units-fall-through-broken-ice.js';
import { sfx } from './sound-toggle-and-lake-noises.js';
export function currentAbility(unit) {
  const list = abilitiesOf(unit.defId);
  return list[Math.min(G.abilityIndex, list.length - 1)] || list[0];
}
export function handleClick(px, py, actions) {
  const button = buttonAt(px, py);
  if (button) { sfx.click(); actions[button.action] && actions[button.action](button); return; }
  if (G.scene !== 'battle' || G.phase !== 'crew') return;
  const tile = screenToTile(px, py);
  if (!tile) return;
  const clicked = unitAt(tile.x, tile.y);
  const sel = selectedUnit();
  if (clicked && clicked.side === 'crew') {
    if (sel && clicked.id !== sel.id && ['heal', 'rescue', 'refreeze'].includes(currentAbility(sel).kind)) {
      G.targetId = clicked.id;
      resolveAttack(sel, currentAbility(sel), clicked);
      checkBattleEnd();
      return;
    }
    G.selectedId = clicked.id;
    G.abilityIndex = 0;
    sfx.click();
    return;
  }
  if (!sel || sel.acted) return;
  if (clicked && clicked.side === 'foe') {
    G.targetId = clicked.id;
    const ability = currentAbility(sel);
    const result = resolveAttack(sel, ability, clicked);
    if (result) checkBattleEnd();
    return;
  }
  if (!sel.moved) {
    const reachable = moveRange(sel).find((t) => t.x === tile.x && t.y === tile.y);
    if (reachable) {
      G.undo = { id: sel.id, x: sel.x, y: sel.y, tileX: tile.x, tileY: tile.y,
        ice: G.tiles[tile.y][tile.x].ice };
      G.confirmEnd = false; G.cursor = { x: tile.x, y: tile.y };
      sel.x = tile.x; sel.y = tile.y; sel.moved = true;
      if (sel.weight > 1) crackTile(tile.x, tile.y, sel.weight * 2, false);
      addLog(`${sel.short} moves. Ice underfoot: ${G.tiles[tile.y][tile.x].ice}%.`);
      checkFall(sel);
      checkBattleEnd();
      sfx.click();
    }
  }
}
