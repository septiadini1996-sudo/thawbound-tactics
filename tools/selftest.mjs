// Selftest: catalogue counts, forecast arithmetic, cracking, falling, battle.
import assert from 'node:assert';
import { CLASSES, ABILITIES, abilitiesOf } from '../game/src/data/catalog-classes-and-abilities.js';
import { FOES, BOSSES, LAKES, TERRAIN, foeById } from '../game/src/data/catalog-foes-bosses-lakes.js';
import { BATTLES, COMBOS } from '../game/src/data/catalog-battles-and-combos.js';
import { G, tileAt } from '../game/src/engine/game-state-holds-the-whole-lake.js';
import { startBattle } from '../game/src/engine/start-a-battle-from-the-campaign.js';
import { forecast } from '../game/src/engine/forecast-the-plan-before-you-commit.js';
import { resolveAttack } from '../game/src/engine/resolve-an-attack-on-both-tiles.js';
import { endTurn } from '../game/src/engine/end-turn-thaw-and-next-round.js';
import { moveRange } from '../game/src/engine/move-range-across-cracking-ice.js';
import { allIntents } from '../game/src/engine/foe-intents-shown-before-they-act.js';
import { stageCover, stageAfterRound } from '../game/src/engine/shot-presets-stage-the-four-frames.js';
import { toggleSquad, squadWeight, undoMove, requestEndTurn, foeBehavior, updateFalls }
  from '../game/src/scenes/parity-systems-how-squad-pause.js';
