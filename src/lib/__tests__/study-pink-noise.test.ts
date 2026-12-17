import { describe, expect, it } from "vitest";
import { DEFAULT_AUDIO, parseAudioPreferences, SOUND_NAMES } from "@/lib/study-audio";
import { fillPinkNoise } from "@/lib/study-sound";

function random(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// Haar analysis: split each signal level into detail and low frequency.
// Normalize each octave's energy to the length of the original signal.
function octaves(samples: Float32Array) {
  let signal = samples;
  const powers: number[] = [];
  while (powers.length < 7) {
    const low = new Float32Array(signal.length / 2);
    let power = 0;
    for (let i = 0; i < low.length; i++) {
      const a = signal[2 * i], b = signal[2 * i + 1];
      low[i] = (a + b) * Math.SQRT1_2;
      power += (a - b) ** 2 * 0.5;
    }
    powers.push(power / samples.length);
    signal = low;
  }
  return powers;
}

describe("optional pink noise", () => {
  it("is available and can be selected without changing the default sound", () => {
    expect(SOUND_NAMES.pink).toBe("Pink noise");
    expect(parseAudioPreferences('{"sound":"pink"}')).toEqual({ ...DEFAULT_AUDIO, sound: "pink" });
    expect(DEFAULT_AUDIO.sound).toBe("drift");
  });
  it("is quiet, centered and has much more even octave energy than white noise", () => {
    const pink = new Float32Array(131072);
    fillPinkNoise(pink, random(303));
    const white = Float32Array.from(pink, random(101));
    const p = octaves(pink);
    const w = octaves(white);
    // Width is six octaves. In white noise their energies differ by ~64x;
    // pink stays close, while the octave generator only approximates 1/f.
    expect(Math.max(...p) / Math.min(...p)).toBeLessThan(2.2);
    expect(Math.max(...w) / Math.min(...w)).toBeGreaterThan(30);
    expect(Math.abs(pink.reduce((s, x) => s + x, 0) / pink.length)).toBeLessThan(1e-7);
    expect(Math.sqrt(pink.reduce((s, x) => s + x ** 2, 0) / pink.length)).toBeLessThan(0.05);
    expect(pink.every(x => Number.isFinite(x) && Math.abs(x) < 0.3)).toBe(true);
  });
});
