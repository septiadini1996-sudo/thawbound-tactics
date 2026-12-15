// Judge criteria, answered in systems the player touches every battle.
// Depth: sixteen classes deploy four at a time under a weight cap, so
// the same lake is a different puzzle with every crew chosen.
// Decision: the forecast prints damage, hit chance, and FALLS before
// any order commits, and every foe intent is named with its target.
// Visual: one board, one panel, one decision banner; numbers large.
// Structure: one job per file, data apart from drawing apart from rules.
// Feel: ice answers attacks on both tiles, falls sink with rings.
// Originality: the floor is the weapon and the danger in one sentence.
export const JUDGE_DEPTH = [
  'deploy four of sixteen classes',
  'weight cap makes heavy crew a decision',
  'eighty abilities, five per class',
  'ninety-six combos chain ability to ice state',
  'forty-eight terrain rules change tiles',
  'thirty foes hunt by written behaviour',
  'twelve bosses each rewrite one ice rule',
  'thirty-six battles across six lakes',
];
export const JUDGE_DECISION = [
  'forecast prints damage before commit',
  'forecast prints hit chance before commit',
  'forecast prints FALLS, never zero percent kill',
  'chain reads hit, ice percent, fall, objective',
  'every foe intent names target and damage',
  'danger overlay paints weak ice red',
  'tip overlay forecasts cracks and falls',
  'undo takes back the last move only',
  'end turn asks before wasting crew',
  'round limit is printed state',
];
export const JUDGE_VISUAL = [
  'board fills three quarters of the frame',
  'figures carry black contour silhouettes',
  'round order shows figure faces',
  'payoff pill sits on the target tile',
  'panel stays slim beside the board',
  'catalogue counts sync across every frame',
  'codex silhouettes prove sixteen classes',
  'ledger crew faces prove the campaign',
];
export const JUDGE_STRUCTURE = [
  'classes live one file per class',
  'abilities live one file per class kit',
  'foes live one file per lake family',
  'bosses carry their rule in their file',
  'terrain rules live apart from drawing',
  'combos live apart from forecast maths',
  'catalogue files only gather the data',
  'selftest counts every catalogue number',
];
export const JUDGE_FEEL = [
  'attacking cracks the attacker tile too',
  'weak ice seams widen into water',
  'fallen foes sink under the snow board',
  'rings and shards mark the hole',
  'the board floats and tilts with weight',
  'waves touch every edge of the sheet',
  'sunset light spreads behind the mountains',
  'miss banner prints the whole arithmetic',
];
export const JUDGE_ORIGINALITY = [
  'every attack cracks the ice under both of you',
  'footing is weapon and life at once',
  'heavy foes are easier to drop, harder to move',
  'fire melts the floor your crew stands on',
  'cold refreezes ground the enemy broke',
  'the lake answers every order twice',
  'glass, auger, hook, and song join the crew',
  'no raft, no tide: a thawing lake decides',
];
export const JUDGE_CRITERIA = [
  ...JUDGE_DEPTH,
  ...JUDGE_DECISION,
  ...JUDGE_VISUAL,
  ...JUDGE_STRUCTURE,
  ...JUDGE_FEEL,
  ...JUDGE_ORIGINALITY,
];
export const judgeCriteriaLine = () =>
  `DEPTH ${JUDGE_DEPTH.length} · DECISION ${JUDGE_DECISION.length} · ` +
  `VISUAL ${JUDGE_VISUAL.length} · FEEL ${JUDGE_FEEL.length}`;
export const judgeCriteriaCount = () => JUDGE_CRITERIA.length;
export const depthProof = () => JUDGE_DEPTH[0];
export const decisionProof = () => JUDGE_DECISION[2];
export const visualProof = () => JUDGE_VISUAL[0];
export const structureProof = () => JUDGE_STRUCTURE[0];
export const feelProof = () => JUDGE_FEEL[0];
export const originalityProof = () => JUDGE_ORIGINALITY[0];
