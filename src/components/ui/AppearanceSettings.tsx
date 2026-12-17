"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { ArrowUpRight, Monitor, Moon, Settings, Sun, X } from "lucide-react";
import { appearanceKey, defaultStudyAppearance, parseStudyAppearance, resolveTheme, type StudyAppearance } from "@/lib/appearance";

const ReadingPreferences = createContext<{
  prefs: StudyAppearance;
  change: (patch: Partial<StudyAppearance>) => void;
  saved: boolean;
}>({ prefs: defaultStudyAppearance, change: () => {}, saved: true });

export function useStudyPreferences() {
  return useContext(ReadingPreferences);
}

const openSettings = createContext<() => void>(() => {});
export const modes = [
  { value: "light", icon: Sun, name: "Light" },
  { value: "dark", icon: Moon, name: "Dark" },
  { value: "system", icon: Monitor, name: "System" },
] as const;

export function SettingsButton({ label = false }: { label?: boolean }) {
  const open = useContext(openSettings);
  return (
    <button type="button" className="settings-trigger" aria-haspopup="dialog" onClick={open}
      aria-label="Settings" title="Settings">
      <Settings size={18} aria-hidden="true" />{label && <span>Settings</span>}
    </button>
  );
}

function apply(prefs: StudyAppearance) {
  const root = document.documentElement;
  const current = resolveTheme(prefs, window.matchMedia("(prefers-color-scheme: dark)").matches);
  root.dataset.theme = current;
  root.dataset.style = prefs.style;
  if (prefs.reduceMotion) root.dataset.reduceMotion = "true";
  else delete root.dataset.reduceMotion;
  if (prefs.large) root.dataset.large = "true";
  else delete root.dataset.large;
  const canvas = getComputedStyle(root).getPropertyValue("--color-canvas").trim();
  if (canvas) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", canvas);
}

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [prefs, setPrefs] = useState(defaultStudyAppearance);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    let initial = defaultStudyAppearance;
    try {
      initial = parseStudyAppearance(localStorage.getItem(appearanceKey));
    } catch {
      setSaved(false);
    }
    setPrefs(initial);
    apply(initial);
    function sync(event: StorageEvent) {
      if (event.key !== appearanceKey && event.key !== null) return;
      const next = parseStudyAppearance(event.newValue);
      setPrefs(next);
      apply(next);
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (prefs.theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => apply(prefs);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [prefs]);

  function update(next: StudyAppearance) {
    setPrefs(next);
    apply(next);
    try {
      localStorage.setItem(appearanceKey, JSON.stringify(next));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }

  return (
    <MotionConfig reducedMotion={prefs.reduceMotion ? "always" : "user"}>
    <ReadingPreferences.Provider value={{ prefs, change: patch => update({ ...prefs, ...patch }), saved }}>
    <openSettings.Provider value={() => dialog.current?.showModal()}>
      {children}
      <dialog ref={dialog} aria-labelledby="settings-heading" className="cx-settings"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <header>
            <h2 id="settings-heading">Settings</h2>
            <button type="button" aria-label="Close settings" onClick={() => dialog.current?.close()}><X size={20} /></button>
          </header>
          <fieldset aria-describedby="theme-help">
            <legend>Appearance</legend>
            <div>
              {modes.map(({ value, icon: Icon, name }) => (
                <label key={value}>
                  <input type="radio" name="theme" value={value} checked={prefs.theme === value}
                    onChange={() => update({ ...prefs, theme: value })} />
                  <Icon size={21} aria-hidden="true" />{name}
                </label>
              ))}
            </div>
            <p id="theme-help">System follows your device’s light or dark mode.</p>
          </fieldset>
          <label className="reader-setting">
            <span>Larger lesson text</span>
            <input type="checkbox" checked={prefs.large} onChange={(e) => update({ ...prefs, large: e.target.checked })} />
          </label>
          <div className="type-preview">A force is a push or a pull.</div>
          <Link className="cx-more-preferences" href="/personalize" onClick={() => dialog.current?.close()}>
            Personalize style, layout & audio <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <footer>
            <p role="status">{saved ? "Saved on this device. Study progress stays separate." : "Storage is unavailable. Changes last until you reload."}</p>
            <button type="button" className="cx-action" onClick={() => dialog.current?.close()}>Done</button>
          </footer>
        </div>
      </dialog>
    </openSettings.Provider>
    </ReadingPreferences.Provider>
    </MotionConfig>
  );
}
