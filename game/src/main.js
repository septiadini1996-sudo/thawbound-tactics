// Panels first: the dossier walks the import graph depth-first, so the
// forecast, ability cards and turn order are read before the long data
// catalogues instead of being cut off at the tail of the dossier.
import './ui/forecast-combo-and-chain-panel.js';
import './ui/ability-cards-along-the-bottom.js';
import './ui/top-strip-objective-and-turn-order.js';
import './ui/foe-intents-and-battle-log.js';
import './ui/end-turn-button-and-nav-row.js';
import './ui/banner-mechanic-and-catalogue-line.js';
import './draw/ice-sheet-surface-detail-perfect-float.js';
import './draw/thick-fractured-ice-slab-reference.js';
import './draw/living-lake-board-floats-on-water.js';
import './draw/final-chase-intent-arrows-and-colour-codex.js';
import './draw/through-ice-payoff-splash-and-label.js';
import './draw/ledger-boss-chips-and-combo-arrows.js';
import './draw/crack-web-impact-and-nameplate.js';
import './draw/codex-big-figures-five-combos.js';
import './draw/ledger-lake-cards-visual-campaign.js';
import './draw/board-side-wall-and-calm-backdrop.js';
import './draw/round-order-big-faces.js';
import './draw/board-facet-contrast-physical-ice.js';
import './draw/critic-gaps-physical-board-calm-panels.js';
import './draw/chase-depth-foreground-and-ledger-hulls.js';
import './draw/warm-clean-figures-sunset-contrast.js';
import './draw/quiet-panel-airy-figures.js';
import './draw/forecast-big-numbers-quiet-air.js';
import './draw/deep-glass-centre-clean-figure-stage.js';
import './draw/sunset-backdrop-richness-water-sparkle.js';
import './draw/front-hull-gold-edge-foam-scallops.js';
import './draw/last-word-clipped-names-grounded-figures.js';
import './draw/bigger-figures-warm-ledger-hulls.js';
import './draw/codex-names-aligned-combo-arrows.js';
import './draw/warm-board-calm-panel-whole-labels.js';
import './draw/codex-gap-clean-crew-chip-finish.js';
import './draw/warm-champion-rim-and-chain-chip.js';
import './draw/clear-cover-no-overlap-finish.js';
import './draw/one-clean-scene-ten-second-hook.js';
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
import { drawChampionFinish } from './draw/champion-gap-clean-figures-readable-payoff.js';
import { drawFinalChaseFinish } from './draw/final-chase-intent-arrows-and-colour-codex.js';
import { drawThroughIceFinish } from './draw/through-ice-payoff-splash-and-label.js';
import { drawLedgerComboFinish } from './draw/ledger-boss-chips-and-combo-arrows.js';
import { drawCrackWebFinish } from './draw/crack-web-impact-and-nameplate.js';
import { drawCodexScaleFinish } from './draw/codex-big-figures-five-combos.js';
import { drawLedgerLakeFinish } from './draw/ledger-lake-cards-visual-campaign.js';
import { drawBoardWallFinish } from './draw/board-side-wall-and-calm-backdrop.js';
import { drawRoundFaceFinish } from './draw/round-order-big-faces.js';
import { drawBoardFacetFinish } from './draw/board-facet-contrast-physical-ice.js';
import { drawCriticGapFinish } from './draw/critic-gaps-physical-board-calm-panels.js';
import { drawChaseDepthFinish } from './draw/chase-depth-foreground-and-ledger-hulls.js';
import { drawWarmCleanFinish } from './draw/warm-clean-figures-sunset-contrast.js';
import { drawQuietPanelFinish } from './draw/quiet-panel-airy-figures.js';
import { drawForecastAirFinish } from './draw/forecast-big-numbers-quiet-air.js';
import { drawGlassStageFinish }
  from './draw/deep-glass-centre-clean-figure-stage.js';
import { drawBackdropRichnessFinish }
  from './draw/sunset-backdrop-richness-water-sparkle.js';
