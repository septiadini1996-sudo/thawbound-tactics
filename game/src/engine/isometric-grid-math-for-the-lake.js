export const COLS = 7;
export const ROWS = 6;
// Chase first: the widest board the slim panel allows, 780px across.
export const TILE_W = 120;
export const TILE_H = 54;
// Board widened about ten percent so the playfield, not the panels, is
// what the eye lands on; origin keeps the sheet below the horizon, clear
// of the right panel and the banner strip.
export const ORIGIN = { x: 366, y: 178 }; // below horizon, clear of panel
export function tileCenter(x, y) {
  return { x: ORIGIN.x + (x - y) * (TILE_W / 2), y: ORIGIN.y + (x + y) * (TILE_H / 2) };
}
export function tileCorners(x, y, grow = 0) {
  const c = tileCenter(x, y), w = TILE_W / 2 + grow, h = TILE_H / 2 + grow / 2;
  return [{ x: c.x, y: c.y - h }, { x: c.x + w, y: c.y }, { x: c.x, y: c.y + h }, { x: c.x - w, y: c.y }];
}
export function screenToTile(px, py) {
  const dx = (px - ORIGIN.x) / (TILE_W / 2), dy = (py - ORIGIN.y) / (TILE_H / 2);
  const x = Math.round((dx + dy) / 2), y = Math.round((dy - dx) / 2);
  if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return null;
  const c = tileCenter(x, y);
  return Math.abs(px - c.x) / (TILE_W / 2) + Math.abs(py - c.y) / (TILE_H / 2) <= 1.05 ? { x, y } : null;
}
export const inGrid = (x, y) => x >= 0 && y >= 0 && x < COLS && y < ROWS;
export const neighbours = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]]
  .map(([dx, dy]) => ({ x: x + dx, y: y + dy })).filter((t) => inGrid(t.x, t.y));
