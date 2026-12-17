"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  ArrowUpRight, Check, CheckCircle2, GalleryHorizontalEnd,
  Headphones, NotebookText, PanelsTopLeft, RotateCcw, Rows3,
} from "lucide-react";
import { StudyAudioSettings } from "@/components/study/StudyAudio";
import { AppShell } from "@/components/shell/AppShell";
import { modes, useStudyPreferences } from "@/components/ui/AppearanceSettings";
import { defaultStudyAppearance, type StudyAppearance } from "@/lib/appearance";

const styles = [
  { value: "studio", title: "Studio", caption: "Clean & open" },
  { value: "folio", title: "Folio", caption: "Book serif" },
  { value: "grid", title: "Grid", caption: "Compact lab" },
] as const;

const layouts = [
  { value: "steps", icon: GalleryHorizontalEnd, title: "Step by step", caption: "One idea, then a question." },
  { value: "full", icon: Rows3, title: "Full lesson", caption: "All sections on one page." },
] as const;

type SwitchKey = "large" | "focus" | "reduceMotion";

function ReadingSwitch({ field, children }: { field: SwitchKey; children: ReactNode }) {
  const { prefs, change } = useStudyPreferences();
  return (
    <label className="pref-switch">
      <span>{children}</span>
      <input type="checkbox" role="switch" checked={prefs[field]}
        onChange={event => change({ [field]: event.currentTarget.checked })} />
    </label>
  );
}

/** A small, fixed sample of each interface. The right-hand lesson is the live preview. */
function StyleSample({ style }: { style: StudyAppearance["style"] }) {
  return (
    <span className="pref-mini" data-sample={style} aria-hidden="true">
      <span className="pref-mini-nav"><i /><i /><i /><i /></span>
      <span className="pref-mini-text"><b>Aa</b><i /><i /></span>
      <span className="pref-mini-figure">
        <svg viewBox="0 0 70 70" fill="none" stroke="currentColor" strokeWidth="2.25">
          {style === "studio" && <>
            {[0, 60, 120].map(turn =>
              <ellipse key={turn} cx="35" cy="35" rx="29" ry="12" transform={"rotate(" + turn + " 35 35)"} />)}
            <circle cx="35" cy="35" r="4" fill="currentColor" />
          </>}
          {style === "folio" && <>
            <path d="M12 59 Q32 34 54 14 M24 45 Q24 11 58 10 Q59 41 24 45Z" />
            <path d="M38 31L38 19 M32 37L47 35 M45 23H54" />
          </>}
          {style === "grid" && <>
            <path d="M9 17V57H61 M14 48L25 34L35 41L56 16 M45 16H56V27" />
            {[ [14,48], [25,34], [35,41] ].map(([x,y]) =>
              <circle key={x} cx={x} cy={y} r="2.6" fill="currentColor" />)}
          </>}
        </svg>
      </span>
    </span>
  );
}

