import { G, addLog, crewAlive, tileAt } from './game-state-holds-the-whole-lake.js';
import { runEnemyTurn } from './enemy-turn-moves-and-attacks.js';
import { checkAllFalls } from './units-fall-through-broken-ice.js';
import { crackTile } from './crack-the-ice-and-spread-the-damage.js';
import { checkBattleEnd } from './win-lose-and-the-next-battle.js';
import { sfx } from './sound-toggle-and-lake-noises.js';
export function endTurn() {
  if (G.phase !== 'crew') return;
  G.phase = 'foe';
  runEnemyTurn();
  for (const unit of [...G.units]) {
    if (!unit.alive) continue;
    const load = unit.anchored ? 0 : Math.round(unit.weight * 1.6);
    if (load) crackTile(unit.x, unit.y, load, false);
  }
  const lakeThaw = G.battleNumber >= 26 ? 3 : G.battleNumber >= 16 ? 2 : 1;
  for (const row of G.tiles) for (const t of row) if (t.ice > 0) t.ice = Math.max(0, t.ice - lakeThaw);
  checkAllFalls();
  if (G.turn >= (G.roundLimit || 10) && G.phase !== 'over') {
    G.phase = 'over';
    G.message = 'DEFEAT — the round limit passed';
    addLog(`Round ${G.turn}/${G.roundLimit}: the lake closes the objective.`);
    return;
  }
  G.turn++;
  G.phase = 'crew';
  for (const unit of crewAlive()) { unit.acted = false; unit.moved = false; unit.anchored = false; }
  const sel = crewAlive()[0];
  if (sel) G.selectedId = sel.id;
  addLog(`Turn ${G.turn}. Ice groans under everyone.`);
  sfx.crack();
  checkBattleEnd();
  void tileAt;
}
