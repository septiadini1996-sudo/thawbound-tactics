import { G } from './game-state-holds-the-whole-lake.js';
let ctx = null;
function audio() {
  if (!ctx && typeof window !== 'undefined' && window.AudioContext) ctx = new window.AudioContext();
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', gain = 0.08, slide = 0) {
  if (!G.soundOn) return;
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), ac.currentTime + dur);
  amp.gain.setValueAtTime(gain, ac.currentTime);
  amp.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + dur);
}
export const sfx = {
  click: () => tone(660, 0.07, 'triangle', 0.05),
  crack: () => { tone(180, 0.18, 'sawtooth', 0.06, -120); tone(90, 0.25, 'square', 0.04, -50); },
  splash: () => tone(320, 0.4, 'sine', 0.09, -240),
  bell: () => { tone(880, 0.5, 'sine', 0.07); tone(1320, 0.35, 'sine', 0.04); },
  heal: () => tone(520, 0.25, 'sine', 0.06, 260),
  miss: () => tone(240, 0.15, 'triangle', 0.05, -80),
  win: () => { tone(523, 0.2, 'triangle', 0.08); setTimeout(() => tone(784, 0.3, 'triangle', 0.08), 140); },
};
export function toggleSound() {
  G.soundOn = !G.soundOn;
  if (G.soundOn) sfx.bell();
  return G.soundOn;
}
