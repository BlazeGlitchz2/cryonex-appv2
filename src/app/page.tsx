"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, GraduationCap, RotateCcw } from "lucide-react";
import { FocusAudioButton } from "@/components/study/StudyAudio";
import { SettingsButton } from "@/components/ui/AppearanceSettings";
import { SubjectPlate, Wordmark, subjectInk } from "@/components/ui/StudyMark";
import type { SubjectCode } from "@/lib/types/cryonex";

const featured: { code: SubjectCode; label: string; topic: string; href: string }[] = [
  { code: "physics_0625", label: "Physics", topic: "Turning forces", href: "/books/physics-david-sang-3e" },
  { code: "math_0580", label: "Mathematics", topic: "Parallel lines and angles", href: "/books/math-core-extended" },
  { code: "english_0500", label: "English", topic: "Reading between the lines", href: "/books/eng-0500-bundle" },
];

function BalanceLab() {
  const [distance, setDistance] = useState(1);
  const [tried, setTried] = useState(false);
  const balanced = distance === 3;
  const status = balanced ? "Balanced!" : distance < 3 ? "Left side tips" : "Right side tips";
  const turn = balanced ? 0 : distance < 3 ? -8 : 8;
  const x = 262 + distance * 47;

  return (
    <section className="balance-lab" id="active-recall" aria-labelledby="balance-heading">
      <div className="flex items-center justify-between gap-2">
        <h2 id="balance-heading">Can you balance the beam?</h2>
        <button type="button" aria-label="Reset the beam" onClick={() => { setDistance(1); setTried(false); }}>
          <RotateCcw size={18} aria-hidden="true" />
        </button>
      </div>
      <svg className="lever" viewBox="0 0 524 234" role="img"
        aria-label={`6 newtons at 2 metres on the left. 4 newtons at ${distance} metres on the right. ${status}.`}>
        <path d="M22 198H500" stroke="#859cc6" strokeWidth="1.4" />
        <path d="M210 198 253 122H271L314 198Z" fill="#1d4fba" />
        <path d="M210 198 254 119H262L228 198Z" fill="#113783" />
        <path d="M36 120H488" stroke="currentColor" strokeDasharray="4 8" opacity=".4" />
        <g className="beam" style={{ transform: `rotate(${turn}deg)` }}>
          <rect x="39" y="111" width="446" height="18" rx="6" fill="var(--beam, #102444)"/>
          <path d="M45 114H479" stroke="#4d6383" strokeWidth="3"/>
          {Array.from({ length: 17 }, (_, i) =>
            <path key={i} d={`M${74+i*23.5} 112v${i%2?4:9}`} stroke="white" strokeWidth="1.7" />)}
          <rect x="132" y="39" width="72" height="72" rx="9" fill="#2556cb" />
          <rect x="132" y="39" width="72" height="59" rx="9" fill="#3167ea" />
          <rect x={x - 30} y="55" width="60" height="56" rx="9" fill="#cd8409" />
          <rect x={x - 30} y="55" width="60" height="46" rx="9" fill="#ffbc38" />
          <g textAnchor="middle" fontWeight="700" fontSize="21">
            <text x="168" y="78" fill="white">6 N</text>
            <text x={x} y="86">4 N</text>
            <text x="168" y="156" fill="currentColor">2 m</text>
            <text x={x} y="156" fill="currentColor">{distance} m</text>
          </g>
          <circle cx="262" cy="120" r="10" fill="#e4eeff" stroke="#122443" strokeWidth="5" />
        </g>
        <text x="262" y="220" fontSize="16" textAnchor="middle" fill="currentColor">Pivot</text>
      </svg>
      <div className="range-group">
        <label htmlFor="balance-distance">Move the yellow weight</label>
        <output htmlFor="balance-distance">{distance} m</output>
        <input id="balance-distance" type="range" min={1} max={4} step={1} value={distance}
          aria-valuetext={`${distance} metres from the pivot`}
          onChange={(e) => { setTried(true); setDistance(Number(e.currentTarget.value)); }} />
      </div>
      <p className="lab-result" role="status">
        {tried ? <><b>{status}.</b> {balanced ? "6 × 2 and 4 × 3 both give 12 N m." :
          distance < 3 ? "Move the lighter weight farther from the pivot." : "Move the lighter weight one notch closer."}</> :
          <>The farther a weight sits from the pivot, the more it turns the beam.</>}
      </p>
    </section>
  );
}

