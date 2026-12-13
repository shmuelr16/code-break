// Small synthesised sounds (Web Audio). No audio files.
let ctx = null, on = true;
/** The one audio context of the game, also used by the music. */
export function audio() {
  ctx ||= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
export const setSound = (value) => { on = value; };

function tone(freq, at, length, type = 'triangle', volume = 0.12, to = freq) {
  const t = ctx.currentTime + at, osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to !== freq) osc.frequency.exponentialRampToValueAtTime(to, t + length);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.02);
}

const SOUNDS = {
  key: () => tone(220, 0, 0.05, 'square', 0.035, 150),
  tick: () => tone(880, 0, 0.06, 'square', 0.05),
  land: () => { tone(180, 0, 0.16, 'triangle', 0.25, 70); tone(660, 0.05, 0.18, 'triangle', 0.1); },
  stop: () => { tone(392, 0, 0.14, 'square', 0.07); tone(262, 0.12, 0.28, 'square', 0.07); },
  good: () => { tone(523, 0, 0.1); tone(784, 0.09, 0.16); },
  bad: () => tone(200, 0, 0.18, 'sawtooth', 0.05, 120),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.26, 'triangle', 0.14)),
  lose: () => [392, 349, 294].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.1)),
};

export function play(name) {
  if (!on) return;
  try {
    audio();
    SOUNDS[name]();
  } catch { /* no audio device: play silently */ }
}
