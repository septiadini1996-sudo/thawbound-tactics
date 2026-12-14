import { COMBOS } from '../data/catalog-battles-and-combos.js';
import { tileAt } from './game-state-holds-the-whole-lake.js';
export function situationTags(attacker, target) {
  const tags = [];
  const tile = tileAt(target.x, target.y);
  if (target.weight >= 4) tags.push('weight', 'heavy-foe');
  if (tile && tile.ice < 72) tags.push('thin-ice');
  if (tile && tile.ice < 50) tags.push('cracked-tile');
  if (tile && tile.terrain === 'melt-pool') tags.push('melt-pool');
  if (tile && tile.terrain === 'pressure-ridge') tags.push('pressure-ridge');
  if (tile && tile.terrain === 'crack-line') tags.push('crack-line');
  if (tile && tile.terrain === 'sled-track') tags.push('sled-track');
  if (target.boss) tags.push('boss');
  if (attacker.anchored) tags.push('anchor');
  tags.push('lure');
  return tags;
}
export function findCombo(ability, attacker, target) {
  const tags = situationTags(attacker, target);
  return COMBOS.find((c) => c.a === ability.id && tags.includes(c.b)) || null;
}