function PracticePreview() {
  const [work, write] = useState("");
  const [compare, show] = useState(false);
  return (
    <section className="home-practice">
      <div>
        <h2>Try one without notes.</h2>
        <p>A 1,200 kg car accelerates at 2.5 m/s² against 400 N of resistance. How much force does the engine need to provide?</p>
        <details>
          <summary>Give me a hint</summary>
          First calculate the force left over after resistance. That’s mass × acceleration.
        </details>
      </div>
      <div>
        <label htmlFor="preview-work">Your working</label>
        <textarea id="preview-work" value={work} onChange={(e) => { write(e.currentTarget.value); show(false); }} placeholder="Start with what you know…" />
        {!compare && <button className="cx-action" disabled={!work.trim()} onClick={() => show(true)}>Compare with the solution</button>}
        {compare && <div role="status">
          <p>1. The car needs 1,200 × 2.5 = 3,000 N of net force.</p>
          <p>2. Resistance takes away 400 N, so the engine must supply <b>3,400 N</b>.</p>
          <Link href="/arena">Practise another question</Link>
        </div>}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="cx-home">
      <nav aria-label="Primary">
        <Link href="/"><Wordmark /></Link>
        <div className="home-navlinks">
          <a href="#school-sync">Subjects</a>
          <Link href="/schedule">Schedule</Link>
          <Link href="/personalize">Personalize</Link>
          <Link href="/onboarding">School setup</Link>
        </div>
        <div className="home-tools"><FocusAudioButton /><SettingsButton /><Link href="/dashboard" className="cx-action">My study plan <ArrowUpRight size={17} /></Link></div>
      </nav>
      <main>
        <section className="home-hero">
          <div>
            <p className="class-line"><GraduationCap size={21} /> Al-Hussan · Grade 9 · Semester 1</p>
            <h1>One idea<br />at a time.</h1>
            <p>Pick a topic from your school list. See how it works, try an example, then answer from memory.</p>
            <p className="mt-2 text-xs text-ink-muted">Demo mode · progress stays in this browser; account sync and legacy imports are unavailable.</p>
            <div className="home-actions">
              <Link href="/books" className="cx-action">Choose a subject <ArrowRight size={18} /></Link>
              <Link href="/physics/worksheets">Open the physics notebook <ArrowRight size={17} /></Link>
              <Link href="/physics/resources">Physics video & slides <ArrowRight size={17} /></Link>
              <Link href="/onboarding">Set up my class</Link>
            </div>
          </div>
          <BalanceLab />
        </section>
        <section id="school-sync">
          <div className="section-line">
            <h2>Start with a lesson</h2>
            <Link href="/books">All 12 subjects <ArrowRight size={16} /></Link>
          </div>
          <div className="home-books">
            {featured.map((subject) => (
              <Link key={subject.code} href={subject.href} style={subjectInk(subject.code)}>
                <SubjectPlate code={subject.code} />
                <div><h3>{subject.label}</h3><p>{subject.topic}</p></div>
                <ArrowUpRight size={19} />
              </Link>
            ))}
          </div>
        </section>
        <PracticePreview />
      </main>
      <footer>
        <Wordmark />
        <Link href="/dashboard">My study plan</Link><Link href="/personalize">Personalize</Link><Link href="/sync">Class updates</Link><Link href="/onboarding">School setup</Link>
      </footer>
    </div>
  );
}
