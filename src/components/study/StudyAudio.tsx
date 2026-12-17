"use client";

import {
  createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode, type RefObject,
} from "react";
import { AudioLines, ChevronDown, Headphones, Music2, Pause, Play, RotateCcw, Square, Volume2 } from "lucide-react";
import {
  AUDIO_PREFS_KEY, DEFAULT_AUDIO, FISH_VOICES, RATES, SOUND_NAMES, TIMERS, VOICE_SAMPLE,
  isFishVoice, parseAudioPreferences, type AudioPreferences, type NarrationSection, type Passage, type SoundName,
} from "@/lib/study-audio";
import { startStudySound } from "@/lib/study-sound";
import { browserVoice, startReading, type ReaderStatus } from "@/lib/study-speech";
import css from "./StudyAudio.module.css";

type AudioStore = {
  prefs: AudioPreferences;
  update: (patch: Partial<AudioPreferences>) => void;
  voices: SpeechSynthesisVoice[];
  fish: boolean;
  soundOn: boolean;
  toggleSound: () => void;
  soundError: string;
  endTime: number | null;
  setReading: (reading: boolean) => void;
  readerOwner: RefObject<(() => void) | null>;
};

const AudioContextStore = createContext<AudioStore | null>(null);
function useAudio() {
  const ctx = useContext(AudioContextStore);
  if (!ctx) throw new Error("StudyAudioProvider is missing");
  return ctx;
}

export function StudyAudioProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState(DEFAULT_AUDIO);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [fish, setFish] = useState(false);
  const [reading, setReading] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [soundError, setSoundError] = useState("");
  const [endTime, setEndTime] = useState<number | null>(null);
  const sound = useRef<ReturnType<typeof startStudySound> | null>(null);
  const choice = useRef(false);
  const readerOwner = useRef<(() => void) | null>(null);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(AUDIO_PREFS_KEY); } catch { /* Private browsing. */ }
    const data = parseAudioPreferences(saved);
    setPrefs(data);
    const controller = new AbortController();
    if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
      void fetch("/api/study-audio", { cache: "no-store", signal: controller.signal })
        .then(r => r.ok ? r.json() : null).then(info => {
          if (controller.signal.aborted || info?.fish !== true) return;
          setFish(true);
          if (!saved && !choice.current) setPrefs(old => ({ ...old, voice: "adam" }));
        }).catch(() => {});
    }
    const speech = window.speechSynthesis;
    const refresh = () => setVoices(speech?.getVoices() ?? []);
    refresh();
    speech?.addEventListener?.("voiceschanged", refresh);
    return () => {
      controller.abort();
      speech?.removeEventListener?.("voiceschanged", refresh);
    };
  }, []);

  const silence = useCallback(() => {
    sound.current?.stop();
    sound.current = null;
    setSoundOn(false);
    setEndTime(null);
  }, []);
  useEffect(() => {
    window.addEventListener("pagehide", silence);
    return () => {
      window.removeEventListener("pagehide", silence);
      sound.current?.stop();
      sound.current = null;
    };
  }, [silence]);
  useEffect(() => {
    sound.current?.setVolume(prefs.volume, reading);
  }, [prefs.volume, reading]);
  useEffect(() => {
    if (endTime === null) return;
    const id = window.setTimeout(silence, Math.max(0, endTime - Date.now()));
    return () => window.clearTimeout(id);
  }, [endTime, silence]);

  function start(p: AudioPreferences, until: number | null) {
    setSoundError("");
    const failed = () => { silence(); setSoundError("Couldn’t play focus sound. Check this browser’s audio settings."); };
    try {
      sound.current?.stop();
      const track = startStudySound(p.sound);
      sound.current = track;
      track.setVolume(p.volume, reading);
      track.setDeadline(until !== null ? (until - Date.now()) / 1000 : null);
      setSoundOn(true);
      setEndTime(until);
      void track.ready.catch(() => { if (track === sound.current) failed(); });
    } catch { failed(); }
  }

  function deadline(p: AudioPreferences) { return p.minutes ? Date.now() + p.minutes * 60_000 : null; }
  function update(patch: Partial<AudioPreferences>) {
    const next = { ...prefs, ...patch };
    choice.current = true;
    setPrefs(next);
    try { localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(next)); } catch { /* Session only. */ }
    if (!sound.current) return;
    const until = patch.minutes !== undefined ? deadline(next) : endTime;
    if (next.sound !== prefs.sound) start(next, until);
    else if (patch.minutes !== undefined) {
      sound.current.setDeadline(next.minutes ? next.minutes * 60 : null);
      setEndTime(until);
    }
  }

  return (
    <AudioContextStore.Provider value={{
      prefs, update, voices, fish, soundOn, soundError, endTime, setReading, readerOwner,
      toggleSound: () => soundOn ? silence() : start(prefs, deadline(prefs)),
    }}>
      {children}
    </AudioContextStore.Provider>
  );
}

