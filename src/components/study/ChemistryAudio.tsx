"use client";

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Headphones, Square } from "lucide-react";

type Section = "diagram" | "explanation" | "worked";
type Voice = "adam" | "sarah";
type Playback = { key: string; phase: "loading" | "playing" };
type Job = {
  key: string;
  controller: AbortController;
  audio: HTMLAudioElement;
  url?: string;
  timer: number;
};

const voiceKey = "cryonex:chemistry-fish-voice:v1";
// A generated eight-millisecond silent PCM clip. Prime the *same* audio element
// on the original tap for mobile browsers; the user hears only the returned Fish clip.
const silence = "data:audio/wav;base64,UklGRqQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YY" + "A".repeat(176) + "==";
function dispose(job: Job) {
  job.controller.abort();
  window.clearTimeout(job.timer);
  job.audio.onended = null;
  job.audio.onerror = null;
  job.audio.pause();
  job.audio.removeAttribute("src");
  if (job.url) URL.revokeObjectURL(job.url);
}

type ReaderContext = {
  active: Playback | null;
  notice: { key: string; text: string } | null;
  stop: (key?: string) => void;
  toggle: (section: Section, index: number) => void;
};
const Reader = createContext<ReaderContext | null>(null);

const audioStyles = `
.chem-walk .ca-settings{display:flex;flex-wrap:wrap;align-items:center;gap:5px 16px;margin:10px 0 15px;padding:4px 0;border-bottom:1px solid var(--rule)}
.chem-walk .ca-brand{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:650}.chem-walk .ca-brand svg{flex:none}
.chem-walk .ca-settings select{min-height:44px;max-width:100%;border:1px solid var(--rule);border-radius:11px;background:var(--color-surface);padding:6px 9px;font-size:13px;color:var(--color-ink)}
.chem-walk .ca-settings .ca-status{margin:0;flex-basis:100%;font-size:13px;line-height:1.45;color:var(--color-ink-muted)}
.chem-walk .ca-settings .ca-status:empty{display:none}
.chem-walk .ca-button{min-height:44px;display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;border:1px solid var(--rule);background:var(--color-surface);color:var(--color-ink);font-size:13px;font-weight:650;line-height:1.45}
.chem-walk .ca-notice{display:block;color:var(--color-ink-muted);font-size:13px;line-height:1.45;margin-top:4px}.chem-walk .ca-notice:empty{display:none}
.chem-walk .ca-button svg{flex:none}.chem-walk .ca-button[data-active=true]{border-color:var(--cx-chem);background:var(--cx-chem-tint)}
.chem-walk .cw-reading .ca-button,.chem-walk .ca-line .ca-button{margin-top:5px}.chem-walk .ca-line{min-width:0;display:flex;align-items:flex-start;flex-direction:column}
`;

