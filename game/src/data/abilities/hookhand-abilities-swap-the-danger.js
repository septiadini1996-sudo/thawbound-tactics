export const hookhandAbilities = [
  { id: 'swap-hook', name: 'SWAP HOOK', cls: 'hookhand', kind: 'shove', dmg: [5, 8], hit: 88, ice: 16, range: [1, 3], cd: 0, desc: 'Trade tiles with a foe on thicker ice.' },
  { id: 'hook-yank', name: 'HOOK YANK', cls: 'hookhand', kind: 'lure', dmg: [4, 6], hit: 90, ice: 14, range: [1, 3], cd: 1, desc: 'Yank a foe onto your cracked tile.' },
  { id: 'rope-bridge', name: 'ROPE BRIDGE', cls: 'hookhand', kind: 'rescue', dmg: [-4, -2], hit: 100, ice: -10, range: [1, 4], cd: 2, desc: 'Rope an ally across open water.' },
  { id: 'anchor-hook', name: 'ANCHOR HOOK', cls: 'hookhand', kind: 'anchor', dmg: [0, 0], hit: 100, ice: -18, range: [0, 1], cd: 2, desc: 'Hook into solid ice and hold.' },
  { id: 'grand-swap', name: 'GRAND SWAP', cls: 'hookhand', kind: 'shove', dmg: [7, 10], hit: 78, ice: 28, range: [2, 4], cd: 3, desc: 'Swap with the boss. Leave him the cracks.' },
];
