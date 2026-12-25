"use client";

import { useId, useState, type CSSProperties } from "react";
import { ArrowRight, BookOpen, ChevronDown, ExternalLink, Lightbulb, PencilLine, SlidersHorizontal } from "lucide-react";
import { subjectInk } from "@/components/ui/StudyMark";
import type { GuidedLesson } from "@/lib/data/g9-british-sem1/guided-lessons";
import { SYLLABUS_BY_SUBJECT } from "@/lib/data/g9-british-sem1/syllabus-catalog";
import type { StudyObjective } from "@/lib/types/cryonex";
import { FirstLook } from "./FirstLook";
import { PhysicsWorkedFigure } from "./PhysicsWorkedFigure";
import LessonDiagram from "./LessonDiagram";

export default function GuidedLessonView({ objective, guide, onNotes }: {
  objective: StudyObjective;
  guide: GuidedLesson;
  onNotes?: () => void;
}) {
  const [attempt, setAttempt] = useState("");
  const [revealed, setRevealed] = useState(false);
  const field = useId();
  const syllabus = SYLLABUS_BY_SUBJECT[objective.subjectCode];
  const palette = subjectInk(objective.subjectCode);

  return (
    <section className="guided-lesson" style={{
      "--lesson-paper": palette.backgroundColor,
      "--lesson-ink": palette.color,
    } as CSSProperties}>
      <div className="guide-source">
        <a href={`${syllabus.localPath}#page=${guide.page}`} target="_blank" rel="noreferrer">
          Cambridge {syllabus.syllabusCode} · 2026 · p. {guide.page}
          <ExternalLink size={14} aria-hidden="true" />
        </a>
        <p>{guide.scope}</p>
      </div>

      <div className="guide-problem">
        <h3>{guide.title}</h3>
        <p>{guide.problem}</p>
      </div>
      <div className="guide-tools lesson-extras">
        <details>
          <summary><SlidersHorizontal size={17} aria-hidden="true" />Explore the diagram</summary>
          <p className="mb-3">{guide.explore}</p>
          <LessonDiagram objectiveId={objective.id} />
        </details>
        <details>
          <summary><BookOpen size={17} aria-hidden="true" />Start with a simpler example</summary>
          <FirstLook id={objective.id} rtl={false} />
        </details>
      </div>

      <ol className="guide-steps">
        {guide.steps.map(([title, explanation, result], index) => (
          <li key={title}>
            <span aria-hidden="true">{index + 1}</span>
            <div>
              <h4>{title}</h4>
              <p>{explanation}</p>
              {objective.subjectCode === "physics_0625" && <PhysicsWorkedFigure id={objective.id} step={index}/>}
              <p className="guide-result">{result}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="guide-practice">
        <h4><PencilLine size={20} aria-hidden="true" />Try a new problem</h4>
        <label htmlFor={field}>{guide.task}</label>
        <textarea id={field} rows={3} placeholder="Write your reasoning here…" value={attempt}
          onChange={(event) => { setAttempt(event.target.value); setRevealed(false); }} />
        <details>
          <summary><Lightbulb size={16} aria-hidden="true" />Hint<ChevronDown size={15} aria-hidden="true" /></summary>
          <p>{guide.hint}</p>
        </details>
        <button type="button" className="cx-action" disabled={!attempt.trim()} aria-expanded={revealed}
          onClick={() => setRevealed(!revealed)}>
          {revealed ? "Hide solution" : "Compare my answer"}
        </button>
        <div aria-live="polite">
          {revealed && (
            <fieldset>
              <legend>Worked solution</legend>
              <p>{guide.solution}</p>
              {guide.checks.map(check => (
                <label key={check}><input type="checkbox" />{check}</label>
              ))}
            </fieldset>
          )}
        </div>
      </div>
      {onNotes && (
        <div className="mt-5 flex justify-end">
          <button type="button" className="cx-action" onClick={onNotes}>
            {objective.subjectCode === "physics_0625" ? "Explore the physics walkthrough" : "Study the chapter notes"}
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
