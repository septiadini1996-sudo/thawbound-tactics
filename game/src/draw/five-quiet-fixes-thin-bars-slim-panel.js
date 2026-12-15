// Five quiet fixes, on Cio's audit of the v70 frame.
// Nothing new is drawn. Each fix only moves, thins or
// narrows something that already stood on the board:
// health bars become the thin clean bars of the
// champion frame, floating in clear air above every
// head on a slim dark backing; the payoff pill lifts
// well clear of the Brute and the barrel behind him;
// the centre figures are staged a full tile apart so
// no two silhouettes stack; the fallen Brute tilts
// around his own body, so his upper half stays
// visible in the broken hole instead of swinging
// off the canvas; and the right panel narrows,
// giving its width back to the ice. Catalogue,
// systems, numbers and palette do not move.
export const QUIET_FIXES = [
  'thin clean health bar above every head',
  'payoff pill clear of Brute, barrel and horns',
  'centre figures staged a full tile apart',
  'fallen Brute half sunk and visible in hole',
  'right panel narrowed, width back to board',
];

// Champion-style health bar: slim, short, one per
// figure, dark backing only a hair wider than the
// bar itself so it reads as a line, not a pill.
export const THIN_HP_W = 34;
export const THIN_HP_H = 3.5;
export const THIN_HP_PAD = 1.5;
export const THIN_HP_CLEARANCE = 28;

// The payoff pill floats a full figure-head above
// its target: lower edge clear of horns, hat and
// any prop standing on the tile behind the target.
export const QUIET_PAYOFF_LIFT = 204;

// Slimmer right panel: sixteen pixels narrower,
// shifted right so its outer edge keeps the same
// margin from the frame as before.
export const SLIM_PANEL_X = 810;
export const SLIM_PANEL_W = 204;
export const PANEL_WIDTH_SAVED = 220 - SLIM_PANEL_W;

// Staging that keeps the centre honest: in the
// cover the Lanternkeeper stands front-right on
// his own tile, a full tile from Spearwarden and
// Wolf; after the round the three centre figures
// each own a separate column of air.
export const COVER_LANTERN_TILE = [6, 5];
export const AFTER_CENTRE_TILES = {
  spearwarden: [3, 3],
  lanternkeeper: [6, 5],
  wolf: [4, 5],
  hag: [6, 1],
};

// The sinking tilt pivots on the figure itself.
// Rotating around the canvas origin swung the
// fallen body clean off the board, which is why
// the broken hole stood empty in the v70 frame.
export const FALL_TILT = 0.16;
export function fallPivot(x, y) {
  return { x, y, tilt: FALL_TILT };
}
