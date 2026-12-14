import { COLS, ROWS } from './isometric-grid-math-for-the-lake.js';
import { clamp } from './small-numbers-clamped-and-formatted.js';
import { TERRAIN } from '../data/catalog-foes-bosses-lakes.js';
const PROP_IDS = ['crate', 'barrel', 'lantern-post', 'ice-spire', 'pine-stump', 'anchor-stone'];
export function buildTiles(battle, rng) {
  const tiles = [];
  for (let y = 0; y < ROWS; y++) {
    const row = [];
    for (let x = 0; x < COLS; x++) {
      const roll = rng();
      let terrain = 'thick-ice';
      if (roll < 0.16) terrain = 'thin-ice';
      else if (roll < 0.24) terrain = 'crack-line';
      else if (roll < 0.30) terrain = 'snowdrift';
      else if (roll < 0.35) terrain = 'melt-pool';
      else if (roll < 0.40) terrain = 'refrozen-patch';
      else if (roll < 0.44) terrain = 'frost-flowers';
      const t = TERRAIN.find((e) => e.id === terrain);
      row.push({
        x, y, terrain,
        ice: clamp(battle.ice + t.iceMod + Math.round((rng() - 0.5) * 18), 8, 100),
        crackSeed: Math.floor(rng() * 1000),
        prop: null,
      });
    }
    tiles.push(row);
  }
  // A few props the plan must walk around, never on spawn tiles.
  const spots = [[0, 0], [6, 0], [0, 5], [6, 5], [3, 0], [6, 3]];
  spots.forEach(([x, y], i) => {
    if (rng() < 0.85) tiles[y][x].prop = PROP_IDS[(battle.seed + i) % PROP_IDS.length];
  });
  return tiles;
}
export function averageIce(tiles) {
  let sum = 0; let n = 0;
  for (const row of tiles) for (const t of row) { sum += t.ice; n++; }
  return Math.round(sum / Math.max(1, n));
}
