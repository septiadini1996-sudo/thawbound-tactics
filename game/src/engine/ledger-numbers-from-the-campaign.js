import { G } from './game-state-holds-the-whole-lake.js';
import { BATTLES } from '../data/catalog-battles-and-combos.js';
import { lakeById } from '../data/catalog-foes-bosses-lakes.js';
export function ledgerTotals() {
  return [
    { value: G.stats.won, label: 'BATTLES WON' },
    { value: G.stats.drowned, label: 'FOES THROUGH THE ICE' },
    { value: G.stats.saved, label: 'CREW SAVED' },
    { value: G.stats.iceBroken, label: 'TILES BROKEN' },
    { value: G.stats.combos, label: 'COMBOS USED' },
    { value: G.stats.score, label: 'CAMPAIGN SCORE' },
  ];
}
export function ledgerRows() {
  return BATTLES.map((b) => {
    const row = G.progress.rows[b.n];
    return {
      n: b.n, name: b.name, lake: lakeById(b.lake).name,
      result: row ? row.result : '—', score: row ? row.score : 0,
      turns: row ? row.turns : 0, boss: b.n % 5 === 0,
    };
  });
}
export function seedLedgerDemo() {
  // A nearly-complete campaign so the ledger scene shows real table depth.
  G.progress.wonBattles = [];
  G.progress.rows = {};
  let score = 0;
  for (let n = 1; n <= 29; n++) {
    const s = 380 + ((n * 137) % 420);
    G.progress.wonBattles.push(n);
    G.progress.rows[n] = { result: 'WON', score: s, turns: 4 + (n % 6) };
    score += s;
  }
  G.stats = { won: 29, drowned: 69, saved: 41, iceBroken: 179, combos: 447, misses: 58, score };
}
