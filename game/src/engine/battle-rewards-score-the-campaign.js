export function battleReward(crewStanding, turns) {
  return 300 + crewStanding * 80 + Math.max(0, 12 - turns) * 25;
}