export function FocusAudioButton({ quickSound = false }: { quickSound?: boolean }) {
  const { soundOn, toggleSound, soundError } = useAudio();
  const label = quickSound ? (soundOn ? "Turn off background sound" : "Play background sound")
    : (soundOn ? "Stop focus sound" : "Play focus sound");
  return <>
    <button type="button" className={css.quick} aria-pressed={soundOn} aria-label={label} title={label} onClick={toggleSound}>
      {soundOn ? <AudioLines size={18} aria-hidden /> : <Music2 size={18} aria-hidden />}
    </button>
    {soundError && <span className="sr-only" role="status">{soundError}</span>}
  </>;
}

function NarrationControls({ lang }: { lang: string }) {
  const { prefs, update, voices, fish } = useAudio();
  const available = voices.filter(v => v.lang.toLowerCase().split(/[-_]/)[0] === lang.split("-")[0]);
  const supportsFish = fish && lang.startsWith("en");
  const cloud = supportsFish && isFishVoice(prefs.voice);
  const selected = available.find(v => "browser:" + v.voiceURI === prefs.voice);
  return <>
    <div className={css.fields}>
      <label>Voice
        <select aria-label="Voice" value={cloud || selected ? prefs.voice : ""} onChange={e => update({ voice: e.target.value })}>
          <option value="">Browser default</option>
          {supportsFish && <optgroup label="Fish Audio · cloud">
            {Object.entries(FISH_VOICES).map(([v, label]) => <option value={v} key={v}>{label} · Fish Audio</option>)}
          </optgroup>}
          {[true, false].map(local => {
            const list = available.filter(v => v.localService === local);
            return list.length ? <optgroup key={String(local)} label={local ? "On this device" : "Online voices"}>
              {list.map((v, i) => <option value={"browser:" + v.voiceURI} key={v.voiceURI + i}>{v.name} ({v.lang})</option>)}
            </optgroup> : null;
          })}
        </select>
      </label>
      <label>Speed
        <select aria-label="Speed" value={prefs.rate} onChange={e => update({ rate: Number(e.target.value) })}>
          {RATES.map(v => <option key={v} value={v}>{v}×</option>)}
        </select>
      </label>
    </div>
    <p className={css.note}>{cloud
      ? "Fish Audio reads the lesson online. Your answers stay out of the request."
      : "Browser narration prefers a local voice. Online voices may send the text to their provider."}</p>
  </>;
}