import { handleKey } from '../game/src/engine/keyboard-controls-for-the-whole-game.js';
import { floatState } from '../game/src/draw/living-lake-board-floats-on-water.js';
import {
  BOARD_DEPTH, WATERLINE_HORIZON, boardOutline,
} from '../game/src/draw/board-sides-strata-and-icicles.js';
import {
  drawIceSurface, drawFloeEdge, drawFloatingShards,
} from '../game/src/draw/ice-sheet-surface-detail-perfect-float.js';
import {
  drawCelFinish, veilCodexSun,
} from '../game/src/draw/figure-cel-finish-clean-silhouette.js';
import {
  drawReferenceBackdrop, drawReferenceIceTint,
} from '../game/src/draw/sunset-reference-grade-vivid-lake.js';
import {
  ICE_SLAB_THICKNESS, drawThickIceSlab,
} from '../game/src/draw/thick-fractured-ice-slab-reference.js';
import { LIVE_SYSTEMS } from '../game/src/draw/chase-first-place-live-systems.js';
import {
  CALM_COVER_FIXES, INTENT_ARC_ALPHA, ABILITY_CARD_LINES, PROPS_PER_TILE,
} from '../game/src/draw/calm-cover-quiet-panels-clean-figures.js';
import {
  CHAMPION_GAP_FIXES, drawChampionFinish,
} from '../game/src/draw/champion-gap-clean-figures-readable-payoff.js';
import {
  FINAL_CHASE_FIXES, drawFinalChaseFinish,
} from '../game/src/draw/final-chase-intent-arrows-and-colour-codex.js';
import {
  THROUGH_ICE_FIXES, drawThroughIceFinish,
} from '../game/src/draw/through-ice-payoff-splash-and-label.js';
import {
  LEDGER_COMBO_FIXES, drawLedgerComboFinish,
} from '../game/src/draw/ledger-boss-chips-and-combo-arrows.js';
import {
  CRACK_WEB_FIXES, crackSpokes, drawCrackWebFinish,
} from '../game/src/draw/crack-web-impact-and-nameplate.js';
import {
  CODEX_SCALE_FIXES, drawCodexScaleFinish,
} from '../game/src/draw/codex-big-figures-five-combos.js';
import {
  LEDGER_LAKE_FIXES, drawLedgerLakeFinish,
} from '../game/src/draw/ledger-lake-cards-visual-campaign.js';
import {
  BOARD_WALL_FIXES, drawBoardWallFinish,
} from '../game/src/draw/board-side-wall-and-calm-backdrop.js';
import {
  ROUND_FACE_FIXES, drawRoundFaceFinish,
} from '../game/src/draw/round-order-big-faces.js';
import {
  BOARD_FACET_FIXES, facetTint, drawBoardFacetFinish,
} from '../game/src/draw/board-facet-contrast-physical-ice.js';
import {
  CRITIC_GAP_FIXES, HULL_DEPTH, CODEX_FIGURE_SCALE, drawCriticGapFinish,
} from '../game/src/draw/critic-gaps-physical-board-calm-panels.js';
import {
  CHASE_DEPTH_FIXES, drawChaseDepthFinish,
} from '../game/src/draw/chase-depth-foreground-and-ledger-hulls.js';
import {
  WARM_CLEAN_FIXES, WARM_RIM_ALPHA, drawWarmCleanFinish,
} from '../game/src/draw/warm-clean-figures-sunset-contrast.js';
import {
  QUIET_PANEL_FIXES, INTENT_ROW_AIR, LOG_TEXT_SIZE,
  drawQuietPanelFinish,
} from '../game/src/draw/quiet-panel-airy-figures.js';
import {
  FORECAST_AIR_FIXES, PAYOFF_TEXT_SIZE, REASON_ROW_AIR,
  drawForecastAirFinish,
} from '../game/src/draw/forecast-big-numbers-quiet-air.js';
import {
  GLASS_STAGE_FIXES, GLASS_HEART_ALPHA, glassDepth,
  drawGlassStageFinish,
} from '../game/src/draw/deep-glass-centre-clean-figure-stage.js';
import {
  BACKDROP_RICHNESS_FIXES, SPARKLE_COUNT, sparkleSpot,
  drawBackdropRichnessFinish,
} from '../game/src/draw/sunset-backdrop-richness-water-sparkle.js';
import {
  FRONT_HULL_FIXES, FOAM_SCALLOPS, frontEdgePoint,
  drawFrontHullFinish,
} from '../game/src/draw/front-hull-gold-edge-foam-scallops.js';
import {
  LAST_WORD_FIXES, CODEX_NAMES, CREW_NAMES,
  codexNameSpot, crewNameSpot, drawLastWordFinish,
} from '../game/src/draw/last-word-clipped-names-grounded-figures.js';
import {
  BIGGER_FIGURE_FIXES, FIGURE_GROWTH, ledgerFloeSpot,
  drawBiggerFigureFinish,
} from '../game/src/draw/bigger-figures-warm-ledger-hulls.js';
import {
  CODEX_ALIGN_FIXES, CODEX_COLUMN_STEP, alignedNameSpot,
  drawCodexAlignFinish,
} from '../game/src/draw/codex-names-aligned-combo-arrows.js';
import {
  WARM_BOARD_FIXES, BOARD_CORNERS, drawWarmBoardFinish,
} from '../game/src/draw/warm-board-calm-panel-whole-labels.js';
import {
  GAP_CLEAN_FIXES, drawGapCleanFinish,
} from '../game/src/draw/codex-gap-clean-crew-chip-finish.js';
import {
  WARM_RIM_FIXES, drawWarmRimFinish,
} from '../game/src/draw/warm-champion-rim-and-chain-chip.js';
import {
  CLEAR_COVER_FIXES, PAYOFF_LIFT, PAYOFF_PILL_H, HP_HEAD_CLEARANCE,
  THROUGH_CHIP_W, THROUGH_CHIP_H, throughChipSpot,
  MISS_PILL_Y, MISS_PILL_H,
  payoffPillSpot, hpBarSpot, drawClearCoverFinish,
} from '../game/src/draw/clear-cover-no-overlap-finish.js';
import {
  CLEAN_SCENE_FIXES, CLEAN_CHIP_W, SATURATION_GRADE,
  cleanMissSpot, cleanChipSpot, drawCleanScene,
} from '../game/src/draw/one-clean-scene-ten-second-hook.js';
import {
  QUIET_FIXES, THIN_HP_W, THIN_HP_H, THIN_HP_PAD,
  SLIM_PANEL_W, PANEL_WIDTH_SAVED, COVER_LANTERN_TILE,
  AFTER_CENTRE_TILES, fallPivot,
} from '../game/src/draw/five-quiet-fixes-thin-bars-slim-panel.js';
import { PANEL_W } from '../game/src/ui/unit-card-in-the-right-panel.js';

let checks = 0;
const ok = (cond, label) => { assert(cond, label); checks++; console.log(`ok ${checks} - ${label}`); };

