// Campaign progress persisted locally; screenshots never depend on it.
import { G } from './game-state-holds-the-whole-lake.js';
const STORAGE_NAME = 'thawbound-campaign-v1';
export function saveProgress() {
  try {
    localStorage.setItem(STORAGE_NAME, JSON.stringify({ progress: G.progress, stats: G.stats }));
  } catch { /* storage unavailable: the campaign still plays */ }
}
export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_NAME);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (data.progress) G.progress = data.progress;
    if (data.stats) G.stats = data.stats;
    return true;
  } catch {
    return false;
  }
}
