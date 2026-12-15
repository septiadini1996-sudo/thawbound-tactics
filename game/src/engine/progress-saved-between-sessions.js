import { G } from './game-state-holds-the-whole-lake.js';
const STORAGE_NAME = 'thawbound-campaign-v1';
export function saveProgress() {
  try {
    localStorage.setItem(STORAGE_NAME, JSON.stringify({ progress: G.progress, stats: G.stats,
      squad: G.squad, squadPick: G.squadPick, codexTab: G.codexTab, soundOn: G.soundOn }));
  } catch { /* storage unavailable: the campaign still plays */ }
}
export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_NAME);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (data.progress) G.progress = data.progress;
    if (data.stats) G.stats = data.stats;
    if (Array.isArray(data.squad) && data.squad.length === 4) G.squad = data.squad;
    if (Array.isArray(data.squadPick)) G.squadPick = data.squadPick;
    if (data.codexTab) G.codexTab = data.codexTab;
    if (typeof data.soundOn === 'boolean') G.soundOn = data.soundOn;
    return true;
  } catch {
    return false;
  }
}