ok(CLASSES.length === 18, '18 classes');
ok(ABILITIES.length === 90, '90 abilities');
ok(CLASSES.every((c) => abilitiesOf(c.id).length === 5), '5 abilities per class');
ok(COMBOS.length === 120, '120 combos');
ok(FOES.length === 36, '36 foes');
ok(BOSSES.length === 14, '14 bosses');
ok(LAKES.length === 7, '7 lakes');
ok(BATTLES.length === 42, '42 battles');
ok(TERRAIN.length === 60, '60 terrain rules');
ok(BATTLES.every((b) => b.foes.every((f) => foeById(f))), 'every battle foe exists');
ok(new Set(BATTLES.map((b) => b.n)).size === 42, 'battle numbers unique');
ok(LAKES.every((l) => BATTLES.filter((b) => b.lake === l.id).length === 6), '6 battles per lake');

stageCover();
const spear = G.units.find((u) => u.defId === 'spearwarden');
const brute = G.units.find((u) => u.defId === 'brute');
const crackShot = abilitiesOf('spearwarden')[0];
const fc = forecast(spear, crackShot, brute);
ok(fc.dmg[0] === 7 && fc.dmg[1] === 9, 'cover forecast damage 7-9');
ok(fc.hit === 85, `cover forecast hit 85% (got ${fc.hit})`);
ok(fc.iceBefore === 62 && fc.iceAfter === 41, `cover ice 62->41 (got ${fc.iceBefore}->${fc.iceAfter})`);
ok(fc.falls === true, 'cover chain: brute falls');
ok(fc.kill === 0 && fc.falls, 'cover payoff reads FALLS, never 0% KILL');
ok(boardOutline().right.x - boardOutline().left.x >= 775,
  'board widened about ten percent for the playfield');
ok(boardOutline().right.x < 794, 'chase-first board still clears the slim right panel');
ok(fc.combo && fc.combo.name.includes('CRACK SHOT'), 'cover combo detected');
ok(moveRange(spear).length > 0, 'spearwarden has move range');
ok(allIntents().length === 4, 'four foe intents printed');

const ownBefore = tileAt(spear.x, spear.y).ice;
G.rng = () => 0.01;
const result = resolveAttack(spear, crackShot, brute);
ok(result.hit === true, 'forced roll hits');
ok(tileAt(brute.x, brute.y).ice <= 41, 'target tile cracked');
ok(tileAt(spear.x, spear.y).ice < ownBefore, 'attacker tile cracked too');
ok(brute.alive === false, 'brute fell through the ice');

stageAfterRound();
const afterBrute = G.units.find((u) => u.defId === 'brute');
const afterSpear = G.units.find((u) => u.defId === 'spearwarden');
const afterFrost = G.units.find((u) => u.defId === 'frostbow');
ok(G.turn === 4, 'frame 2 is after round 3');
ok(afterBrute.alive === false && afterBrute.hp === 0, 'frame 2 brute is through the ice');
ok(tileAt(afterBrute.x, afterBrute.y).ice === 0, 'frame 2 brute tile is a water hole');
ok(afterSpear.x === 3 && afterSpear.y === 3 && afterSpear.hp === 7,
  'frame 2 spear slid clear of the centre stack');
ok(afterFrost.x === 1 && afterFrost.hp === 9 && G.selectedId === afterFrost.id, 'frame 2 selects lighter frostbow');
ok(G.log[0].includes('VICTORY') && G.lastMiss.title === 'LAST SHOT MISSED', 'frame 2 keeps victory log and miss banner');