type ReaderProps = { text: string; lessonId?: string; section?: NarrationSection; step?: number; lang?: string };
function Reader({ text, lessonId, section, step, lang = "en" }: ReaderProps) {
  const { prefs, voices, fish, setReading, readerOwner } = useAudio();
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState<ReaderStatus>();
  const player = useRef<ReturnType<typeof startReading> | null>(null);
  const preview = section === "preview";
  const cloudVoice = fish && lang.startsWith("en") && isFishVoice(prefs.voice) ? prefs.voice : null;
  const browser = browserVoice(voices, prefs.voice, lang);
  const voiceName = cloudVoice ? FISH_VOICES[cloudVoice] + " · Fish Audio" : browser?.name || "Browser voice";
  const active = status && ["loading", "playing", "paused"].includes(status.phase);

  const stop = useCallback(function stopReader() {
    player.current?.stop();
    player.current = null;
    if (readerOwner.current === stopReader) {
      readerOwner.current = null;
      setReading(false);
    }
    setStatus(undefined);
  }, [readerOwner, setReading]);

  useEffect(() => {
    stop();
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, [text, lessonId, section, step, lang, prefs.voice, prefs.rate, stop]);

  function read() {
    if (status?.phase === "paused") return player.current?.resume();
    if (status?.phase === "playing") return player.current?.pause();
    if (status?.phase === "loading") return stop();
    const passage: Passage | undefined = lessonId && section ? { lessonId, section, step } : undefined;
    readerOwner.current?.();
    readerOwner.current = stop;
    player.current = startReading({
      passage, text, lang, rate: prefs.rate, voice: cloudVoice ?? (isFishVoice(prefs.voice) ? "" : prefs.voice),
    }, state => {
      if (readerOwner.current !== stop) return;
      if (state.phase === "done" || state.phase === "unavailable") readerOwner.current = null;
      setReading(state.phase === "playing" || state.phase === "loading");
      setStatus(state);
    });
  }
  const loading = status?.phase === "loading";
  const playing = status?.phase === "playing";
  const paused = status?.phase === "paused";
  const replay = status?.phase === "done";
  const Icon = loading ? Square : playing ? Pause : paused ? Play : replay ? RotateCcw : Headphones;

  if (!text) return null;
  return <div className={css.player} dir="ltr">
    <div className={css.controls}>
      <button type="button" className={css.listen} onClick={read}>
        <Icon size={17} aria-hidden />
        {loading ? "Cancel" : playing ? "Pause" : paused ? "Resume" : replay ? "Replay" : preview ? "Try voice" : "Listen"}
      </button>
      {active && !loading && <button type="button" className={css.stop} aria-label="Stop narration" title="Stop narration" onClick={stop}>
        <Square size={15} fill="currentColor" aria-hidden />
      </button>}
      {!preview && <FocusAudioButton quickSound />}
      {!preview && <button type="button" className={css.voice} aria-label="Voice and speed" title={voiceName + ", " + prefs.rate + "×"}
        aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        <span>{voiceName}</span> <b>{prefs.rate}×</b> <ChevronDown size={15} aria-hidden />
      </button>}
    </div>
    {active && status && (loading || status.count > 1) && <p className={css.note}>
      {loading ? "Getting voice…" : paused ? "Paused" : "Reading"} {status.index + 1} / {status.count}
    </p>}
    <div role="status" className={css.note}>{status?.message}</div>
    {expanded && <NarrationControls lang={lang} />}
  </div>;
}

export function LessonAudio(props: ReaderProps) {
  return <Reader {...props} />;
}

export function StudyAudioSettings() {
  const { prefs, update, soundOn, toggleSound, soundError, endTime } = useAudio();
  return <div className={css.settings}>
    <NarrationControls lang="en" />
    <Reader text={VOICE_SAMPLE} lessonId="phys-ch4-moments" section="preview" />
    <div className={css.divider}>
      <div>
        <strong>Focus sound</strong>
        <p className={css.note}>Starts only when you press play. Softens while you listen.</p>
      </div>
      <button type="button" aria-pressed={soundOn} onClick={toggleSound} className={css.listen}>
        {soundOn ? <Square size={15} aria-hidden /> : <Play size={16} aria-hidden />}
        {soundOn ? "Stop sound" : "Play sound"}
      </button>
    </div>
    <div className={css.fields}>
      <label>Sound
        <select aria-label="Sound" value={prefs.sound} onChange={e => update({ sound: e.target.value as SoundName })}>
          {Object.entries(SOUND_NAMES).map(([id, name]) => <option value={id} key={id}>{name}</option>)}
        </select>
      </label>
      <label>Timer
        <select aria-label="Timer" value={prefs.minutes} onChange={e => update({ minutes: Number(e.target.value) })}>
          {TIMERS.map(v => <option key={v} value={v}>{v ? v + " min" : "No timer"}</option>)}
        </select>
      </label>
    </div>
    <label className={css.volume}><Volume2 size={17} aria-hidden /> Volume
      <input type="range" min="0" max="100" value={prefs.volume} aria-label="Focus volume"
        onChange={e => update({ volume: Number(e.target.value) })} />
      <span>{prefs.volume}%</span>
    </label>
    <p className={css.note} role="status">{soundError || (soundOn && endTime
      ? "Sound stops at " + new Date(endTime).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + "." : "")}</p>
  </div>;
}