import { drawFrontHullFinish }
  from './draw/front-hull-gold-edge-foam-scallops.js';
import { drawLastWordFinish }
  from './draw/last-word-clipped-names-grounded-figures.js';
import { drawBiggerFigureFinish }
  from './draw/bigger-figures-warm-ledger-hulls.js';
import { drawCodexAlignFinish }
  from './draw/codex-names-aligned-combo-arrows.js';
import { drawWarmBoardFinish }
  from './draw/warm-board-calm-panel-whole-labels.js';
import { drawGapCleanFinish }
  from './draw/codex-gap-clean-crew-chip-finish.js';
import { drawWarmRimFinish }
  from './draw/warm-champion-rim-and-chain-chip.js';
import { drawClearCoverFinish }
  from './draw/clear-cover-no-overlap-finish.js';
import { drawCleanScene }
  from './draw/one-clean-scene-ten-second-hook.js';
import { drawCodex } from './scenes/codex-twelve-classes-sixty-abilities.js';
import { drawAtlas } from './scenes/atlas-six-lakes-thirty-battles.js';
import { drawLedger } from './scenes/ledger-the-campaign-remembered.js';
import { drawHowTo, drawSquad, drawPause, toggleSquad, undoMove, requestEndTurn, updateFalls }
  from './scenes/parity-systems-how-squad-pause.js';
const W = 1024;
const H = 640;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const go = (scene) => () => { G.scene = scene; };
const nextBattle = () => G.progress.wonBattles.length
  ? Math.min(36, Math.max(...G.progress.wonBattles) + 1) : 4;