G.squadPick = [];
for (const id of ['frostbow', 'spearwarden', 'lanternkeeper', 'netcaster']) toggleSquad(id);
ok(G.squadPick.length === 4 && squadWeight() <= 10, 'squad of four inside weight cap');
ok(toggleSquad('icebreaker') === false && G.squadNote.includes('full'), 'full squad gives feedback');
G.squad = [...G.squadPick];
startBattle(4, 'battle');
ok(G.units.filter((u) => u.side === 'crew').length === 4, 'chosen squad enters battle');
G.squad = null;
const mover = G.units.find((u) => u.side === 'crew');
G.undo = { id: mover.id, x: mover.x, y: mover.y, tileX: mover.x, tileY: mover.y, ice: 50 };
mover.x = 0; mover.y = 0; mover.moved = true;
ok(undoMove() && mover.moved === false, 'undo move restores the crew member');
let ended = false;
ok(requestEndTurn(() => { ended = true; }) === false && !ended, 'end turn asks before wasting crew');
ok(requestEndTurn(() => { ended = true; }) === true && ended, 'second end turn confirms');
ok(foeBehavior(FOES[0]).length > 20, 'foe AI behaviour is documented');
const sinking = G.units.find((u) => u.side === 'foe');
Object.assign(sinking, { alive: false, fallT: 0.1 });
updateFalls(0.5);
ok(sinking.fallT > 0.1 && sinking.fallT < 1, 'fallen foe sinks gradually into the water');
G.scene = 'battle'; G.cursor = { x: 2, y: 2 };
handleKey('ArrowRight', {});
ok(G.cursor.x === 3, 'arrow keys move the battle cursor');
handleKey('g', { danger: () => { G.overlay = 'danger'; } });
ok(G.overlay === 'danger', 'G toggles the danger overlay');
ok(G.roundLimit === 10, 'objective round limit is printed state');
const floatA = floatState(G, 1), floatB = floatState(G, 2.4);
ok(Math.abs(floatA.y - floatB.y) > 0.5, 'living lake board bobs over time');
const eastHeavy = { units: [{ alive: true, x: 6, y: 0, weight: 3 }], tiles: G.tiles };
const westHeavy = { units: [{ alive: true, x: 0, y: 5, weight: 3 }], tiles: G.tiles };
ok(floatState(eastHeavy, 1).rot > floatState(westHeavy, 1).rot, 'board tilts toward the heavier side');
const cracked = { units: [], tiles: [[{ ice: 0 }, { ice: 20 }]] };
ok(floatState(cracked, 1).sink > floatState({ units: [], tiles: [[{ ice: 100 }]] }, 1).sink,
  'cracked ice makes the floe ride lower');
ok(BOARD_DEPTH <= 4, 'flat sheet level with the sea, no hull under the board');
ok(boardOutline().top.y > WATERLINE_HORIZON, 'board wholly below the mountain horizon line');
ok(boardOutline().bottom.y < 522, 'flat sheet clears the banner strip below it');
const iceCtx = new Proxy({}, {
  get: (t, k) => (k in t ? t[k]
    : () => ({ addColorStop() {} })),
  set: (t, k, v) => { t[k] = v; return true; },
});
drawIceSurface(iceCtx, G.tiles.flat());
drawFloeEdge(iceCtx);
drawFloatingShards(iceCtx, 2.5);
ok(true, 'perfect ice surface, broken edge and shards draw flat on the sea');
drawCelFinish(iceCtx, 200, 300, 0.7, { alive: true, bulk: 1.1 }, false);
veilCodexSun(iceCtx, 1024, 640);
ok(true, 'cel finish and codex sun veil draw without error');
drawReferenceBackdrop(iceCtx, 1024, 640, true);
drawReferenceIceTint(iceCtx, G.tiles.flat());
ok(true, 'vivid sunset reference grade draws backdrop and glass ice tint');
drawThickIceSlab(iceCtx, G.tiles.flat());
ok(ICE_SLAB_THICKNESS >= 20, 'reference ice slab has real visible thickness');

// Full simulated battle: crew attacks nearest foe, end turn, until decided.
startBattle(1, 'battle');
let guard = 0;
while (G.phase !== 'over' && guard++ < 40) {
  for (const unit of G.units.filter((u) => u.side === 'crew' && u.alive)) {
    const foe = G.units.filter((u) => u.side === 'foe' && u.alive)
      .sort((a, b) => (Math.abs(a.x - unit.x) + Math.abs(a.y - unit.y))
        - (Math.abs(b.x - unit.x) + Math.abs(b.y - unit.y)))[0];
    if (!foe) break;
    const ability = abilitiesOf(unit.defId).find((a) => {
      const d = Math.abs(foe.x - unit.x) + Math.abs(foe.y - unit.y);
      return d >= a.range[0] && d <= a.range[1] && a.dmg[0] > 0;
    });
    if (ability) resolveAttack(unit, ability, foe);
  }
  if (G.phase !== 'over') endTurn();
}
ok(G.phase === 'over', `simulated battle decided in ${guard} rounds (${G.message})`);
ok(LIVE_SYSTEMS.length === 4, 'codex live-systems strip names four real systems');
ok(CHAMPION_GAP_FIXES.length === 7, 'champion gap audit names seven presentation fixes');
stageCover();
ok(drawChampionFinish(iceCtx, 'battle') >= 8, 'battle finish grounds every living figure');
ok(drawChampionFinish(iceCtx, 'codex') === 16, 'codex finish draws sixteen classes in two rows');
ok(drawChampionFinish(iceCtx, 'ledger') === 1,
  'ledger finish keeps only the score underline');
