// Ice that holds, ice that fails: the first six terrain rules.
export const iceTerrain = [
  { id: 'thick-ice', name: 'Thick Ice', color: '#b9dcee', iceMod: 18, moveCost: 1, effect: 'Cracks 40% slower' },
  { id: 'thin-ice', name: 'Thin Ice', color: '#9ccbe2', iceMod: -22, moveCost: 1, effect: 'Cracks 60% faster, +10% hit' },
  { id: 'crack-line', name: 'Crack Line', color: '#a8d0e6', iceMod: -14, moveCost: 1, effect: 'Cracks travel along the line' },
  { id: 'refrozen-patch', name: 'Refrozen Patch', effect: 'Fragile new ice, breaks fast', iceMod: -10, moveCost: 1, color: '#cfeef8' },
  { id: 'pressure-ridge', name: 'Pressure Ridge', effect: 'Blocks movement, collapses when cracked', iceMod: 8, moveCost: 3, color: '#dceef6' },
  { id: 'deep-channel', name: 'Deep Channel', effect: 'Open water: falling here is final', iceMod: -60, moveCost: 9, color: '#14586e' },
];