export function ChemistryAudio({ lessonId, stepId, children }: { lessonId: string; stepId: string; children: ReactNode }) {
  const [voice, setVoice] = useState<Voice>("adam");
  const [active, setActive] = useState<Playback | null>(null);
  const [notice, setNotice] = useState<{key:string;text:string} | null>(null);
  const selectId = useId();
  const current = useRef<Job | null>(null);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(voiceKey);
      if (saved === "adam" || saved === "sarah") setVoice(saved);
    } catch { /* Voice selection still works without storage. */ }
  }, []);

  const stop = useCallback((key?: string) => {
    const job = current.current;
    if (!job || (key !== undefined && job.key !== key)) return;
    current.current = null;
    dispose(job);
    setActive(null);
    setNotice(null);
  }, []);

  useEffect(() => {
    stop();
    setActive(null);
    setNotice(null);
    const leave = () => stop();
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      const job = current.current;
      current.current = null;
      if (job) dispose(job);
    };
  }, [lessonId, stepId, stop]);

  function changeVoice(selected: Voice) {
    stop();
    setNotice(null);
    setVoice(selected);
    try { localStorage.setItem(voiceKey, selected); } catch { /* No persistence, but still usable. */ }
  }

  function toggle(section: Section, index: number) {
    const key = `${section}:${index}`;
    if (current.current?.key === key) return stop();
    stop();
    const controller = new AbortController();
    const audio = new Audio(silence);
    audio.preload = "none";
    function finish(note = "") {
      if (current.current !== job) return;
      current.current = null;
      dispose(job);
      setActive(null);
      setNotice(note ? {key, text:note} : null);
    }
    const job: Job = { key, controller, audio, timer:window.setTimeout(() => finish("Fish Audio took too long. Tap Listen to try again."), 25_000) };
    current.current = job;
    setNotice(null);
    setActive({ key, phase:"loading" });
    void audio.play().catch(() => { /* Some browsers need the real clip before playback. */ });

    async function speak() {
      try {
        const response = await fetch("/api/chemistry-audio", {
          method: "POST",
          headers: { "Content-Type":"application/json" },
          body: JSON.stringify({ lessonId, stepId, section, index, voice }),
          signal: controller.signal,
          mode: "same-origin",
          cache: "no-store",
          redirect: "error",
          referrerPolicy: "same-origin",
        });
        if (current.current !== job) return;
        if (response.status === 403 || response.status === 503) return finish("Fish Audio is not available on this copy of Cryonex.");
        if (response.status === 429) return finish("Fish Audio is busy. Try again in a moment.");
        if (!response.ok || !/^audio\/mpeg(?:\s*;|$)/i.test(response.headers.get("content-type") ?? "")) return finish("Couldn’t get Fish Audio. Tap Listen to try again.");
        const clip = await response.blob();
        if (current.current !== job) return;
        if (!clip.size) return finish("Fish Audio returned no clip. Tap Listen to try again.");
        job.url = URL.createObjectURL(clip);
        audio.src = job.url;
        audio.onended = () => finish();
        audio.onerror = () => finish("The Fish Audio clip couldn’t play. Tap Listen to try again.");
        await audio.play();
        if (current.current !== job) return;
        window.clearTimeout(job.timer);
        setActive({ key, phase:"playing" });
      } catch {
        finish("Couldn’t play Fish Audio. Tap Listen to try again.");
      }
    }
    void speak();
  }

  return <Reader.Provider value={{ active, notice, stop, toggle }}>
    <style>{audioStyles}</style>
    <div className="ca-settings">
      <label className="ca-brand" htmlFor={selectId}><Headphones size={17} aria-hidden="true" /> Fish Audio voice</label>
      <select id={selectId} value={voice} onChange={e => changeVoice(e.target.value as Voice)}>
        <option value="adam">Adam</option><option value="sarah">Sarah</option>
      </select>
      {active && <button type="button" className="ca-button" onClick={() => stop()}><Square size={14} aria-hidden="true" /> Stop narration</button>}
      <div className="ca-status" role="status" aria-live="polite">{active?.phase === "loading" ? "Getting Fish Audio…" : active?.phase === "playing" ? "Playing Fish Audio." : ""}</div>
    </div>
    {children}
  </Reader.Provider>;
}

export function ChemistryListen({ section, index, label }: { section: Section; index: number; label: string }) {
  const reader = useContext(Reader);
  const key = `${section}:${index}`;
  const stop = reader?.stop;
  useEffect(() => () => { stop?.(key); }, [key, stop]);
  if (!reader) return null;
  const active = reader.active?.key === key;
  const Icon = active ? Square : Headphones;
  return <><button type="button" className="ca-button" data-active={active} onClick={() => reader.toggle(section,index)}
    aria-label={`${active ? "Stop" : "Listen to"} ${label}`}><Icon size={15} aria-hidden="true" />{active ? reader.active?.phase === "loading" ? "Cancel" : "Stop" : "Listen"}</button>
    <span className="ca-notice" role="status">{reader.notice?.key === key ? reader.notice.text : ""}</span></>;
}
