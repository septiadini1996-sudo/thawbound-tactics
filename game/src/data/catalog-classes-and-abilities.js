import { spearwarden } from './classes/spearwarden-holds-the-front-line.js';
import { frostbow } from './classes/frostbow-shoots-from-thin-ice.js';
import { lanternkeeper } from './classes/lanternkeeper-melts-and-mends-ice.js';
import { icebreaker } from './classes/icebreaker-swings-the-big-hammer.js';
import { netcaster } from './classes/netcaster-drags-foes-onto-cracks.js';
import { mender } from './classes/mender-refreezes-the-battlefield.js';
import { scout } from './classes/scout-slides-across-the-lake.js';
import { sledrunner } from './classes/sledrunner-hauls-the-rescue-sled.js';
import { bellringer } from './classes/bellringer-rings-cracks-open.js';
import { stonehaul } from './classes/stonehaul-carries-the-anchor-stone.js';
import { hookhand } from './classes/hookhand-swaps-places-with-danger.js';
import { coalcook } from './classes/coalcook-feeds-and-burns.js';
import { spearwardenAbilities } from './abilities/spearwarden-abilities-hold-and-shove.js';
import { frostbowAbilities } from './abilities/frostbow-abilities-shoot-the-floor.js';
import { lanternkeeperAbilities } from './abilities/lanternkeeper-abilities-burn-and-guide.js';
import { icebreakerAbilities } from './abilities/icebreaker-abilities-break-the-lake.js';
import { netcasterAbilities } from './abilities/netcaster-abilities-drag-and-tangle.js';
import { menderAbilities } from './abilities/mender-abilities-refreeze-and-restore.js';
import { scoutAbilities } from './abilities/scout-abilities-slide-and-lure.js';
import { sledrunnerAbilities } from './abilities/sledrunner-abilities-rescue-and-ram.js';
import { bellringerAbilities } from './abilities/bellringer-abilities-ring-the-cracks.js';
import { stonehaulAbilities } from './abilities/stonehaul-abilities-drop-the-weight.js';
import { hookhandAbilities } from './abilities/hookhand-abilities-swap-the-danger.js';
import { coalcookAbilities } from './abilities/coalcook-abilities-feed-and-burn.js';
export const CLASSES = [spearwarden, frostbow, lanternkeeper, icebreaker, netcaster, mender,
  scout, sledrunner, bellringer, stonehaul, hookhand, coalcook];
export const ABILITIES = [...spearwardenAbilities, ...frostbowAbilities, ...lanternkeeperAbilities,
  ...icebreakerAbilities, ...netcasterAbilities, ...menderAbilities, ...scoutAbilities,
  ...sledrunnerAbilities, ...bellringerAbilities, ...stonehaulAbilities, ...hookhandAbilities,
  ...coalcookAbilities];
export const classById = (id) => CLASSES.find((c) => c.id === id);
export const abilitiesOf = (clsId) => ABILITIES.filter((a) => a.cls === clsId);
export const abilityById = (id) => ABILITIES.find((a) => a.id === id);
