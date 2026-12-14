export const spearwardenAbilities = [
  { id: 'crack-shot', name: 'CRACK SHOT', cls: 'spearwarden', kind: 'crack', dmg: [7, 9], hit: 80, ice: 17, range: [1, 3], cd: 0, desc: 'Drive the spear into the ice at their feet.' },
  { id: 'shield-shove', name: 'SHIELD SHOVE', cls: 'spearwarden', kind: 'shove', dmg: [3, 5], hit: 92, ice: 8, range: [1, 1], cd: 1, desc: 'Push a foe one tile onto worse ice.' },
  { id: 'anchor-stance', name: 'ANCHOR', cls: 'spearwarden', kind: 'anchor', dmg: [0, 0], hit: 100, ice: -18, range: [0, 0], cd: 2, desc: 'Hold ice: your tile refreezes hard.' },
  { id: 'brace-line', name: 'BRACE LINE', cls: 'spearwarden', kind: 'anchor', dmg: [0, 0], hit: 100, ice: -10, range: [0, 1], cd: 2, desc: 'Adjacent allies crack ice half as fast.' },
  { id: 'thaw-pierce', name: 'THAW PIERCE', cls: 'spearwarden', kind: 'crack', dmg: [9, 12], hit: 76, ice: 28, range: [1, 2], cd: 3, desc: 'One thrust, two tiles of bad news.' },
];
