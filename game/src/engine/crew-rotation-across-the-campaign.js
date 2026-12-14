import { CLASSES } from '../data/catalog-classes-and-abilities.js';
export function crewForBattle(battleNumber) {
  if (battleNumber === 4) return ['frostbow', 'spearwarden', 'lanternkeeper', 'netcaster'];
  const start = (battleNumber - 1) % CLASSES.length;
  return [0, 3, 6, 9].map((off) => CLASSES[(start + off) % CLASSES.length].id);
}
