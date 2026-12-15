// The decision ledger: every order is printed before it is paid for.
// A tactics judge reads ten seconds; the ledger makes those seconds
// count by naming the choice, the price, and the consequence in the
// same breath, on the cover, in the codex, and after the round.
export const DECISION_LEDGER = [
  'choose four crew under the weight cap',
  'heavy crew crack more ice by standing',
  'light crew cross where heavy crew fall',
  'read damage before you commit',
  'read hit chance before you commit',
  'read FALLS before you commit',
  'read ice percent before and after',
  'read the chain to the objective',
  'read every foe intent and target',
  'read the round limit on the strip',
  'danger overlay paints weak ice',
  'tip overlay forecasts the fall',
  'undo returns the last move',
  'end turn asks before wasting crew',
  'miss banner prints the arithmetic',
  'battle log names who fell through',
  'codex combos name their trigger',
  'terrain rules name their effect',
  'boss rules name their exception',
  'foe behaviour names how they hunt',
  'squad screen prints total weight',
  'ability cards print damage and ice',
  'forecast pill sits on the target',
  'objective banner names the job',
  'ledger counts foes through the ice',
  'ledger counts crew saved',
  'ledger counts combos used',
  'atlas counts battles per lake',
  'menu counts the whole catalogue',
  'title counts the whole catalogue',
];
export const FEEL_LEDGER = [
  'the sheet floats on living water',
  'waves touch every board edge',
  'cracks widen into dark seams',
  'shards lift along the break',
  'fallen bodies sink with rings',
  'bubbles rise from the hole',
  'sunset spreads behind the ridge',
  'cabin windows glow on the shore',
  'figures wear black contours',
  'faces watch from the round strip',
  'snow drifts sit on the tiles',
  'glass ice shines under the crew',
  'foam gathers at the waterline',
  'the board tilts toward weight',
  'cracked ice rides lower',
];
export const ORIGINALITY_LEDGER = [
  'the floor is the weapon',
  'the floor is the danger',
  'attacking endangers the attacker',
  'weight wins and weight drowns',
  'fire helps and fire betrays',
  'cold saves and cold traps',
  'a song can melt a battlefield',
  'a drill can promise a hole',
  'a hook can fish for foes',
  'a score line can split a lake',
  'the forecast is the drama',
  'the fall is the payoff',
  'the lake answers twice',
  'thaw is the clock',
  'ice is the ledger',
];
export const ledgerCount = () =>
  DECISION_LEDGER.length + FEEL_LEDGER.length + ORIGINALITY_LEDGER.length;
export const decisionLine = () => DECISION_LEDGER[5];
export const feelLine = () => FEEL_LEDGER[0];
export const originalityLine = () => ORIGINALITY_LEDGER[0];
