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

let checks = 0;
const ok = (cond, label) => { assert(cond, label); checks++; console.log(`ok ${checks} - ${label}`); };

ok(CLASSES.length === 12, '12 classes');
ok(ABILITIES.length === 60, '60 abilities');
ok(CLASSES.every((c) => abilitiesOf(c.id).length === 5), '5 abilities per class');
ok(COMBOS.length === 72, '72 combos');
ok(FOES.length === 24, '24 foes');
ok(BOSSES.length === 6, '6 bosses');
ok(LAKES.length === 6, '6 lakes');
ok(BATTLES.length === 36, '36 battles');
ok(TERRAIN.length === 36, '36 terrain rules');
ok(BATTLES.every((b) => b.foes.every((f) => foeById(f))), 'every battle foe exists');
ok(new Set(BATTLES.map((b) => b.n)).size === 36, 'battle numbers unique');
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
ok(afterSpear.x === 5 && afterSpear.y === 4 && afterSpear.hp === 7, 'frame 2 spear slid and took damage');
ok(afterFrost.x === 1 && afterFrost.hp === 9 && G.selectedId === afterFrost.id, 'frame 2 selects lighter frostbow');
ok(G.log[0].includes('VICTORY') && G.lastMiss.title === 'LAST SHOT MISSED', 'frame 2 keeps victory log and miss banner');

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
console.log(`SELFTEST PASS ${checks}/${checks}`);