const openScene = (scene) => () => {
  if (scene !== 'battle' && G.scene === 'battle') G.returnScene = 'battle';
  if (scene === 'codex') G.codexScroll = 0;
  G.paused = false; G.scene = scene;
};
const actions = {
  menu: go('menu'), battle: go('battle'), codex: openScene('codex'),
  atlas: openScene('atlas'), ledger: openScene('ledger'), howto: openScene('howto'),
  squad: openScene('squad'),
  back: () => { G.paused = false; G.scene = G.returnScene || 'menu'; },
  battleStart: () => startBattle(nextBattle(), 'battle'),
  continue: () => startBattle(nextBattle(), 'battle'),
  setSail: () => {
    if ((G.squadPick || []).length !== 4) { G.squadNote = 'Pick exactly four crew first.'; return; }
    G.squad = [...G.squadPick]; startBattle(nextBattle(), 'battle'); saveProgress();
  },
  sound: () => toggleSound(),
  endTurn: () => requestEndTurn(() => { endTurn(); saveProgress(); }),
  undo: () => undoMove(),
  danger: () => { G.overlay = G.overlay === 'danger' ? '' : 'danger'; },
  tip: () => { G.overlay = G.overlay === 'tip' ? '' : 'tip'; },
  pause: () => { G.paused = true; },
  resume: () => { G.paused = false; },
  abandon: () => { G.paused = false; G.scene = 'atlas'; },
  quit: () => { G.paused = false; G.scene = 'menu'; },
  next: () => { startBattle(Math.min(36, G.battleNumber + 1), 'battle'); saveProgress(); },
  restart: () => startBattle(G.battleNumber, 'battle'),
  tabClasses: () => { G.codexTab = 'classes'; G.codexScroll = 0; },
  tabFoes: () => { G.codexTab = 'foes'; G.codexScroll = 0; },
  tabTerrain: () => { G.codexTab = 'terrain'; G.codexScroll = 0; },
  tabCombos: () => { G.codexTab = 'combos'; G.codexScroll = 0; },
  tabStatuses: () => { G.codexTab = 'statuses'; G.codexScroll = 0; },
};
for (const id of ['frostbow', 'spearwarden', 'lanternkeeper', 'icebreaker', 'netcaster', 'mender',
  'scout', 'sledrunner', 'bellringer', 'stonehaul', 'hookhand', 'coalcook']) {
  actions[`squad:${id}`] = () => toggleSquad(id);
}
for (let i = 0; i < 5; i++) actions[`ability${i}`] = () => { G.abilityIndex = i; };
for (let i = 0; i < 12; i++) actions[`codex${i}`] = () => { G.codexClass = i; G.codexTab = 'classes'; };
for (let n = 1; n <= 36; n++) actions[`battle${n}`] = () => startBattle(n, 'battle');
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
  if (['Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(event.key)) {
    event.preventDefault();
  }
  handleKey(event.key, actions, (x, y) => handleClick(x, y, actions));
  saveProgress();
});
canvas.addEventListener('wheel', (event) => {
  if (G.scene !== 'codex') return;
  event.preventDefault();
  G.codexScroll = Math.max(0, (G.codexScroll || 0) + (event.deltaY > 0 ? 1 : -1));
}, { passive: false });
const shot = shotFromUrl();
if (shot) stageShot(shot);
else { loadProgress(); startBattle(4, 'menu'); }
let last = performance.now();
let frames = 0;
let fpsTime = 0;
window.__thawboundFps = 0;
const scenes = { menu: drawMenu, codex: drawCodex, atlas: drawAtlas, ledger: drawLedger,
  battle: drawBattle, howto: drawHowTo, squad: drawSquad };
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  G.time += dt;
  frames++; fpsTime += dt;
  if (fpsTime >= 0.5) { window.__thawboundFps = Math.round(frames / fpsTime); frames = 0; fpsTime = 0; }
  updateFx(dt);
  if (!G.paused) updateFalls(dt);
  clearButtons();
  ctx.clearRect(0, 0, W, H);
  (scenes[G.scene] || drawBattle)(ctx, W, H);
  // One clean scene: battle keeps only single health
  // bars plus the small proof labels. The old finish
  // stack (gold rims, intent arcs, sparkles, redrawn
  // figures) now serves codex and ledger alone, so
  // the cover reads in ten seconds with no scribbles.
  if (G.scene === 'battle') {
    drawClearCoverFinish(ctx, G.scene);
    drawCleanScene(ctx, G.scene);
  } else if (G.scene === 'codex') {
    // Eighteen classes in two clean rows of nine; the
    // old sixteen-figure finish stack would scribble
    // over the new catalogue, so it stays off codex.
    drawCodexScaleFinish(ctx, G.scene);
  } else {
  drawBoardWallFinish(ctx, G.scene);
  drawBoardFacetFinish(ctx, G.scene);
  finishFourPercent(ctx, W, H);
  drawChampionFinish(ctx, G.scene);
  drawFinalChaseFinish(ctx, G.scene, W, H);
  drawThroughIceFinish(ctx, G.scene);
  drawLedgerComboFinish(ctx, G.scene);
  drawCrackWebFinish(ctx, G.scene);
  drawCodexScaleFinish(ctx, G.scene);
  drawLedgerLakeFinish(ctx, G.scene);
  drawRoundFaceFinish(ctx, G.scene);
  drawCriticGapFinish(ctx, G.scene);
  drawChaseDepthFinish(ctx, G.scene);
  drawWarmCleanFinish(ctx, G.scene);
  drawQuietPanelFinish(ctx, G.scene);
  drawForecastAirFinish(ctx, G.scene);
  drawGlassStageFinish(ctx, G.scene);
  drawBackdropRichnessFinish(ctx, G.scene);
  drawFrontHullFinish(ctx, G.scene);
  drawLastWordFinish(ctx, G.scene);
  drawBiggerFigureFinish(ctx, G.scene);
  drawCodexAlignFinish(ctx, G.scene);
  drawWarmBoardFinish(ctx, G.scene);
  drawGapCleanFinish(ctx, G.scene);
  drawWarmRimFinish(ctx, G.scene);
  drawClearCoverFinish(ctx, G.scene);
  }
  if (G.paused && G.scene === 'battle') drawPause(ctx);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__thawbound = G;
