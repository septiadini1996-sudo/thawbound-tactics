import { G, tileAt } from './game-state-holds-the-whole-lake.js';
import { startBattle } from './start-a-battle-from-the-campaign.js';
import { seedLedgerDemo } from './ledger-numbers-from-the-campaign.js';
export function stageCover() {
  startBattle(4, 'battle');
  G.turn = 3;
  const spear = G.units.find((u) => u.defId === 'spearwarden');
  const brute = G.units.find((u) => u.defId === 'brute');
  const frost = G.units.find((u) => u.defId === 'frostbow');
  const lantern = G.units.find((u) => u.defId === 'lanternkeeper');
  if (spear) { spear.hp = 14; G.selectedId = spear.id; }
  if (frost) frost.hp = 12;
  if (lantern) lantern.hp = 10;
  if (brute) {
    brute.hp = 22;
    G.targetId = brute.id;
    tileAt(brute.x, brute.y).ice = 62;
    tileAt(brute.x, brute.y).terrain = 'thin-ice';
  }
  [[2, 5, 0], [3, 5, 28], [6, 4, 34]].forEach(([x, y, ice]) => { tileAt(x, y).ice = ice; });
  G.abilityIndex = 0;
  G.log = ['Crack spreads east 1 tile.', 'Ice groans under the Brute.'];
  G.stats = { won: 3, drowned: 9, saved: 2, iceBroken: 14, combos: 6, misses: 1, score: 1240 };
  G.progress.wonBattles = [1, 2, 3];
}
export function stageShot(name) {
  if (name === 'cover' || name === 'battle' || name === 'play') stageCover();
  else if (name === 'miss') { stageCover(); G.lastMiss = { title: 'LAST SHOT MISSED', flavour: 'The ice took the shot instead.', lines: [['Base Crack Shot', '80%'], ['Thin ice', '+10%'], ['Heavy foe, far', '-5%'], ['Roll', '91 — missed by 6']] }; }
  else if (name === 'codex') { startBattle(4, 'codex'); G.codexClass = 0; G.codexTab = 'combos'; }
  else if (name === 'atlas') { seedLedgerDemo(); startBattle(36, 'atlas'); seedLedgerDemo(); }
  else if (name === 'ledger') { startBattle(36, 'ledger'); seedLedgerDemo(); }
  else if (name === 'menu' || name === 'start') { startBattle(4, 'menu'); }
  else startBattle(4, 'menu');
}
export function shotFromUrl() {
  if (typeof location === 'undefined') return null;
  const params = new URLSearchParams(location.search);
  return params.get('shot') || params.get('scene');
}
