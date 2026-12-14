export const sledrunnerAbilities = [
  { id: 'sled-ram', name: 'SLED RAM', cls: 'sledrunner', kind: 'shove', dmg: [5, 8], hit: 85, ice: 18, range: [1, 2], cd: 0, desc: 'Ram a foe one tile back, sled first.' },
  { id: 'rescue-sled', name: 'RESCUE SLED', cls: 'sledrunner', kind: 'rescue', dmg: [-6, -4], hit: 100, ice: -14, range: [1, 3], cd: 1, desc: 'Haul an ally out of a hole, heal them.' },
  { id: 'wide-runners', name: 'WIDE RUNNERS', cls: 'sledrunner', kind: 'anchor', dmg: [0, 0], hit: 100, ice: -16, range: [0, 0], cd: 2, desc: 'Spread weight: your tile stops cracking.' },
  { id: 'hook-drag', name: 'HOOK DRAG', cls: 'sledrunner', kind: 'lure', dmg: [4, 6], hit: 88, ice: 12, range: [1, 3], cd: 2, desc: 'Drag a foe onto the ice you just left.' },
  { id: 'full-charge', name: 'FULL CHARGE', cls: 'sledrunner', kind: 'shove', dmg: [8, 11], hit: 76, ice: 26, range: [2, 3], cd: 3, desc: 'A running sled is a battering ram.' },
];
