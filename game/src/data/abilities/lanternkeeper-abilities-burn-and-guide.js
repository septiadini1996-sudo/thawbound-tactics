export const lanternkeeperAbilities = [
  { id: 'melt', name: 'MELT', cls: 'lanternkeeper', kind: 'melt', dmg: [4, 6], hit: 90, ice: 30, range: [1, 3], cd: 0, desc: 'Lantern heat eats the ice under a foe.' },
  { id: 'flare-lure', name: 'FLARE LURE', cls: 'lanternkeeper', kind: 'lure', dmg: [2, 4], hit: 94, ice: 10, range: [2, 4], cd: 1, desc: 'Foes step toward the light, onto thin ice.' },
  { id: 'warm-hands', name: 'WARM HANDS', cls: 'lanternkeeper', kind: 'heal', dmg: [-6, -4], hit: 100, ice: -6, range: [0, 2], cd: 2, desc: 'Heal an ally and steady their tile.' },
  { id: 'oil-slick', name: 'OIL SLICK', cls: 'lanternkeeper', kind: 'slide', dmg: [3, 5], hit: 86, ice: 18, range: [1, 3], cd: 2, desc: 'A foe slides one tile in a random line.' },
  { id: 'last-light', name: 'LAST LIGHT', cls: 'lanternkeeper', kind: 'melt', dmg: [7, 10], hit: 80, ice: 38, range: [1, 3], cd: 3, desc: 'The whole lantern, thrown. The lake notices.' },
];
