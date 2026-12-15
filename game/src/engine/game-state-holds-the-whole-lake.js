export const G = {
  scene: 'menu',
  battleNumber: 4,
  battle: null,
  lake: null,
  tiles: [],
  units: [],
  selectedId: null,
  abilityIndex: 0,
  targetId: null,
  hoverTile: null,
  turn: 1,
  phase: 'crew',
  log: [],
  floaters: [],
  particles: [],
  buttons: [],
  time: 0,
  soundOn: true,
  message: '',
  lastMiss: null,
  codexClass: 0,
  codexTab: 'classes',
  stats: { won: 0, drowned: 0, saved: 0, iceBroken: 0, combos: 0, misses: 0, score: 0 },
  progress: { wonBattles: [], rows: {} },
  rng: Math.random,
  shake: 0,
  overlay: '',
  undo: null,
  confirmEnd: false,
  paused: false,
  returnScene: 'menu',
  codexScroll: 0,
  squad: null,
  squadPick: ['frostbow', 'spearwarden', 'lanternkeeper', 'netcaster'],
  squadNote: 'Pick four crew.',
  cursor: { x: 4, y: 3 },
  roundLimit: 10,
};
export const selectedUnit = () => G.units.find((u) => u.id === G.selectedId && u.alive) || null;
export const targetUnit = () => G.units.find((u) => u.id === G.targetId && u.alive) || null;
export const crewAlive = () => G.units.filter((u) => u.side === 'crew' && u.alive);
export const foesAlive = () => G.units.filter((u) => u.side === 'foe' && u.alive);
export const unitAt = (x, y) => G.units.find((u) => u.alive && u.x === x && u.y === y) || null;
export const tileAt = (x, y) => (G.tiles[y] && G.tiles[y][x]) || null;
export function addLog(line) {
  G.log.unshift(line);
  G.log = G.log.slice(0, 5);
}
