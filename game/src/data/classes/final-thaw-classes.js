// Two final-thaw classes: one reads the ice, one moves the crew.
export const saltwarden = {
  id: 'saltwarden', name: 'SALTWARDEN', short: 'SALT', role: 'Line keeper',
  hp: 15, move: 4, range: [1, 3], weight: 2, dmg: [4, 7], hit: 87, ice: 20,
  color: '#c9a86a', trim: '#fff3d6', skin: '#d9a06b', hat: 'hood', weapon: 'spear',
  shield: true, beard: true, plume: '#e8d8a8',
  desc: 'Draws a salt line the thaw cannot cross, then fights from it.',
  trait: 'Salt line: refreeze stops at her tile, cracks do not.',
};
export const keelrunner = {
  id: 'keelrunner', name: 'KEELRUNNER', short: 'KEEL', role: 'Rescue runner',
  hp: 12, move: 6, range: [1, 2], weight: 1, dmg: [3, 6], hit: 90, ice: 14,
  color: '#3a8a7a', trim: '#d8f7ee', skin: '#e8b98a', hat: 'cap', weapon: 'hook',
  shield: false, beard: false, plume: '#7ae8c9',
  desc: 'Runs the keel line under the ice and pulls crew off bad tiles.',
  trait: 'Keel line: slides she starts stop beside an ally.',
};
export const finalThawClasses = [saltwarden, keelrunner];
