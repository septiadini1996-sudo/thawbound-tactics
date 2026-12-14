import { tileAt } from './game-state-holds-the-whole-lake.js';
import { clamp, dist, fallThreshold } from './small-numbers-clamped-and-formatted.js';
import { findCombo } from './combo-detection-from-ability-and-ice.js';
export function forecast(attacker, ability, target) {
  if (!attacker || !ability || !target) return null;
  const d = dist(attacker, target);
  const targetTile = tileAt(target.x, target.y);
  const ownTile = tileAt(attacker.x, attacker.y);
  const reasons = [];
  let hit = ability.hit;
  if (targetTile && targetTile.ice < 72 && ability.kind !== 'heal') { hit += 10; reasons.push(['Thin ice', '+10%']); }
  if (target.weight >= 4 && ability.kind !== 'heal') { hit -= 5; reasons.push(['Heavy foe, far', '-5%']); }
  if (d > 3) { hit -= (d - 3) * 4; reasons.push([`Long shot (${d} tiles)`, `-${(d - 3) * 4}%`]); }
  if (ownTile && ownTile.ice < 40) { hit -= 8; reasons.push(['Your ice is breaking', '-8%']); }
  hit = clamp(hit, 5, 100);
  const combo = findCombo(ability, attacker, target);
  const bonus = combo ? combo.bonus : 0;
  const iceHit = ability.ice + bonus * 2;
  const iceBefore = targetTile ? targetTile.ice : 0;
  const iceAfter = clamp(iceBefore - iceHit, 0, 100);
  const ownBefore = ownTile ? ownTile.ice : 0;
  const ownCrack = ability.kind === 'anchor' || ability.kind === 'refreeze'
    ? 0 : Math.round(attacker.weight * 3 + Math.max(0, ability.ice) / 3);
  const ownAfter = clamp(ownBefore - ownCrack, 0, 100);
  const falls = iceAfter <= fallThreshold(target.weight) && ability.ice > 0;
  const ownFalls = ownAfter <= fallThreshold(attacker.weight) && ownCrack > 0;
  const kill = ability.dmg[0] >= target.hp ? 100 : ability.dmg[1] >= target.hp ? 45 : 0;
  const inRange = d >= ability.range[0] && d <= ability.range[1] || ability.range[1] === 0;
  const chain = falls
    ? `HIT → ICE ${iceBefore}→${iceAfter}% → ${target.short} FALLS → OBJECTIVE DONE`
    : `HIT → ICE ${iceBefore}→${iceAfter}% → ${target.short} HOLDS → ICE ${ownBefore}→${ownAfter}% UNDER YOU`;
  return {
    dmg: ability.dmg, hit, kill, reasons, combo, iceBefore, iceAfter,
    ownBefore, ownAfter, falls, ownFalls, inRange, distance: d, chain,
  };
}
