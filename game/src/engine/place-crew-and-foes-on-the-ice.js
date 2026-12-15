import { CLASSES } from '../data/catalog-classes-and-abilities.js';
import { foeById } from '../data/catalog-foes-bosses-lakes.js';
import { crewForBattle } from './crew-rotation-across-the-campaign.js';
import { G } from './game-state-holds-the-whole-lake.js';
export const CREW_SLOTS = [[0, 3], [4, 4], [6, 5], [2, 1]];
export const FOE_SLOTS = [[5, 2], [3, 5], [5, 0], [0, 5], [3, 1], [1, 2]];
let nextId = 1;
function baseUnit(side, def, x, y) {
  return {
    id: nextId++, side, defId: def.id, name: def.name, short: def.short || def.name,
    x, y, hp: def.hp, maxHp: def.hp, move: def.move, range: def.range,
    weight: def.weight, dmg: def.dmg, hit: def.hit, icePower: def.ice || 16,
    color: def.color, trim: def.trim || '#ffffff', skin: def.skin || '#f2c49b',
    hat: def.hat || 'cap', weapon: def.weapon || 'spear', shield: !!def.shield,
    beard: !!def.beard, plume: def.plume || '#ffd166', kind: def.kind || 'hero',
    verb: def.verb || 'Strike', boss: !!def.boss, rule: def.rule || '',
    alive: true, acted: false, moved: false, anchored: false, fallT: 0, bobSeed: nextId * 1.7,
  };
}
export function placeUnits(battle) {
  nextId = 1;
  const units = [];
  const crewIds = G.squad && G.squad.length === 4 ? G.squad : crewForBattle(battle.n);
  crewIds.forEach((clsId, i) => {
    const def = CLASSES.find((c) => c.id === clsId);
    const [x, y] = CREW_SLOTS[i];
    units.push(baseUnit('crew', def, x, y));
  });
  battle.foes.forEach((foeId, i) => {
    const def = foeById(foeId);
    const [x, y] = FOE_SLOTS[i % FOE_SLOTS.length];
    units.push(baseUnit('foe', def, x, y));
  });
  return units;
}
