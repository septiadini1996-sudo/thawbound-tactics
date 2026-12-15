// Final-thaw terrain: twelve more rules the tile builder can place,
// each changing ice, movement, or what a forecast must warn about.
export const finalThawTerrain = [
  { id: 'black-ice', name: 'Black Ice', color: '#22384a', iceMod: -16, moveCost: 1, effect: 'Slides carry one tile farther' },
  { id: 'snow-drift', name: 'Snow Drift', color: '#ffffff', iceMod: 10, moveCost: 2, effect: 'Heavy foes sink and slow' },
  { id: 'ember-vent', name: 'Ember Vent', color: '#8a4a2a', iceMod: -18, moveCost: 1, effect: 'Melts its tile every round' },
  { id: 'rope-anchor', name: 'Rope Anchor', color: '#a8875a', iceMod: 12, moveCost: 1, effect: 'Crew here cannot be dragged' },
  { id: 'crack-cross', name: 'Crack Cross', color: '#6ab8d8', iceMod: -20, moveCost: 1, effect: 'Cracks spread in four directions' },
  { id: 'frozen-reed', name: 'Frozen Reed', color: '#7a9a6a', iceMod: 4, moveCost: 2, effect: 'Light crew hide, heavy crew break through' },
  { id: 'sun-pool', name: 'Sun Pool', color: '#3a9ac9', iceMod: -22, moveCost: 2, effect: 'Forecast falls read as certain' },
  { id: 'ice-teeth', name: 'Ice Teeth', color: '#cfeef8', iceMod: -6, moveCost: 2, effect: 'Sliding units stop and take damage' },
  { id: 'lantern-post', name: 'Lantern Post', color: '#d8a84a', iceMod: 6, moveCost: 1, effect: 'Neighbour tiles read their ice aloud' },
  { id: 'hollow-dome', name: 'Hollow Dome', color: '#9ad4ea', iceMod: -26, moveCost: 1, effect: 'Looks thick, holds almost nothing' },
  { id: 'salt-line', name: 'Salt Line', color: '#e8e0c8', iceMod: -8, moveCost: 1, effect: 'Refreeze never crosses this line' },
  { id: 'keel-shadow', name: 'Keel Shadow', color: '#2a4a66', iceMod: -14, moveCost: 2, effect: 'Deep water under a thin skin' },
];
