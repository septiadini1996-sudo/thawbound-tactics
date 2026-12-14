// Melt water and soft snow: terrain that swallows weight quietly.
export const waterTerrain = [
  { id: 'melt-pool', name: 'Melt Pool', color: '#8fc9dc', iceMod: -26, moveCost: 2, effect: 'Melts neighbours 4% a turn' },
  { id: 'fish-hole', name: 'Fish Hole', effect: 'A hole with a history of fish', iceMod: -40, moveCost: 9, color: '#1b6a84' },
  { id: 'shallow-shelf', name: 'Shallow Shelf', effect: 'Falling here only soaks you', iceMod: -16, moveCost: 2, color: '#bfe0ec' },
  { id: 'snowdrift', name: 'Snowdrift', color: '#e9f3f8', iceMod: 10, moveCost: 2, effect: 'Spreads weight, hides cracks' },
  { id: 'frost-flowers', name: 'Frost Flowers', effect: 'Beautiful, and the ice is thin', iceMod: -12, moveCost: 1, color: '#e2f2f8' },
  { id: 'tar-patch', name: 'Tar Patch', effect: 'Sticky: slide effects stop here', iceMod: 4, moveCost: 2, color: '#4a4a52' },
];