function DisplayControls() {
  const { prefs, change } = useStudyPreferences();
  return (
    <section className="personal-section pref-look" aria-labelledby="look-title" id="look">
      <h2 id="look-title"><PanelsTopLeft size={21} aria-hidden="true" />Appearance</h2>
      <fieldset>
        <legend className="sr-only">Interface style</legend>
        <div className="pref-styles">
          {styles.map(({ value, title, caption }) => (
            <label key={value} className="pref-choice">
              <input type="radio" name="interface-style" value={value} checked={prefs.style === value}
                aria-label={title} onChange={() => change({ style: value })} />
              <StyleSample style={value} />
              <span className="pref-choice-title">{title}<Check size={15} aria-hidden="true" /></span>
              <small>{caption}</small>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="pref-color">
        <legend>Color mode</legend>
        <div>
          {modes.map(({ value, icon: Icon, name }) => (
            <label key={value} className="pref-choice">
              <input type="radio" name="color-mode" value={value} checked={prefs.theme === value}
                onChange={() => change({ theme: value })} />
              <Icon size={16} aria-hidden="true" />{name}
            </label>
          ))}
        </div>
      </fieldset>
    </section>
  );
}

function LessonControls() {
  const { prefs, change } = useStudyPreferences();
  return (
    <section className="personal-section pref-lesson" aria-labelledby="layout-title" id="lessons">
      <h2 id="layout-title"><NotebookText size={21} aria-hidden="true" />Lesson layout</h2>
      <fieldset>
        <legend className="sr-only">Explanation layout</legend>
        <div className="pref-layouts">
          {layouts.map(({ value, icon: Icon, title, caption }) => (
            <label key={value} className="pref-choice">
              <input name="explanation-layout" type="radio" value={value} checked={prefs.layout === value}
                aria-label={title} onChange={() => change({ layout: value })} />
              <span className="pref-choice-title"><Icon size={17} aria-hidden="true"/>{title}<Check size={15} aria-hidden="true" /></span>
              <small>{caption}</small>
            </label>
          ))}
        </div>
      </fieldset>
      <ReadingSwitch field="large">Larger lesson text</ReadingSwitch>
      <ReadingSwitch field="focus">Hide the lesson outline on desktop</ReadingSwitch>
      <ReadingSwitch field="reduceMotion">Reduce motion</ReadingSwitch>
    </section>
  );
}

function LessonPreview() {
  const { prefs } = useStudyPreferences();
  const [far, setFar] = useState(true);
  const distance = far ? "0.8" : "0.2";
  const x = far ? 248 : 92;

  return (
    <aside className="pref-preview" aria-labelledby="preview-title">
      <div className="pref-proof-heading">
        <h2 id="preview-title">Live preview</h2>
        <Link href="/books/physics-david-sang-3e?lesson=phys-ch4-moments">
          Open lesson <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="pref-specimen">
        <div className="pref-specimen-heading">
          <span>Physics · Turning forces</span>
          {prefs.layout === "steps" && <span>1 / 3</span>}
        </div>
        <h3>Why is a door handle so far from the hinge?</h3>
        <p>The same push turns a door more easily when it acts farther from the hinge.</p>
        <figure>
          <svg viewBox="0 0 320 153" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M40 11V101M21 94H300" strokeDasharray="3 5" opacity=".28" />
            <path d="M40 88H300V103H40Z" fill="currentColor" stroke="none"/>
            <path d="M40 89H300V94H40Z" fill="var(--color-surface)" opacity=".25" stroke="none" />
            <circle cx="40" cy="95" r="11" fill="var(--color-surface)" strokeWidth="3"/>
            <circle cx="40" cy="95" r="4" fill="currentColor" />
            <path d={"M40 116V129M40 123H"+x+"M"+x+" 116V129"} />
            <g fill="currentColor" stroke="none" fontSize="13" textAnchor="middle" fontWeight="600">
              <text x="40" y="72">Hinge</text>
              <text x={(x + 40) / 2} y="144">{distance} m</text>
            </g>
            <g className="pref-force" transform={"translate(" + x + " 0)"} stroke="var(--blue)">
              <path d="M0 33V81M-8 73L0 81L8 73" strokeWidth="3" strokeLinecap="round" />
              <text x="0" y="23" fontSize="15" fontWeight="700" textAnchor="middle" fill="var(--blue)" stroke="none">10 N</text>
            </g>
          </svg>
          <figcaption>
            <div role="group" aria-label="Where to push">
              <button type="button" aria-pressed={!far} onClick={() => setFar(false)}>Near hinge</button>
              <button type="button" aria-pressed={far} onClick={() => setFar(true)}>At handle</button>
            </div>
            <output aria-live="polite">10 N × {distance} m = <b>{far ? 8 : 2} N m</b></output>
          </figcaption>
        </figure>
        {prefs.layout === "full" && <>
          <h4>Worked example</h4>
          <p>A push of 10 N at 0.8 m gives four times the turning effect of the same push at 0.2 m.</p>
          <h4>Try it</h4>
          <p>What moment does a 12 N push produce at 0.5 m?</p>
        </>}
      </div>
    </aside>
  );
}

export default function PersonalizePage() {
  const { saved, change } = useStudyPreferences();

  return (
    <AppShell>
      <div className="personalize">
        <header className="pref-head">
          <h1>Personalize</h1>
          <p role="status">
            {saved && <CheckCircle2 size={15} aria-hidden="true" />}
            {saved ? "Saved in this browser" : "Settings won’t be saved after reload."}
          </p>
        </header>
        <nav className="pref-jumps" aria-label="Personalize sections">
          <a href="#look">Appearance</a>
          <a href="#lessons">Lessons</a>
          <a href="#sound">Voice & sound</a>
        </nav>
        <div className="pref-columns">
          <DisplayControls />
          <LessonControls />
          <div className="pref-preview-wrap"><LessonPreview /></div>
          <section className="personal-section pref-audio" aria-labelledby="audio-title" id="sound">
            <h2 id="audio-title"><Headphones size={21} aria-hidden="true" />Voice & sound</h2>
            <StudyAudioSettings />
            <details className="pref-evidence">
              <summary>Does background sound help?</summary>
              <p>Try a question in silence, then a similar one with quiet sound. Turn it off if you find yourself rereading.</p>
              <p>
                <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11283987/" target="_blank" rel="noreferrer">A review of 13 studies</a>{" "}
                found a small benefit on short attention tasks for young people with ADHD symptoms. Twelve studies tested white noise and one tested pink noise. People without those symptoms did worse on average. This does not establish better grades or a treatment effect.{" "}
                <a href="https://pubmed.ncbi.nlm.nih.gov/37152835/" target="_blank" rel="noreferrer">A study of background music</a>{" "}
                found lyrics could distract readers. Neither tested Cryonex.
              </p>
            </details>
          </section>
        </div>
        <footer>
          <button type="button" onClick={() => change(defaultStudyAppearance)}>
            <RotateCcw size={15} aria-hidden="true" /> Reset display & layout
          </button>
          <p>Keeps your audio choices and study progress.</p>
        </footer>
      </div>
    </AppShell>
  );
}
