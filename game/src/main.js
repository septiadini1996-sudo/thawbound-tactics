import { G } from './engine/game-state-holds-the-whole-lake.js';
import { clearButtons } from './engine/click-regions-registered-while-drawing.js';
import { startBattle } from './engine/start-a-battle-from-the-campaign.js';
import { stageShot, shotFromUrl } from './engine/shot-presets-stage-the-four-frames.js';
import { handleClick } from './engine/player-clicks-select-move-and-attack.js';
import { handleKey } from './engine/keyboard-controls-for-the-whole-game.js';
import { endTurn } from './engine/end-turn-thaw-and-next-round.js';
import { toggleSound } from './engine/sound-toggle-and-lake-noises.js';
import { updateFx } from './draw/particles-and-floating-numbers.js';
import { screenToTile } from './engine/isometric-grid-math-for-the-lake.js';
import { saveProgress, loadProgress } from './engine/progress-saved-between-sessions.js';
import { drawMenu } from './scenes/main-menu-never-skipped.js';
import { drawBattle } from './scenes/battle-scene-the-whole-fight.js';
import { finishFourPercent } from './draw/final-four-percent-figure-and-snow.js';
import { drawCodex } from './scenes/codex-twelve-classes-sixty-abilities.js';
import { drawAtlas } from './scenes/atlas-six-lakes-thirty-battles.js';
import { drawLedger } from './scenes/ledger-the-campaign-remembered.js';
const W = 1024;
const H = 640;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const go = (scene) => () => { G.scene = scene; };
const actions = {
  menu: go('menu'), battle: go('battle'), codex: go('codex'), atlas: go('atlas'), ledger: go('ledger'),
  battleStart: () => startBattle(G.progress.wonBattles.length ? Math.min(30, G.progress.wonBattles.length + 1) : 4, 'battle'),
  sound: () => toggleSound(),
  endTurn: () => { endTurn(); saveProgress(); },
  next: () => { startBattle(Math.min(30, G.battleNumber + 1), 'battle'); saveProgress(); },
  restart: () => startBattle(G.battleNumber, 'battle'),
  tabClasses: () => { G.codexTab = 'classes'; },
  tabAbilities: () => { G.codexTab = 'abilities'; },
  tabCombos: () => { G.codexTab = 'combos'; },
  tabBosses: () => { G.codexTab = 'bosses'; },
};
for (let i = 0; i < 5; i++) actions[`ability${i}`] = () => { G.abilityIndex = i; };
for (let i = 0; i < 12; i++) actions[`codex${i}`] = () => { G.codexClass = i; G.codexTab = 'classes'; };
for (let n = 1; n <= 30; n++) actions[`battle${n}`] = () => startBattle(n, 'battle');
const point = (event) => {
  const rect = canvas.getBoundingClientRect();
  return { x: (event.clientX - rect.left) * (W / rect.width), y: (event.clientY - rect.top) * (H / rect.height) };
};
canvas.addEventListener('click', (event) => {
  const p = point(event);
  handleClick(p.x, p.y, actions);
  saveProgress();
});
canvas.addEventListener('mousemove', (event) => {
  const p = point(event);
  G.hoverTile = G.scene === 'battle' ? screenToTile(p.x, p.y) : null;
});
window.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') event.preventDefault();
  handleKey(event.key, actions);
});
const shot = shotFromUrl();
if (shot) stageShot(shot);
else { loadProgress(); startBattle(4, 'menu'); }
let last = performance.now();
let frames = 0;
let fpsTime = 0;
window.__thawboundFps = 0;
const scenes = { menu: drawMenu, codex: drawCodex, atlas: drawAtlas, ledger: drawLedger, battle: drawBattle };
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  G.time += dt;
  frames++; fpsTime += dt;
  if (fpsTime >= 0.5) { window.__thawboundFps = Math.round(frames / fpsTime); frames = 0; fpsTime = 0; }
  updateFx(dt);
  clearButtons();
  ctx.clearRect(0, 0, W, H);
  (scenes[G.scene] || drawBattle)(ctx, W, H);
  finishFourPercent(ctx, W, H);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__thawbound = G;
