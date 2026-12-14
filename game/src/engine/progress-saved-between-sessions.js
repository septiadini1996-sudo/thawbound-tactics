import { G } from './game-state-holds-the-whole-lake.js';
const KEY = 'thawbound-campaign-progress-v1';
export function saveProgress() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ progress: G.progress, stats: G.stats }));
  } catch { /* storage unavailable: the campaign still plays */ }
}
export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (data.progress) G.progress = data.progress;
    if (data.stats) G.stats = data.stats;
    return true;
  } catch {
    return false;
  }
}
