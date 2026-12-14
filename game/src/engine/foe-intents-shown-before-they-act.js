import { crewAlive, foesAlive } from './game-state-holds-the-whole-lake.js';
import { dist } from './small-numbers-clamped-and-formatted.js';
export function nearestCrew(foe) {
  return crewAlive().sort((a, b) => dist(foe, a) - dist(foe, b))[0] || null;
}
export function foeIntent(foe) {
  const target = nearestCrew(foe);
  if (!target) return { foe, text: 'Waits', dmg: 0, target: null };
  const d = dist(foe, target);
  const reachable = d <= foe.move + foe.range[1];
  const avg = Math.round((foe.dmg[0] + foe.dmg[1]) / 2);
  return {
    foe, target, dmg: reachable ? avg : 0,
    text: reachable ? `${foe.verb} → ${target.short}` : `Advance → ${target.short}`,
  };
}
export const allIntents = () => foesAlive().map(foeIntent);
export function turnOrder() {
  return [...crewAlive(), ...foesAlive()]
    .sort((a, b) => (b.move - b.weight) - (a.move - a.weight));
}