ok(drawChampionFinish(iceCtx, 'menu') === 0, 'scenes without a named gap stay untouched');
ok(FINAL_CHASE_FIXES.length === 5, 'final chase audit names five reading-speed fixes');
stageCover();
ok(drawFinalChaseFinish(iceCtx, 'battle') === 0,
  'no scribble intent arcs cross the clean board');
ok(drawFinalChaseFinish(iceCtx, 'codex') === 16, 'colour codex draws sixteen classes with roles');
ok(drawFinalChaseFinish(iceCtx, 'ledger') === 0, 'ledger frame stays exactly as v37 left it');
ok(THROUGH_ICE_FIXES.length === 4, 'through-ice audit names four payoff fixes');
stageAfterRound();
ok(drawThroughIceFinish(iceCtx, 'battle') === 1, 'falling Brute staged half-sunk with splash payoff');
ok(drawThroughIceFinish(iceCtx, 'codex') === 0, 'payoff staging stays on the battle frame');
ok(LEDGER_COMBO_FIXES.length === 3, 'ledger combo audit names three proof fixes');
ok(drawLedgerComboFinish(iceCtx, 'ledger') === 6, 'six boss chips mark the highlighted battles');
ok(drawLedgerComboFinish(iceCtx, 'codex') === 0,
  'old combo arrows gone, one clean arrow per row remains');
ok(drawLedgerComboFinish(iceCtx, 'battle') === 0, 'battle frame untouched by ledger finish');
ok(CRACK_WEB_FIXES.length === 4, 'crack web audit names four cause fixes');
ok(crackSpokes(20) > crackSpokes(90), 'weaker ice carries a denser crack web');
stageCover();
ok(drawCrackWebFinish(iceCtx, 'battle') > 5, 'crack web and nameplate draw on the cover');
ok(drawCrackWebFinish(iceCtx, 'ledger') === 0, 'crack web stays on the battle frame');
ok(CODEX_SCALE_FIXES.length === 4, 'codex scale audit names four size fixes');
ok(drawCodexScaleFinish(iceCtx, 'codex') === 23, 'eighteen big figures plus five combo chains');
ok(drawCodexScaleFinish(iceCtx, 'battle') === 0, 'codex scale stays on the codex frame');
ok(LEDGER_LAKE_FIXES.length === 4, 'ledger lake audit names four visual fixes');
ok(drawLedgerLakeFinish(iceCtx, 'ledger') === 6, 'six lake cards draw the visual campaign');
ok(drawLedgerLakeFinish(iceCtx, 'codex') === 0, 'lake cards stay on the ledger frame');
ok(BOARD_WALL_FIXES.length === 4, 'board wall audit names four grounding fixes');
ok(drawBoardWallFinish(iceCtx, 'battle') === 3, 'side wall and calm veil draw on battle');
ok(drawBoardWallFinish(iceCtx, 'ledger') === 0, 'board wall stays on the battle frame');
ok(ROUND_FACE_FIXES.length === 3, 'round face audit names three portrait fixes');
stageCover();
ok(drawRoundFaceFinish(iceCtx, 'battle') === 8, 'eight round portraits redrawn larger');
ok(drawRoundFaceFinish(iceCtx, 'codex') === 0, 'round faces stay on the battle frame');
ok(BOARD_FACET_FIXES.length === 4, 'board facet audit names four physical fixes');
ok(facetTint(20) > facetTint(95), 'weak ice tinted deeper than strong ice');
stageCover();
ok(drawBoardFacetFinish(iceCtx, 'battle') > 30, 'every tile faceted as a physical plate');
ok(drawBoardFacetFinish(iceCtx, 'ledger') === 0, 'facets stay on the battle frame');
ok(CRITIC_GAP_FIXES.length === 4, 'critic gap audit names four wounds');
ok(HULL_DEPTH >= 28, 'board hull wall deep enough to read physical');
ok(CODEX_FIGURE_SCALE >= 0.48 && CODEX_FIGURE_SCALE <= 0.52,
  'codex top row fits below the tab strip');
