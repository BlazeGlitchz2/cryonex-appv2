// Shared, intentionally free of server configuration and curriculum imports.
export const NARRATION_SECTIONS = ["idea", "prompt", "recall", "guide", "notes", "example", "traps", "check", "preview", "worksheet", "chapter"] as const;
export type NarrationSection = typeof NARRATION_SECTIONS[number];
export const VOICE_SAMPLE = "Push a door near its hinge. Now push at the handle. Same force, different turning effect.";
export const FISH_VOICES = { adam: "Adam", sarah: "Sarah" } as const;
export type FishVoice = keyof typeof FISH_VOICES;
export type Passage = { lessonId: string; section: NarrationSection; step?: number };
export const RATES = [0.75, 0.9, 1, 1.1, 1.25, 1.5];
export const SOUND_NAMES = { drift: "Drift · soft chords", rain: "Rain · filtered noise", pink: "Pink noise", white: "White noise" } as const;
export type SoundName = keyof typeof SOUND_NAMES;
export const TIMERS = [10, 15, 25, 45, 60, 0];
export type AudioPreferences = {
  voice: string;
  rate: number;
  sound: SoundName;
  volume: number;
  minutes: number;
};
export const DEFAULT_AUDIO: AudioPreferences = { voice: "", rate: 1, sound: "drift", volume: 22, minutes: 25 };
export const AUDIO_PREFS_KEY = "cryonex.study.audio.v1";

// Persist preferences, never playback state or lesson text.
export function parseAudioPreferences(value: string | null): AudioPreferences {
  let stored;
  try { stored = JSON.parse(value || "{}"); } catch { return DEFAULT_AUDIO; }
  if (!stored || typeof stored !== "object") return DEFAULT_AUDIO;
  const { voice, rate, sound, volume, minutes } = stored;
  return {
    voice: typeof voice === "string" && voice.length <= 512 &&
      (Object.hasOwn(FISH_VOICES, voice) || voice.startsWith("browser:")) ? voice : "",
    rate: RATES.includes(rate) ? rate : 1,
    sound: typeof sound === "string" && Object.hasOwn(SOUND_NAMES, sound) ? sound as SoundName : DEFAULT_AUDIO.sound,
    volume: Number.isFinite(volume) ? Math.round(Math.max(0, Math.min(100, volume))) : DEFAULT_AUDIO.volume,
    minutes: TIMERS.includes(minutes) ? minutes : DEFAULT_AUDIO.minutes,
  };
}

export function isFishVoice(voice: string): voice is FishVoice {
  return Object.hasOwn(FISH_VOICES, voice);
}

// One spoken sentence if possible. Never split a decimal, UTF-8 character or
// ordinary word, even for Arabic/Urdu or a long string without punctuation.
export function narrationChunks(text: string): string[] {
  const encoder = new TextEncoder();
  const size = (s: string) => encoder.encode(s).length;
  const chunks: string[] = [];
  let current = "";
  function flush() {
    if (current) chunks.push(current);
    current = "";
  }
  for (const sentence of text.trim().split(/(?<=[.!?؟۔])\s+/u)) {
    if (size(current + " " + sentence) > 200) flush();
    for (const word of sentence.split(/\s+/u)) {
      if (current && size(current + " " + word) > 200) flush();
      if (size(word) > 200) {
        for (const letter of word) {
          if (size(current + letter) > 200) flush();
          current += letter;
        }
      } else current = current ? current + " " + word : word;
    }
  }
  flush();
  return chunks;
}
