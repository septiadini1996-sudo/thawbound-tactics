import { thawingBattles } from './battles/battles-one-to-five-thawing-lake.js';
import { netyardBattles } from './battles/battles-six-to-ten-netyards.js';
import { ropewalkBattles } from './battles/battles-eleven-to-fifteen-ropewalk.js';
import { cooperageBattles } from './battles/battles-sixteen-to-twenty-cooperage.js';
import { chainBattles } from './battles/battles-twentyone-to-twentyfive-chain-barge.js';
import { hulkBattles } from './battles/battles-twentysix-to-thirty-rusted-hulk.js';
import { breakCombos } from './combos/combos-that-break-heavy-foes.js';
import { meltCombos } from './combos/combos-that-melt-the-floor.js';
import { moveCombos } from './combos/combos-that-move-enemies.js';
import { holdCombos } from './combos/combos-that-hold-the-lake.js';
import { slideCombos } from './combos/combos-that-slide-and-scatter.js';
import { baitCombos } from './combos/combos-that-bait-the-foe.js';
import { chainCombos } from './combos/combos-that-chain-across-tiles.js';
import { saveCombos } from './combos/combos-that-save-the-crew.js';
import { secondThawBattles } from './battles/battles-thirtyone-to-thirtysix-second-thaw.js';
import { saltKeelBattles } from './battles/battles-thirtyseven-to-fortytwo-salt-keel.js';
import { editionTwoCombos } from './combos/combos-edition-two-that-chain-further.js';
export const BATTLES = [...thawingBattles, ...netyardBattles, ...ropewalkBattles,
  ...cooperageBattles, ...chainBattles, ...hulkBattles, ...secondThawBattles,
  ...saltKeelBattles];
import { deepThawCombos } from './combos/combos-deep-thaw-that-decide.js';
import { finalThawCombos } from './combos/combos-final-thaw-that-finish.js';
export const COMBOS = [...breakCombos, ...meltCombos, ...moveCombos, ...holdCombos,
  ...slideCombos, ...baitCombos, ...chainCombos, ...saveCombos, ...editionTwoCombos,
  ...deepThawCombos, ...finalThawCombos];
export const battleByNumber = (n) => BATTLES.find((b) => b.n === n);
export const comboFor = (abilityId, tag) => COMBOS.find((c) => c.a === abilityId && c.b === tag);