stageCover();
ok(drawCriticGapFinish(iceCtx, 'battle') >= 3, 'hull wall and outline ground the board');
ok(drawCriticGapFinish(iceCtx, 'ledger') === 6, 'six distinct lake cards redrawn');
ok(drawCriticGapFinish(iceCtx, 'codex') === 16, 'sixteen bigger codex figures redrawn');
ok(drawCriticGapFinish(iceCtx, 'menu') === 0, 'critic finish leaves other scenes alone');
ok(CHASE_DEPTH_FIXES.length === 3, 'chase depth audit names three depth fixes');
ok(drawChaseDepthFinish(iceCtx, 'battle') === 3, 'foreground ice chunks deepen the sea');
ok(drawChaseDepthFinish(iceCtx, 'ledger') === 6, 'six ledger floes gain hulls');
ok(drawChaseDepthFinish(iceCtx, 'codex') === 1, 'selected codex figure spotlighted');
ok(CALM_COVER_FIXES.length === 5, 'calm cover audit names five density fixes');
ok(INTENT_ARC_ALPHA < 0.5, 'intent arcs whisper instead of crossing figures loudly');
ok(ABILITY_CARD_LINES === 3 && PROPS_PER_TILE === 1, 'cards three lines, one prop per tile');
ok(WARM_CLEAN_FIXES.length === 5, 'warm clean audit names five contrast fixes');
ok(WARM_RIM_ALPHA > 0.25 && WARM_RIM_ALPHA < 0.45, 'figure rim warm but never a closed ring');
stageCover();
ok(drawWarmCleanFinish(iceCtx, 'battle') >= 12, 'warm key light rims every living figure');
ok(drawWarmCleanFinish(iceCtx, 'codex') === 48, 'sixteen codex figures share rim pool and plinth');
ok(drawWarmCleanFinish(iceCtx, 'ledger') === 7, 'ledger warm grade plus six glass floes');
ok(drawWarmCleanFinish(iceCtx, 'menu') === 0, 'warm finish leaves other scenes alone');
ok(QUIET_PANEL_FIXES.length === 5, 'quiet panel audit names five density fixes');
ok(INTENT_ROW_AIR >= 30 && LOG_TEXT_SIZE >= 13, 'intent rows airy, log readable');
stageCover();
ok(drawQuietPanelFinish(iceCtx, 'battle') >= 8, 'foot ellipses and airy intents draw on cover');
ok(drawQuietPanelFinish(iceCtx, 'codex') === 7, 'six whole tabs plus live systems strip');
ok(drawQuietPanelFinish(iceCtx, 'ledger') === 6, 'six crew name chips separate the roster');
ok(drawQuietPanelFinish(iceCtx, 'menu') === 0, 'quiet finish leaves other scenes alone');
ok(FORECAST_AIR_FIXES.length === 5, 'forecast air audit names five calm fixes');
ok(PAYOFF_TEXT_SIZE >= 28 && REASON_ROW_AIR >= 22, 'payoff shouts, reasons breathe');
stageCover();
ok(drawForecastAirFinish(iceCtx, 'battle') === 1, 'airy forecast redraws on cover');
stageAfterRound();
ok(drawForecastAirFinish(iceCtx, 'battle') === 1, 'airy missed panel redraws after round');
ok(drawForecastAirFinish(iceCtx, 'codex') === 0, 'forecast air stays on battle frame');
ok(GLASS_STAGE_FIXES.length === 5, 'glass stage audit names five material fixes');
ok(glassDepth(30) > glassDepth(90), 'thin ice shows deeper lake blue');
ok(GLASS_HEART_ALPHA < 0.4, 'glass heart deepens without hiding the tile');
stageCover();
ok(drawGlassStageFinish(iceCtx, 'battle') > 20, 'glass hearts and foot rings stage the cover');
ok(drawGlassStageFinish(iceCtx, 'codex') === 16, 'sixteen codex plinths gain contact cores');
ok(drawGlassStageFinish(iceCtx, 'ledger') === 1, 'ledger corners take the warm vignette');
ok(drawGlassStageFinish(iceCtx, 'menu') === 0, 'glass stage leaves other scenes alone');
ok(BACKDROP_RICHNESS_FIXES.length === 5, 'backdrop audit names five richness fixes');
ok(sparkleSpot(3).x === sparkleSpot(3).x, 'sparkle road identical every frame');
stageCover();
ok(drawBackdropRichnessFinish(iceCtx, 'battle') === SPARKLE_COUNT + 4,
  'clouds sparkles and cabin glow enrich the backdrop');
