// Six final-thaw foes and two bosses for the seventh lake.
export const finalThawFoes = [
  { id: 'salt-hound', name: 'SALT HOUND', hp: 11, move: 6, range: [1, 2], weight: 1, dmg: [3, 6], hit: 89, kind: 'wolf', color: '#d8c9a8', verb: 'Snap', desc: 'Licks salt, then bites the seam.' },
  { id: 'keel-shark', name: 'KEEL SHARK', hp: 15, move: 5, range: [1, 2], weight: 3, dmg: [5, 8], hit: 85, kind: 'brute', color: '#3a6a8a', verb: 'Surge', desc: 'A shadow under the whole board.' },
  { id: 'brine-witch', name: 'BRINE WITCH', hp: 12, move: 4, range: [2, 4], weight: 2, dmg: [4, 7], hit: 87, kind: 'hag', color: '#4a9a8a', verb: 'Brine', desc: 'Her melt never refreezes.' },
  { id: 'hollow-bear', name: 'HOLLOW BEAR', hp: 24, move: 3, range: [1, 1], weight: 5, dmg: [7, 10], hit: 79, kind: 'brute', color: '#e8eef4', verb: 'Crush', desc: 'All weight, no floor.' },
  { id: 'dusk-moth', name: 'DUSK MOTH', hp: 8, move: 7, range: [2, 5], weight: 1, dmg: [3, 5], hit: 91, kind: 'hag', color: '#8a6ac9', verb: 'Flutter', desc: 'Dusts cracks open from above.' },
  { id: 'anchor-ghoul', name: 'ANCHOR GHOUL', hp: 17, move: 4, range: [1, 2], weight: 4, dmg: [5, 8], hit: 83, kind: 'brute', color: '#5a6a7a', verb: 'Drag', desc: 'Drags his anchor through the ice.' },
];
export const finalThawBosses = [
  { id: 'salt-queen', name: 'THE SALT QUEEN', hp: 41, move: 3, range: [2, 4], weight: 4, dmg: [7, 11], hit: 84, kind: 'hag', color: '#d8b86a', verb: 'Salt', boss: true, rule: 'Salt court: refreeze fails beside her.', desc: 'She seasons the lake for the fall.' },
  { id: 'keel-leviathan', name: 'KEEL LEVIATHAN', hp: 50, move: 2, range: [1, 3], weight: 6, dmg: [9, 13], hit: 77, kind: 'brute', color: '#1f4a66', verb: 'Keel', boss: true, rule: 'Keel surge: holes pull the row inward.', desc: 'The seventh lake is its back.' },
];
