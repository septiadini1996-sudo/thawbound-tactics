export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const dist = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
export const fallThreshold = (weight) => 8 + weight * 9;
export const weightDots = (weight) => '●'.repeat(weight) + '○'.repeat(Math.max(0, 4 - weight));
export function iceLabel(ice) {
  if (ice <= 0) return 'OPEN WATER';
  if (ice < 30) return 'BREAKING';
  if (ice < 50) return 'CRACKED';
  if (ice < 72) return 'THIN';
  return 'SOLID';
}
