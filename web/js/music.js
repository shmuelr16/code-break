// Original background music, composed for these games and synthesised live (Web Audio, no files).
// Eight bars in G minor: marimba tune, plucked bass, off-beat chords and light drums.
// When time or lives run out it plays faster and two semitones higher.
const BARS = [   // root (bass), chord, tune as [sixteenth, midi note]
  [43, [62, 65, 70], [[0, 74], [3, 77], [6, 79], [10, 74], [12, 70]]],
  [43, [62, 65, 70], [[2, 72], [4, 74], [7, 70], [10, 67]]],
  [39, [63, 67, 70], [[0, 75], [3, 79], [6, 82], [10, 79], [12, 75], [14, 74]]],
  [41, [60, 65, 69], [[2, 72], [4, 77], [7, 74], [10, 72]]],
  [36, [60, 63, 67], [[0, 75], [2, 74], [4, 72], [7, 79], [10, 75], [12, 72]]],
  [41, [60, 63, 69], [[0, 81], [3, 77], [6, 75], [8, 72], [11, 69], [14, 72]]],
  [46, [62, 65, 70], [[0, 74], [3, 77], [6, 82], [9, 81], [12, 77]]],
  [38, [60, 66, 69], [[0, 78], [3, 74], [6, 72], [8, 69], [12, 74], [14, 78]]],
];
const STEPS = BARS.length * 16, BPM = 116, BPM_FAST = 148, VOLUME = 0.75;
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

function note(ctx, out, freq, at, length, type, volume) {
  const osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + length + 0.02);
}

let noise = null;
function hiss(ctx, out, at, length, cutoff, volume) {
  if (!noise || noise.sampleRate !== ctx.sampleRate) {
    noise = ctx.createBuffer(1, ctx.sampleRate / 4, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
  src.buffer = noise;
  filter.type = 'highpass';
  filter.frequency.value = cutoff;
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  src.connect(filter).connect(gain).connect(out);
  src.start(at);
  src.stop(at + length);
}

function kick(ctx, out, at) {
  const osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.frequency.setValueAtTime(130, at);
  osc.frequency.exponentialRampToValueAtTime(45, at + 0.11);
  gain.gain.setValueAtTime(0.34, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + 0.18);
}

/** Schedules one sixteenth note of the loop. Also used by the tests with an offline context. */
export function playStep(ctx, out, step, at, fast) {
  const [root, chord, tune] = BARS[Math.floor(step / 16) % BARS.length], s = step % 16, up = fast ? 2 : 0;
  for (const [when, midi] of tune) if (when === s) {
    note(ctx, out, hz(midi + up), at, 0.34, 'sine', 0.2);
    note(ctx, out, hz(midi + up) * 4, at, 0.07, 'sine', 0.05);      // the wooden knock of a marimba
  }
  const bass = { 0: 0, 6: 0, 8: 7, 11: 0, 14: 12 }[s];
  if (bass !== undefined) note(ctx, out, hz(root + up + bass), at, 0.22, 'triangle', 0.24);
  if (s === 4 || s === 12 || (fast && s === 14)) for (const midi of chord) note(ctx, out, hz(midi + up), at, 0.12, 'triangle', 0.045);
  if (s === 0 || s === 8 || s === 10) kick(ctx, out, at);
  if (s === 4 || s === 12) hiss(ctx, out, at, 0.11, 1500, 0.11);
  if (fast || s % 2 === 0) hiss(ctx, out, at, 0.035, 7000, s % 4 === 2 ? 0.07 : 0.035);
}

export const stepSeconds = (fast) => 60 / (fast ? BPM_FAST : BPM) / 4;

let track = null;   // { ctx, bus, step, next, fast, timer }

export function startMusic(ctx) {
  stopMusic();
  const bus = ctx.createGain();
  bus.gain.value = VOLUME;
  bus.connect(ctx.destination);
  track = { ctx, bus, step: 0, next: ctx.currentTime + 0.08, fast: false, timer: setInterval(fill, 50) };
  fill();
}

function fill() {   // keep a fraction of a second scheduled ahead
  const { ctx } = track;
  if (track.next < ctx.currentTime) track.next = ctx.currentTime + 0.03;
  while (track.next < ctx.currentTime + 0.2) {
    playStep(ctx, track.bus, track.step, track.next, track.fast);
    track.next += stepSeconds(track.fast);
    track.step = (track.step + 1) % STEPS;
  }
}

/** Changes the speed of music that is already playing. False if nothing plays. */
export function tempo(fast) {
  if (track) track.fast = fast;
  return !!track;
}

export function stopMusic() {
  if (!track) return;
  const { ctx, bus, timer } = track;
  clearInterval(timer);
  track = null;
  bus.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
  setTimeout(() => bus.disconnect(), 400);
}
