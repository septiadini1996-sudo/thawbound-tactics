import { thawingFoes } from './foes/foes-of-the-thawing-lake.js';
import { netyardFoes } from './foes/foes-of-the-netyards.js';
import { ropewalkFoes } from './foes/foes-of-the-ropewalk.js';
import { cooperageFoes } from './foes/foes-of-the-cooperage.js';
import { deepFoes } from './foes/foes-of-the-chain-barge-and-hulk.js';
import { emberBrute } from './bosses/boss-ember-brute-rules-the-thaw.js';
import { netMother } from './bosses/boss-net-mother-rules-the-netyards.js';
import { ropeKing } from './bosses/boss-rope-king-rules-the-ropewalk.js';
import { cooperKing } from './bosses/boss-cooper-king-rules-the-cooperage.js';
import { keelbreaker } from './bosses/boss-keelbreaker-rules-the-chain-barge.js';
import { rustedAdmiral } from './bosses/boss-rusted-admiral-rules-the-hulk.js';
import { thawingLake } from './lakes/lake-one-the-thawing-lake.js';
import { netyards } from './lakes/lake-two-the-netyards.js';
import { ropewalk } from './lakes/lake-three-the-ropewalk.js';
import { cooperage } from './lakes/lake-four-the-cooperage.js';
import { chainBarge } from './lakes/lake-five-the-chain-barge.js';
import { rustedHulk } from './lakes/lake-six-the-rusted-hulk.js';
import { iceTerrain } from './terrain/terrain-ice-that-holds-or-fails.js';
import { waterTerrain } from './terrain/terrain-water-and-melt.js';
import { propTerrain } from './terrain/terrain-props-that-change-plans.js';
import { pathTerrain } from './terrain/terrain-paths-and-crossings.js';
import { secondThawFoes } from './foes/foes-of-the-second-thaw.js';
import { secondThawTerrain } from './terrain/terrain-second-thaw-rules.js';
import { deepThawFoes } from './foes/foes-of-the-deep-thaw.js';
import { deepThawBosses } from './bosses/bosses-of-the-deep-thaw.js';
import { deepThawTerrain } from './terrain/terrain-deep-thaw-rules.js';
import { finalThawTerrain } from './terrain/terrain-final-thaw-rules.js';
import { finalThawFoes, finalThawBosses } from './foes/final-thaw-foes-and-bosses.js';
import { saltKeel } from './lakes/lake-seven-the-salt-keel.js';
export const FOES = [...thawingFoes, ...netyardFoes, ...ropewalkFoes, ...cooperageFoes,
  ...deepFoes, ...secondThawFoes, ...deepThawFoes, ...finalThawFoes];
export const BOSSES = [emberBrute, netMother, ropeKing, cooperKing, keelbreaker,
  rustedAdmiral, ...deepThawBosses, ...finalThawBosses];
export const LAKES = [thawingLake, netyards, ropewalk, cooperage, chainBarge, rustedHulk, saltKeel];
export const TERRAIN = [...iceTerrain, ...waterTerrain, ...propTerrain, ...pathTerrain,
  ...secondThawTerrain, ...deepThawTerrain, ...finalThawTerrain];
export const foeById = (id) => FOES.find((f) => f.id === id) || BOSSES.find((b) => b.id === id);
export const lakeById = (id) => LAKES.find((l) => l.id === id);
export const terrainById = (id) => TERRAIN.find((t) => t.id === id);
