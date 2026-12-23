"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown } from "lucide-react";
import { MathText } from "@/components/math/MathText";
import { subjectInk } from "@/components/ui/StudyMark";
import { BASICS } from "@/lib/data/g9-british-sem1/basics";
import type { StudyObjective } from "@/lib/types/cryonex";
import { FirstLook } from "./FirstLook";

export default function LessonBasics({ objective, onNotes }: {
  objective: StudyObjective;
  onNotes?: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [covered, setCovered] = useState(false);
  const start = useRef<HTMLDivElement>(null);
  const ideas = BASICS[objective.id];
  const last = index === ideas.length;
  const palette = subjectInk(objective.subjectCode);
  const lang = objective.id.startsWith("urdu-") ? "ur" : objective.rtl ? "ar" : "en";
  const [exampleLabel, recallLabel, revealLabel, hideNotes, showNotes] = lang === "ur" ? ["مثال", "سوچ کر جواب دیں", "جواب دیکھیں", "نوٹس چھپائیں", "نوٹس دکھائیں"]
    : lang === "ar" ? ["مثال", "فكّر وأجب", "اعرض الإجابة", "أخفِ الشرح", "أظهر الشرح"]
    : ["Example", "Try from memory", "Show answer", "Hide notes", "Show notes"];

  function move(next: number) {
    setCovered(false);
    setIndex(next);
    start.current?.focus({ preventScroll: true });
    start.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="lesson-basics" style={{
      "--lesson-paper": palette.backgroundColor,
      "--lesson-ink": palette.color,
    } as CSSProperties}>
      {onNotes && (
        <div ref={start} tabIndex={-1} className="idea-nav" role="group" aria-label="Lesson progress">
          <label>
            {last ? "Your turn" : `Idea ${index + 1} of ${ideas.length}`}
            <ChevronDown size={16} aria-hidden="true" />
            <select aria-label="Jump to an idea" value={index} onChange={e => move(Number(e.target.value))}>
              {ideas.map(([title], i) => <option key={title} value={i}>{i + 1}. {title}</option>)}
              <option value={ideas.length}>Your turn</option>
            </select>
          </label>
          <div aria-hidden="true">
            {ideas.map(([title], i) => <span key={title} data-active={i <= index} />)}
          </div>
        </div>
      )}
      <div aria-live={onNotes ? "polite" : "off"}>
        {ideas.map(([title, explanation, example, question, answer, page], i) =>
          onNotes && i !== index ? null : (
            <section key={title} className="first-look basic-idea" lang={lang} dir={objective.rtl ? "rtl" : "ltr"}>
              <h3>{title}</h3>
              <div hidden={Boolean(onNotes) && covered}>
                <p><MathText text={explanation} /></p>
                <div className="example-strip">
                  <strong>{exampleLabel}</strong>
                  <p>{example}</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <strong>{recallLabel}</strong>
                {onNotes && <button type="button" aria-expanded={!covered}
                  className="text-sm font-medium underline underline-offset-4"
                  onClick={() => setCovered(!covered)}>
                  {covered ? showNotes : hideNotes}
                </button>}
              </div>
              <p>{question}</p>
              <details className="idea-answer">
                <summary>{revealLabel}</summary>
                <p className="comparison">{answer}</p>
              </details>
              {page && (
                <p className="idea-source">
                  <BookOpen size={15} aria-hidden="true" />
                  {objective.subjectCode === "biology_0610" ? "Jones & Jones, 4th ed." : "Harwood, Millington & Lodge, 5th ed."} · p. {page}
                </p>
              )}
            </section>
          )
        )}
      </div>
      <div className={onNotes ? undefined : "basic-practice"} hidden={Boolean(onNotes) && !last}>
        <FirstLook id={objective.id} rtl={Boolean(objective.rtl)} />
      </div>
      {onNotes && (
        <div className="walk-footer">
          {index > 0 && <button type="button" onClick={() => move(index - 1)}>
            <ArrowLeft size={17} aria-hidden="true" /> Back
          </button>}
          <button type="button" className="cx-action" onClick={() => last ? onNotes() : move(index + 1)}>
            {last ? "Chapter notes" : index === ideas.length - 1 ? "Try it yourself" : "Next idea"}
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
