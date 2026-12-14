import { G } from './game-state-holds-the-whole-lake.js';
export function registerButton(x, y, w, h, action, label = '') {
  G.buttons.push({ x, y, w, h, action, label });
}
export function clearButtons() {
  G.buttons = [];
}
export function buttonAt(px, py) {
  for (let i = G.buttons.length - 1; i >= 0; i--) {
    const b = G.buttons[i];
    if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) return b;
  }
  return null;
}
