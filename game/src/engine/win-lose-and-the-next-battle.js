import { G, addLog, crewAlive, foesAlive } from './game-state-holds-the-whole-lake.js';
import { sfx } from './sound-toggle-and-lake-noises.js';
import { battleReward } from './battle-rewards-score-the-campaign.js';
export function checkBattleEnd() {
  if (G.phase === 'over') return G.phase;
  if (!foesAlive().length) {
    G.phase = 'over';
    G.message = 'VICTORY — the lake keeps the rest.';
    if (!G.progress.wonBattles.includes(G.battleNumber)) {
      G.progress.wonBattles.push(G.battleNumber);
      G.stats.won++;
    }
    const rowScore = battleReward(crewAlive().length, G.turn);
    G.progress.rows[G.battleNumber] = { result: 'WON', score: rowScore, turns: G.turn };
    G.stats.score += rowScore;
    addLog(`Battle ${G.battleNumber} won in ${G.turn} turns.`);
    sfx.win();
    return 'won';
  }
  if (!crewAlive().length) {
    G.phase = 'over';
    G.message = 'THE LAKE WINS — crew through the ice.';
    G.progress.rows[G.battleNumber] = { result: 'LOST', score: 0, turns: G.turn };
    addLog('The crew is through the ice. The lake keeps the rest.');
    sfx.splash();
    return 'lost';
  }
  return null;
}
