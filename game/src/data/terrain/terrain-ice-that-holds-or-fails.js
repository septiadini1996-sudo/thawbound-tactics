export const iceTerrain = [
  { id: 'thick-ice', name: 'Thick Ice', effect: 'Cracks 40% slower', iceMod: 18, moveCost: 1, color: '#b9dcee' },
  { id: 'thin-ice', name: 'Thin Ice', effect: 'Cracks 60% faster, +10% hit', iceMod: -22, moveCost: 1, color: '#9ccbe2' },
  { id: 'crack-line', name: 'Crack Line', effect: 'Cracks travel along the line', iceMod: -14, moveCost: 1, color: '#a8d0e6' },
  { id: 'refrozen-patch', name: 'Refrozen Patch', effect: 'Fragile new ice, breaks fast', iceMod: -10, moveCost: 1, color: '#cfeef8' },
  { id: 'pressure-ridge', name: 'Pressure Ridge', effect: 'Blocks movement, collapses when cracked', iceMod: 8, moveCost: 3, color: '#dceef6' },
  { id: 'deep-channel', name: 'Deep Channel', effect: 'Open water: falling here is final', iceMod: -60, moveCost: 9, color: '#14586e' },
];
