"use client";

import { useId, useState } from "react";
import { CornerDownLeft } from "lucide-react";
import { FIRST_STEPS } from "@/lib/data/g9-british-sem1/first-steps";

export function FirstLook({ id, rtl }: { id: string; rtl: boolean }) {
  const field = useId();
  const [attempt, write] = useState("");
  const [shown, reveal] = useState(false);
  const item = FIRST_STEPS[id];
  if (!item) return null;
  const urdu = id.startsWith("urdu-");
  const labels = urdu ? ["مثال", "آپ کی باری", "اپنا جواب لکھیں", "جواب ملائیں", "نمونہ جواب", "دوبارہ کوشش کریں"]
    : rtl ? ["مثال", "جرّب بنفسك", "اكتب إجابتك", "قارن إجابتك", "إجابة مقترحة", "حاول مرة أخرى"]
    : ["For example", "Your turn", "Write your guess", "Compare", "One way to answer", "Try again"];

  return (
    <section dir={rtl ? "rtl" : "ltr"} lang={urdu ? "ur" : rtl ? "ar" : "en"} className="first-look">
      <h3>{item.title}</h3>
      <p>{item.idea}</p>
      <div className="example-strip">
        <strong>{labels[0]}</strong>
        <p>{item.example}</p>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); if (attempt.trim()) reveal(true); }}>
        <label htmlFor={field}><strong>{labels[1]}</strong>{item.prompt}</label>
        <div className="answer-line">
          <input id={field} placeholder={labels[2]} autoComplete="off" value={attempt}
            onChange={(e) => { write(e.target.value); reveal(false); }} />
          {shown ? (
            <button type="button" onClick={() => {
              write(""); reveal(false); document.getElementById(field)?.focus();
            }}>{labels[5]}</button>
          ) : (
            <button type="submit" disabled={!attempt.trim()}>
              {labels[3]}<CornerDownLeft aria-hidden="true" size={15} />
            </button>
          )}
        </div>
        <div aria-live="polite">
          {shown && <p className="comparison"><strong>{labels[4]}</strong>{item.compare}</p>}
        </div>
      </form>
    </section>
  );
}