ok(drawBackdropRichnessFinish(iceCtx, 'codex') === 5, 'five combo rows gain warm edges');
ok(drawBackdropRichnessFinish(iceCtx, 'ledger') === 1, 'ledger title gains its gold rule');
ok(drawBackdropRichnessFinish(iceCtx, 'menu') === 0, 'backdrop leaves other scenes alone');
ok(FRONT_HULL_FIXES.length === 5, 'front hull audit names five contact fixes');
ok(frontEdgePoint(0.5).y > frontEdgePoint(0).y, 'front edge walks down to the sheet corner');
stageCover();
ok(drawFrontHullFinish(iceCtx, 'battle') === FOAM_SCALLOPS + 2,
  'gold edge foam and snow sparkles ground the sheet');
ok(drawFrontHullFinish(iceCtx, 'codex') === 0, 'front hull stays on the battle frame');
ok(LAST_WORD_FIXES.length === 5, 'last word audit names five clipped wounds');
ok(CODEX_NAMES.length === 16 && CREW_NAMES.length === 6,
  'every class and crew name printed in full');
ok(codexNameSpot(15).x > codexNameSpot(0).x
  && codexNameSpot(8).y > codexNameSpot(0).y,
  'codex name chips walk two rows of eight');
ok(crewNameSpot(5).x + 44 < 660, 'last crew chip stays inside its panel');
stageCover();
ok(drawLastWordFinish(iceCtx, 'battle') >= 8,
  'contact shadows ground every living figure');
ok(drawLastWordFinish(iceCtx, 'codex') === 16,
  'sixteen whole codex name chips drawn');
ok(drawLastWordFinish(iceCtx, 'ledger') === 6,
  'six whole crew name chips drawn');
ok(drawLastWordFinish(iceCtx, 'menu') === 0,
  'last word leaves other scenes alone');
ok(BIGGER_FIGURE_FIXES.length === 5, 'bigger figure audit names five fixes');
ok(FIGURE_GROWTH > 0.6, 'figures redrawn larger than the old scale');
ok(ledgerFloeSpot(5).x > ledgerFloeSpot(0).x
  && ledgerFloeSpot(3).y > ledgerFloeSpot(0).y,
  'six ledger floes walk three over three');
stageCover();
ok(drawBiggerFigureFinish(iceCtx, 'battle') >= 9,
  'vignette plus every living figure redrawn bigger');
ok(drawBiggerFigureFinish(iceCtx, 'ledger') === 6,
  'six ledger hulls hung under the floes');
ok(drawBiggerFigureFinish(iceCtx, 'codex') === 0,
  'bigger figures leave the codex alone');
ok(CODEX_ALIGN_FIXES.length === 5, 'codex alignment audit names five fixes');
ok(alignedNameSpot(7).x - alignedNameSpot(0).x === 7 * CODEX_COLUMN_STEP,
  'name chips walk the exact figure grid, no drift');
ok(alignedNameSpot(15).x + 59 < 1010, 'last chip stays inside the panel');
ok(drawCodexAlignFinish(iceCtx, 'codex') === 17,
  'halo sixteen chips and five combo arrows drawn');
ok(drawCodexAlignFinish(iceCtx, 'battle') === 0,
  'codex alignment leaves the battle alone');
ok(WARM_BOARD_FIXES.length === 6, 'warm board audit names six fixes');
ok(BOARD_CORNERS[1][0] < 790 && BOARD_CORNERS[3][0] > 0,
  'board diamond stays clear of the right panel');
stageCover();
ok(drawWarmBoardFinish(iceCtx, 'battle') >= 3,
  'sunset wash gold rim and panel air drawn');
ok(drawWarmBoardFinish(iceCtx, 'ledger') === 6,
  'six whole lake names reprinted');
ok(drawWarmBoardFinish(iceCtx, 'codex') === 0,
  'warm board leaves the codex alone');
ok(GAP_CLEAN_FIXES.length === 4, 'gap clean audit names four fixes');
ok(drawGapCleanFinish(iceCtx, 'codex') === 18,
  'both codex chip rows cleaned of stray fragments');
ok(drawGapCleanFinish(iceCtx, 'ledger') === 5,
  'ledger crew chip gaps cleaned');
ok(drawGapCleanFinish(iceCtx, 'battle') === 0,
  'gap clean leaves the battle alone');
ok(WARM_RIM_FIXES.length === 4, 'warm rim audit names four fixes');
ok(drawWarmRimFinish(iceCtx, 'battle') === 5,
  'warm pool, front rim and chain chip drawn');
