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
  if (lantern) {
    lantern.hp = 10;
    // Front corner on his own tile, clear of the
    // Spearwarden and Wolf centre: no stacked figures.
    lantern.x = 6; lantern.y = 5;
  }
  const wolf = G.units.find((u) => u.defId === 'wolf');
  if (wolf) { wolf.x = 2; wolf.y = 5; }
  // Props behind the Brute only hid his health bar
  // and legs; the cover board keeps its other props.
  tileAt(3, 0).prop = null;
  tileAt(6, 3).prop = null;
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
export function stageAfterRound() {
  stageCover();
  const unit = (id) => G.units.find((u) => u.defId === id);
  // Spread after the slide so no two enlarged figures stack
  // in the centre: each survivor owns its own tile of air.
  const slid = {
    frostbow: [1, 2, 9], spearwarden: [3, 3, 7], lanternkeeper: [6, 5, 6],
    netcaster: [3, 0, 10], wolf: [4, 5, 5], hag: [6, 1, 8], cub: [1, 5, 5],
  };
  for (const [id, [x, y, hp]] of Object.entries(slid)) {
    Object.assign(unit(id), { x, y, hp, moved: true, acted: false });
  }
  Object.assign(unit('brute'), { hp: 0, alive: false, fallT: 0.62, acted: true });
  const cracked = [
    [0, 3, 52], [1, 3, 74], [2, 1, 82], [3, 1, 42], [4, 4, 48], [5, 4, 70],
    [6, 5, 38], [5, 5, 43], [3, 5, 18], [4, 5, 41], [5, 0, 84], [6, 0, 80],
    [0, 5, 70], [1, 5, 76], [4, 2, 76], [6, 2, 72], [5, 1, 74], [5, 3, 63],
    [5, 2, 0],
  ];
  for (const [x, y, ice] of cracked) tileAt(x, y).ice = ice;
  G.turn = 4;
  G.phase = 'crew';
  G.battle = { ...G.battle, objective: 'Objective done — clear the remaining foes' };
  G.selectedId = unit('frostbow').id;
  G.targetId = unit('cub').id;
  G.abilityIndex = 0;
  G.log = ['VICTORY — Brute through ice.', 'Round 3: 6 slid, 1 through.'];
  G.stats = { won: 3, drowned: 10, saved: 2, iceBroken: 23, combos: 7, misses: 2, score: 1490 };
  // No floating damage numbers in the proof frame: they
  // drift upward into the mountains and read as scribbles.
  G.floaters = [];
  G.particles = Array.from({ length: 28 }, (_, i) => ({
    x: 522 + Math.cos(i * 2.4) * (18 + i % 5 * 9),
    y: 334 + Math.sin(i * 2.4) * (8 + i % 4 * 5),
    vx: Math.cos(i * 2.4) * 18, vy: -24 - i % 5 * 7,
    size: 3 + i % 4, color: i % 3 ? '#dff6ff' : '#8fd8f2', life: 99,
  }));
  G.lastMiss = {
    title: 'LAST SHOT MISSED', flavour: 'The ice took the shot instead.',
    lines: [['Base Crack Shot', '80%'], ['Thin ice', '+10%'], ['Heavy foe, far', '-5%'], ['Roll', '91 — missed by 6']],
  };
}
export function stageShot(name) {
  if (name === 'cover' || name === 'battle' || name === 'play') stageCover();
  else if (name === 'miss') stageAfterRound();
  else if (name === 'codex') { startBattle(4, 'codex'); G.codexClass = 0; G.codexTab = 'combos'; }
  else if (name === 'atlas') { seedLedgerDemo(); startBattle(36, 'atlas'); seedLedgerDemo(); }
  else if (name === 'ledger') { startBattle(36, 'ledger'); seedLedgerDemo(); }
  else if (name === 'howto') { startBattle(4, 'howto'); G.returnScene = 'menu'; }
  else if (name === 'squad') { startBattle(4, 'squad'); }
  else if (name === 'menu' || name === 'start') { startBattle(4, 'menu'); }
  else startBattle(4, 'menu');
}
export function shotFromUrl() {
  if (typeof location === 'undefined') return null;
  const params = new URLSearchParams(location.search);
  return params.get('shot') || params.get('scene');
}
