import { G, addLog, tileAt } from './game-state-holds-the-whole-lake.js';
import { forecast } from './forecast-the-plan-before-you-commit.js';
import { crackTile, crackBothTiles, addFloater } from './crack-the-ice-and-spread-the-damage.js';
import { checkFall, checkAllFalls } from './units-fall-through-broken-ice.js';
import { explainMiss } from './why-the-shot-missed-explained.js';
import { randInt } from './seeded-random-keeps-battles-fair.js';
import { clamp } from './small-numbers-clamped-and-formatted.js';
import { neighbours } from './isometric-grid-math-for-the-lake.js';
import { tilePassable } from './move-range-across-cracking-ice.js';
import { sfx } from './sound-toggle-and-lake-noises.js';
function pushUnit(unit, awayFrom, toward = false) {
  const options = neighbours(unit.x, unit.y).filter((n) => tilePassable(n.x, n.y, unit));
  if (!options.length) return false;
  options.sort((a, b) => {
    const da = Math.abs(a.x - awayFrom.x) + Math.abs(a.y - awayFrom.y);
    const db = Math.abs(b.x - awayFrom.x) + Math.abs(b.y - awayFrom.y);
    return toward ? da - db : db - da;
  });
  unit.x = options[0].x; unit.y = options[0].y;
  return true;
}
export function resolveAttack(attacker, ability, target) {
  const fc = forecast(attacker, ability, target);
  if (!fc || !fc.inRange) { G.message = 'Out of range — move closer.'; return null; }
  attacker.acted = true;
  G.undo = null; G.confirmEnd = false;
  const roll = randInt(G.rng, 1, 100);
  if (roll > fc.hit && ability.kind !== 'anchor' && ability.kind !== 'refreeze') {
    explainMiss(attacker, ability, target, fc, roll);
    crackTile(attacker.x, attacker.y, Math.round(attacker.weight * 2));
    addLog(`${attacker.short} misses ${target.short}. The ice still cracks.`);
    checkFall(attacker);
    return { hit: false, fc };
  }
  G.lastMiss = null;
  if (fc.combo) { G.stats.combos++; G.stats.score += 40 + fc.combo.bonus * 15; }
  if (ability.kind === 'heal' || ability.kind === 'rescue') {
    const healed = Math.min(target.maxHp - target.hp, -ability.dmg[0]);
    target.hp += healed;
    crackTile(target.x, target.y, ability.ice);
    if (ability.kind === 'rescue') { pushUnit(target, attacker, true); G.stats.saved++; }
    addFloater(target.x, target.y, `+${healed} HP`, '#9be15d');
    sfx.heal();
    addLog(`${attacker.short} ${ability.kind === 'rescue' ? 'rescues' : 'heals'} ${target.short}.`);
    return { hit: true, fc };
  }
  if (ability.kind === 'anchor') {
    attacker.anchored = true;
    crackTile(attacker.x, attacker.y, ability.ice);
    addFloater(attacker.x, attacker.y, 'BRACED · 1 ROUND', '#b8f1ff');
    addLog(`${attacker.short} anchors. Ice holds at ${tileAt(attacker.x, attacker.y).ice}%.`);
    return { hit: true, fc };
  }
  if (ability.kind === 'refreeze') {
    crackTile(target.x, target.y, ability.ice);
    addFloater(target.x, target.y, `ICE ${tileAt(target.x, target.y).ice}%`, '#b8f1ff');
    sfx.heal();
    addLog(`${attacker.short} refreezes the ice under ${target.short}.`);
    return { hit: true, fc };
  }
  if (ability.kind === 'slide') {
    attacker.moved = false;
    attacker.move += 2;
    addFloater(attacker.x, attacker.y, 'SLIDE +2', '#ffe9b8');
    addLog(`${attacker.short} slides, cracking nothing.`);
    return { hit: true, fc };
  }
  const dmg = randInt(G.rng, ability.dmg[0], ability.dmg[1]) + (fc.combo ? fc.combo.bonus : 0);
  target.hp = clamp(target.hp - dmg, 0, target.maxHp);
  crackBothTiles(attacker, target, ability, fc.combo ? fc.combo.bonus : 0);
  if (ability.kind === 'shove') pushUnit(target, attacker, false);
  if (ability.kind === 'lure') pushUnit(target, attacker, true);
  addFloater(target.x, target.y, `-${dmg}`, '#ffd166');
  addLog(`${attacker.short} hits ${target.short} for ${dmg}. Ice ${fc.iceBefore}→${tileAt(target.x, target.y).ice}%.`);
  if (fc.combo) addLog(`COMBO: ${fc.combo.name} → ${fc.combo.effect}.`);
  if (target.hp <= 0 && target.alive) {
    target.alive = false;
    G.stats.score += target.boss ? 500 : 100;
    addLog(`${target.name} is down.`);
  }
  checkAllFalls();
  return { hit: true, fc, dmg };
}
