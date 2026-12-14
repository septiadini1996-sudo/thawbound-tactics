export const menderAbilities = [
  { id: 'refreeze', name: 'REFREEZE', cls: 'mender', kind: 'refreeze', dmg: [0, 0], hit: 100, ice: -34, range: [0, 3], cd: 0, desc: 'A hole becomes fragile new ice, +34%.' },
  { id: 'cold-mend', name: 'COLD MEND', cls: 'mender', kind: 'heal', dmg: [-8, -6], hit: 100, ice: -10, range: [0, 3], cd: 1, desc: 'Heal an ally and thicken their tile.' },
  { id: 'frost-bolt', name: 'FROST BOLT', cls: 'mender', kind: 'crack', dmg: [4, 6], hit: 90, ice: 8, range: [1, 4], cd: 0, desc: 'Gentle damage, almost no crack.' },
  { id: 'ice-bridge', name: 'ICE BRIDGE', cls: 'mender', kind: 'refreeze', dmg: [0, 0], hit: 100, ice: -26, range: [1, 4], cd: 2, desc: 'Freeze a path across open water.' },
  { id: 'deep-winter', name: 'DEEP WINTER', cls: 'mender', kind: 'refreeze', dmg: [3, 5], hit: 86, ice: -40, range: [1, 4], cd: 4, desc: 'The whole battlefield remembers winter.' },
];
