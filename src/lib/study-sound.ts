import type { SoundName } from "./study-audio";

// Original six-chord bed. Let the top voices move by a step while the bass
// shifts beneath them. Web Audio schedules crossfades, not the UI render loop.
const chords = [
  [50, 57, 61, 64, 66], [49, 57, 59, 64, 69], [47, 54, 61, 62, 66],
  [43, 55, 59, 62, 64], [40, 55, 59, 62, 66], [45, 52, 57, 59, 62],
];
function driftingChords(ctx: AudioContext, output: GainNode) {
  let next = ctx.currentTime;
  let chord = 0;
  const schedule = () => {
    next = Math.max(next, ctx.currentTime);
    while (next < ctx.currentTime + 36) {
      const notes = chords[chord++ % chords.length];
      notes.forEach((note, i) => {
        const tone = ctx.createOscillator();
        const envelope = ctx.createGain();
        const start = next + i * 0.23;
        const level = [0.14, 0.088, 0.063, 0.049, 0.037][i];
        tone.frequency.value = 440 * 2 ** ((note - 69) / 12);
        envelope.gain.setValueAtTime(0, start);
        envelope.gain.linearRampToValueAtTime(level, start + 2 + i * 0.3);
        envelope.gain.linearRampToValueAtTime(level * 0.72, start + 8);
        envelope.gain.linearRampToValueAtTime(0, start + 13);
        tone.connect(envelope).connect(output);
        tone.start(start);
        tone.stop(start + 13.1);
        tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
      });
      next += 9;
    }
  };
  schedule();
  const id = window.setInterval(schedule, 12_000);
  return () => window.clearInterval(id);
}

/** Pinking by summing uncorrelated white streams updated at octave-spaced
 * rates (Voss–McCartney), plus one white sample to fill the top octave.
 * Approximately flat power per octave, not a low-passed white hiss. */
export function fillPinkNoise(samples: Float32Array, random = Math.random) {
  const white = () => random() * 2 - 1;
  const bands = Float32Array.from({ length: 12 }, white);
  let sum = bands.reduce((acc, band) => acc + band, 0);
  let dc = 0;
  for (let i = 1; i <= samples.length; i++) {
    const octave = 31 - Math.clz32(i & -i);
    if (octave < bands.length) {
      const next = white();
      sum += next - bands[octave];
      bands[octave] = next;
    }
    const sample = (sum + white()) * 0.018;
    samples[i - 1] = sample;
    dc += sample;
  }
  const mean = dc / samples.length;
  for (let i = 0; i < samples.length; i++) samples[i] -= mean;
}

function noise(ctx: AudioContext, output: GainNode, kind: Exclude<SoundName, "drift">) {
  const rain = kind === "rain";
  const source = ctx.createBufferSource();
  source.buffer = ctx.createBuffer(2, 7 * ctx.sampleRate, ctx.sampleRate);
  for (let ear = 0; ear < 2; ear++) {
    const samples = source.buffer.getChannelData(ear);
    if (kind === "pink") fillPinkNoise(samples);
    else for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * (rain ? 0.26 : 0.074);
  }
  source.loop = true;
  if (rain) {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1800;
    const swell = ctx.createOscillator();
    const depth = ctx.createGain();
    swell.frequency.value = 0.073;
    depth.gain.value = 550;
    swell.connect(depth).connect(filter.frequency);
    swell.start();
    source.connect(filter).connect(output);
  } else source.connect(output);
  source.start();
}

/** Created synchronously in a click handler. No asset downloads or autoplay. */
export function startStudySound(name: SoundName) {
  const ctx = new AudioContext();
  const mixer = ctx.createGain();
  const timer = ctx.createGain();
  mixer.gain.value = 0;
  mixer.connect(timer).connect(ctx.destination);
  const ready = ctx.resume();
  const stopSchedule = name === "drift" ? driftingChords(ctx, mixer) : undefined;
  if (name !== "drift") noise(ctx, mixer, name);
  return {
    ready,
    setVolume(percent: number, duck: boolean) {
      mixer.gain.setTargetAtTime(percent / 100 * (duck ? 0.12 : 1), ctx.currentTime, duck ? 0.05 : 0.24);
    },
    setDeadline(seconds: number | null) {
      const now = ctx.currentTime;
      timer.gain.cancelScheduledValues(now);
      timer.gain.setValueAtTime(1, now);
      if (seconds !== null) {
        timer.gain.setValueAtTime(1, now + Math.max(0, seconds - 2));
        timer.gain.linearRampToValueAtTime(0, now + Math.max(0, seconds));
      }
    },
    stop() {
      stopSchedule?.();
      mixer.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
      window.setTimeout(() => { void ctx.close().catch(() => {}); }, 100);
    },
  };
}