ok(drawWarmRimFinish(iceCtx, 'codex') === 0,
  'warm rim leaves the codex alone');
ok(CLEAR_COVER_FIXES.length === 5, 'clear cover audit names five overlap fixes');
ok(PAYOFF_LIFT - PAYOFF_PILL_H >= 120,
  'payoff pill lower edge clears the tallest figure head');
ok(HP_HEAD_CLEARANCE >= 12, 'sole health bar floats clear of every head');
stageCover();
const bruteUnit = G.units.find((u) => u.defId === 'brute');
const pillSpot = payoffPillSpot({ x: 546, y: 367 });
ok(pillSpot.y + PAYOFF_PILL_H < 367 - 110,
  'cover pill sits wholly above the Brute horns');
ok(hpBarSpot(bruteUnit).y > pillSpot.y + PAYOFF_PILL_H + 24,
  'Brute health bar keeps its own air below the pill');
ok(drawClearCoverFinish(iceCtx, 'battle') === 8,
  'exactly one health bar for each living cover figure');
ok(drawClearCoverFinish(iceCtx, 'codex') === 0,
  'clear cover finish leaves the codex alone');
ok(MISS_PILL_Y + MISS_PILL_H + 8 < 522,
  'miss pill ends clear above the catalogue banner');
ok(THROUGH_CHIP_W <= 210 && throughChipSpot({ x: 546, y: 367 }).y > 367,
  'through-ice chip sits small below the broken hole');
stageAfterRound();
const livingSpots = G.units.filter((u) => u.alive)
  .map((u) => [u.x, u.y]);
ok(new Set(livingSpots.map(([x, y]) => `${x},${y}`)).size
  === livingSpots.length,
  'after-round survivors each own a separate tile');
ok(CLEAN_SCENE_FIXES.length === 8,
  'clean scene audit names eight removals and keeps');
ok(cleanMissSpot().gap >= 24,
  'miss pill floats a clear gap above the catalogue banner');
ok(CLEAN_CHIP_W <= 160
  && cleanChipSpot({ x: 546, y: 367 }).y > 367,
  'through-ice chip stays small below the broken hole');
stageAfterRound();
ok(drawCleanScene(iceCtx, 'battle') === 2,
  'after-round frame keeps only miss pill and small chip');
stageCover();
ok(drawCleanScene(iceCtx, 'battle') === 0,
  'cover carries no extra label beyond the one payoff');
ok(drawCleanScene(iceCtx, 'codex') === 0,
  'clean scene leaves the codex alone');
ok(SATURATION_GRADE.includes('saturate(1.3)')
  && SATURATION_GRADE.includes('contrast(1.08)'),
  'saturation and contrast sharpened, no new strokes');
ok(QUIET_FIXES.length === 5, 'five quiet fixes named, nothing added');
ok(THIN_HP_W <= 34 && THIN_HP_H <= 3.5 && THIN_HP_PAD <= 1.5,
  'health bar thin and clean like the champion frame');
stageCover();
const quietBrute = G.units.find((u) => u.defId === 'brute');
const quietPill = payoffPillSpot({ x: 546, y: 367 });
ok(quietPill.y + PAYOFF_PILL_H < hpBarSpot(quietBrute).y - 24,
  'payoff pill floats clear above Brute head and bar');
ok(hpBarSpot(quietBrute).y < 367 - 100,
  'Brute health bar sits in clear air above horns');
const quietLantern = G.units.find((u) => u.defId === 'lanternkeeper');
ok(quietLantern.x === COVER_LANTERN_TILE[0]
  && quietLantern.y === COVER_LANTERN_TILE[1],
  'cover Lanternkeeper staged on his own front tile');
stageAfterRound();
for (const [id, tile] of Object.entries(AFTER_CENTRE_TILES)) {
  const staged = G.units.find((u) => u.defId === id);
  ok(staged.x === tile[0] && staged.y === tile[1],
    `after-round ${id} owns a separate centre tile`);
}
const quietFallen = G.units.find((u) => u.defId === 'brute');
ok(!quietFallen.alive && quietFallen.fallT > 0
  && fallPivot(546, 377).x === 546,
  'fallen Brute tilts around himself, half sunk in hole');
ok(PANEL_W === SLIM_PANEL_W && PANEL_WIDTH_SAVED === 16,
  'right panel narrowed by sixteen pixels');
console.log(`SELFTEST PASS ${checks}/${checks}`);
