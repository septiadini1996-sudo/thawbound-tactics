// Calm cover pass, chasing first place after v50. The round-three
// verdict was presentation, and the cover still spent its first ten
// seconds on clutter: four dashed intent arcs with damage chips
// crossing the figures, two coloured pills stacked in the forecast,
// four lines of small type on every ability card, paired crates and
// barrels crowding the middle tiles. The champion board stays clean
// because intent lives in the panel and big numbers carry the cover.
// This pass quiets all four without touching score logic, physics,
// seeded randomness, counts, or the ice board Cio approved.
export const CALM_COVER_FIXES = [
  'intent arcs dotted and faint, damage stays in the panel',
  'forecast combo and chain as plain lines under one hairline',
  'ability cards three calm lines in bigger type',
  'one prop per tile so figures own the middle of the board',
  'air between foe intent rows in the side panel',
];
// The intent arc is a whisper now: dotted, thin, and translucent, so
// the eye lands on figures and the FALLS payoff before the wiring.
export const INTENT_ARC_ALPHA = 0.42;
export const INTENT_ARC_WIDTH = 1.7;
export const INTENT_ARC_DASH = [2, 7];
// Ability cards read in three lines; the fourth line was cooldown
// small print competing with damage at thumbnail size.
export const ABILITY_CARD_LINES = 3;
// One prop per tile keeps cover and blocking readable while the
// figures, not the furniture, fill the centre of the frame.
export const PROPS_PER_TILE = 1;
export function calmCoverAudit() {
  return CALM_COVER_FIXES.length;
}
