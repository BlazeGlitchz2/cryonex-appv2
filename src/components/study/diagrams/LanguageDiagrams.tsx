"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Eye, EyeOff } from "lucide-react";
import { BOOK_WALKTHROUGHS } from "@/lib/data/g9-british-sem1/book-walkthroughs";
import { cn } from "@/lib/utils";

/* 1. fr-verbs-partitifs: Partitive vs Negation & Preference */
export function FrenchPartitiveDiagram() {
  const [mode, setMode] = useState<"aff" | "neg" | "pref">("neg");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">
          French Partitive Switcher (du / de la / des → de)
        </p>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          {(
            [
              { id: "aff", label: "Affirmative" },
              { id: "neg", label: "Negative (ne...pas)" },
              { id: "pref", label: "Preference Verb" },
            ] as const
          ).map((t) => (
            <button key={t.id} type="button" onClick={() => setMode(t.id)} className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", mode === t.id ? "bg-ink text-surface" : "text-ink-muted")}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={mode}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "rounded-[16px] border p-4 text-xs",
          mode === "aff" ? "border-english-border bg-english-bg/55" : mode === "neg" ? "border-status-fail/20 bg-status-fail-bg/50" : "border-physics-border bg-physics-bg/55",
        )}
      >
        {mode === "aff" ? (
          <p className="text-sm font-semibold text-ink">Je bois <u>de l&apos;</u>eau et je mange <u>du</u> pain / <u>des</u> fruits.</p>
        ) : mode === "neg" ? (
          <p className="text-sm font-semibold text-ink">Je ne bois pas <u>d&apos;</u>eau et je ne mange pas <u>de</u> pain. (Collapses to de/d&apos;!)</p>
        ) : (
          <p className="text-sm font-semibold text-ink">Je n&apos;aime pas <u>le</u> café. (aimer/détester ALWAYS keep le/la/les!)</p>
        )}
      </motion.div>
    </div>
  );
}

/* 2. fr-aliments-corps: Avoir mal à Contraction Lab */
export function FrenchBodyPainDiagram() {
  const [idx, setIdx] = useState(0);
  const parts = [
    { part: "le dos (masc)", result: "J'ai mal au dos", rule: "à + le → au" },
    { part: "la tête (fém)", result: "J'ai mal à la tête", rule: "à + la → à la" },
    { part: "l'estomac (voyelle)", result: "J'ai mal à l'estomac", rule: "à + l' → à l'" },
    { part: "les yeux (pluriel)", result: "J'ai mal aux yeux", rule: "à + les → aux" },
  ];
  const cur = parts[idx];

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">Interactive Avoir mal à + Body Contraction Lab</p>
      <div className="flex flex-wrap gap-1.5">
        {parts.map((p, i) => (
          <button key={p.part} type="button" onClick={() => setIdx(i)} className={cn("rounded-full border px-3 py-1 text-xs font-medium", idx === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink")}>
            {p.part}
          </button>
        ))}
      </div>
      <motion.div key={idx} initial={{ opacity: 0, x: 4 }} animate={{ opacity: 1, x: 0 }} className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-physics-border bg-physics-bg/50 px-4 py-3 text-sm font-semibold text-ink">
        <span>{cur.result}</span>
        <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-xs text-ink-muted">{cur.rule}</span>
      </motion.div>
    </div>
  );
}

/* 3. fr-demonstratifs: ce / cet / cette / ces Matcher */
export function FrenchDemonstrativesDiagram() {
  const [idx, setIdx] = useState(1);
  const items = [
    { noun: "repas (m.s consonant)", form: "ce repas", reason: "Masculine singular starting with consonant → ce" },
    { noun: "ananas (m.s vowel)", form: "cet ananas", reason: "Masculine singular starting with vowel/silent h → cet" },
    { noun: "orange (f.s vowel)", form: "cette orange", reason: "FEMININE singular ALWAYS uses cette (even before vowel!)" },
    { noun: "légumes (plural)", form: "ces légumes", reason: "ALL plural nouns use ces" },
  ];
  const cur = items[idx];

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">Interactive Demonstrative Adjective Matcher (ce / cet / cette / ces)</p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((it, i) => (
          <button key={it.noun} type="button" onClick={() => setIdx(i)} className={cn("rounded-full border px-3 py-1 text-xs font-medium", idx === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink")}>
            {it.noun}
          </button>
        ))}
      </div>
      <motion.div key={idx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-[14px] border border-math-border bg-math-bg/50 p-3.5 text-xs">
        <p className="text-sm font-bold text-ink">{cur.form}</p>
        <p className="mt-1 text-ink-muted">{cur.reason}</p>
      </motion.div>
    </div>
  );
}

/* 4. fr-writing-repas: 4-Prompt Study List Meals Builder */
export function FrenchWritingMealsDiagram() {
  const [qIdx, setQIdx] = useState(0);
  const prompts = [
    { q: "1. Petit-déj / déjeuner / dîner ?", model: "Au petit-déjeuner, je prends du pain grillé ; à midi je mange du poulet avec du riz." },
    { q: "2. Boissons pendant les repas ?", model: "Pendant mes repas, je bois toujours de l'eau minérale et parfois du jus d'orange." },
    { q: "3. Manger entre les repas ?", model: "Je ne mange pas de gâteaux entre les repas, mais je prends une pomme à 16h." },
    { q: "4. Êtes-vous en forme ?", model: "Oui, je suis en pleine forme parce que je mange équilibré et je fais du sport !" },
  ];
  const cur = prompts[qIdx];

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">Study List 4-Question Writing Checklist (AH-AC-FM-081)</p>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {prompts.map((p, i) => (
          <button key={p.q} type="button" onClick={() => setQIdx(i)} className={cn("rounded-[12px] border px-3 py-2 text-left text-xs font-medium transition", qIdx === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink")}>
            {p.q}
          </button>
        ))}
      </div>
      <motion.div key={qIdx} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="rounded-[14px] border border-english-border bg-english-bg/60 p-3.5 text-xs">
        <p className="font-semibold text-status-pass">Model High-Band Sentence</p>
        <p className="mt-1 text-sm font-medium text-ink">{cur.model}</p>
      </motion.div>
    </div>
  );
}

/* 5. urdu-tafheem: Animated 3-Step Tafheem Flow */
export function UrduTafheemDiagram() {
  const [step, setStep] = useState(0);
  const steps = [
    { title: "1. سوال غور سے پڑھیں", note: "سوال میں پوچھا گیا اصل نکتہ اور نمبر دیکھیں (2 نمبر = 2 نکات)۔" },
    { title: "2. عبارت میں نشان زد کریں", note: "ان دیکھی عبارت سے متعلقہ جملہ تلاش کریں لیکن پورا پیراگراف نقل نہ کریں۔" },
    { title: "3. اپنے مختصر الفاظ میں لکھیں", note: "مفہوم کو سادہ اور واضح اردو جملے میں تحریر کریں۔" },
  ];

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">Tafheem (تفہیم) 3-Step Method</p>
      <div dir="rtl" className="grid gap-2 sm:grid-cols-3 text-xs">
        {steps.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setStep(i)}
            className={cn(
              "rounded-[14px] border p-3 text-right transition",
              step === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink",
            )}
          >
            <p className="font-semibold">{s.title}</p>
            <p className={cn("mt-1.5 text-[11px] leading-relaxed", step === i ? "text-surface/85" : "text-ink-muted")}>{s.note}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

/* 6. urdu-mazmoon: Urdu Essay Blueprint & Linkers */
export function UrduEssayDiagram() {
  const [linkerIdx, setLinkerIdx] = useState(0);
  const linkers = [
    { word: "مزید برآں", use: "کسی نئی دلیل کا اضافہ کرنے کے لیے (Furthermore)۔" },
    { word: "اس کے برعکس", use: "مخالف پہلو یا موازنہ دکھانے کے لیے (On the contrary)۔" },
    { word: "چنانچہ / آخر کار", use: "نتیجہ اور اختتامی خلاصہ بیان کرنے کے لیے (Therefore / Finally)۔" },
  ];
  const cur = linkers[linkerIdx];

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">Urdu Essay (مضمون نگاری) Linkers &amp; 3-Part Structure</p>
      <div dir="rtl" className="flex flex-wrap gap-1.5">
        {linkers.map((l, i) => (
          <button key={l.word} type="button" onClick={() => setLinkerIdx(i)} className={cn("rounded-full border px-3 py-1 text-xs font-semibold", linkerIdx === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink")}>
            {l.word}
          </button>
        ))}
      </div>
      <div dir="rtl" className="rounded-[14px] border border-science-border bg-science-bg/55 p-3.5 text-right text-xs text-ink">
        <strong>{cur.word}:</strong> {cur.use}
      </div>
    </div>
  );
}

/* 7. ar-reading-salman: Interactive 3-Pillar Exam Checklist & Actual «دين الكريم» 5-Verse Memorizer */
export function ArabicSalmanChecklistDiagram() {
  const versesData = BOOK_WALKTHROUGHS["ar-reading-salman"]?.memorizeVerses ?? [];
  const [activeIdx, setActiveIdx] = useState(0);
  const [hiddenVerse, setHiddenVerse] = useState(false);
  const [memorized, setMemorized] = useState<boolean[]>([true, true, false, false, false]);
  const doneCount = memorized.filter(Boolean).length;
  const activeVerse = versesData[activeIdx];

  return (
    <div className="space-y-3">
      <div dir="rtl" className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">
          أركان الدرس في الاختبار وحفظ 5 أبيات من «دين الكريم»
        </p>
        <span className="rounded-full bg-status-pass-bg px-2.5 py-0.5 font-mono text-xs font-semibold text-status-pass">
          {doneCount} / 5 أبيات محفوظة
        </span>
      </div>

      <div dir="rtl" className="grid gap-2 sm:grid-cols-3 text-xs">
        <div className="rounded-[14px] border border-black/[0.08] bg-surface p-3">
          <p className="font-semibold text-ink">1. الملك سلمان (ص 122–132)</p>
          <p className="mt-1 text-ink-muted">ملك الحزم والعزم: الإنجازات، إمارة الرياض، والإغاثة.</p>
        </div>
        <div className="rounded-[14px] border border-black/[0.08] bg-surface p-3">
          <p className="font-semibold text-ink">2. نص خارجي (Unseen)</p>
          <p className="mt-1 text-ink-muted">الفهم والاستيعاب واستخراج المرادفات من السياق.</p>
        </div>
        <div className="rounded-[14px] border border-physics-border bg-physics-bg/50 p-3">
          <p className="font-semibold text-ink">3. قصيدة: دين الكريم</p>
          <p className="mt-1 text-ink-muted">للمقنع الكندي — حفظ أول 5 أبيات + المفردات والأسئلة.</p>
        </div>
      </div>

      <div dir="rtl" className="space-y-2.5 border-t border-black/[0.07] pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {versesData.map((v, idx) => {
              const isSelected = activeIdx === idx;
              const isDone = memorized[idx];
              return (
                <button
                  key={v.line}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setHiddenVerse(false);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition",
                    isSelected
                      ? "border-ink bg-ink text-surface"
                      : isDone
                        ? "border-status-pass/30 bg-status-pass-bg text-status-pass"
                        : "border-black/[0.08] bg-surface text-ink-muted hover:text-ink",
                  )}
                >
                  {isDone ? <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> : null}
                  البيت {v.line}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setHiddenVerse((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] bg-surface px-3 py-1 text-xs font-medium text-ink transition hover:border-ink"
          >
            {hiddenVerse ? (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                إظهار البيت
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                إخفاء البيت لاختبار الحفظ
              </>
            )}
          </button>
        </div>

        {activeVerse ? (
          <motion.div
            key={`${activeVerse.line}-${hiddenVerse ? "hide" : "show"}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[16px] border border-physics-border bg-physics-bg/40 p-4 text-right"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold text-ink-muted">
                البيت {activeVerse.line} من 5 — دين الكريم
              </span>
              <button
                type="button"
                onClick={() =>
                  setMemorized((prev) =>
                    prev.map((val, idx) => (idx === activeIdx ? !val : val)),
                  )
                }
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition",
                  memorized[activeIdx]
                    ? "border-status-pass/35 bg-status-pass-bg text-status-pass"
                    : "border-black/[0.1] bg-surface text-ink",
                )}
              >
                {memorized[activeIdx] ? "تم الحفظ ✓" : "تحديد كمحفوظ"}
              </button>
            </div>

            <div
              className={cn(
                "mt-3 flex flex-col gap-1.5 font-arabic text-base font-semibold leading-loose text-ink sm:flex-row sm:items-center sm:justify-between sm:text-lg transition",
                hiddenVerse && "select-none blur-sm",
              )}
              aria-hidden={hiddenVerse}
            >
              <span>{activeVerse.hemistich1}</span>
              <span className="hidden text-ink-subtle sm:inline">•••</span>
              <span>{activeVerse.hemistich2}</span>
            </div>

            {hiddenVerse ? (
              <p className="mt-2 text-xs font-medium text-ink-muted">
                سمّع البيت غيباً بصوتك أو كتابةً، ثم اضغط «إظهار البيت» لمطابقة التشكيل والهمزات.
              </p>
            ) : null}

            <p className="mt-3 border-t border-black/[0.06] pt-2.5 text-xs leading-relaxed text-ink-muted">
              <strong className="text-ink">المفردات:</strong> {activeVerse.vocab}
            </p>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}

/* 8. ar-hal-tamyeez: Interactive «كيف؟» vs «إزالة الإبهام» Classifier */
export function ArabicHalTamyeezDiagram() {
  const [kind, setKind] = useState<"hal" | "tamyeez">("hal");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">Interactive «الحال» (ص 72–78) vs «التمييز» (ص 170–175)</p>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          <button type="button" onClick={() => setKind("hal")} className={cn("rounded-full px-3 py-1 text-xs font-medium", kind === "hal" ? "bg-ink text-surface" : "text-ink-muted")}>
            الحال (كيف؟)
          </button>
          <button type="button" onClick={() => setKind("tamyeez")} className={cn("rounded-full px-3 py-1 text-xs font-medium", kind === "tamyeez" ? "bg-ink text-surface" : "text-ink-muted")}>
            التمييز (إزالة إبهام)
          </button>
        </div>
      </div>

      <motion.div
        key={kind}
        dir="rtl"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn("rounded-[16px] border p-4 text-right text-xs", kind === "hal" ? "border-physics-border bg-physics-bg/50" : "border-english-border bg-english-bg/55")}
      >
        {kind === "hal" ? (
          <>
            <p className="text-sm font-bold text-ink">«أقبل المتفوّقُ <u>مبتسماً</u>»</p>
            <p className="mt-1.5 text-ink-muted">يجيب عن سؤال: <strong>كيف أقبل؟</strong> ← صاحب الحال معرفة (المتفوّق) ← «مبتسماً» حال نكرة منصوبة بالفتحة.</p>
          </>
        ) : (
          <>
            <p className="text-sm font-bold text-ink">«ازداد الطالبُ <u>علماً</u>» / «اشتريت عشرين <u>كتاباً</u>»</p>
            <p className="mt-1.5 text-ink-muted">يرفع الإبهام عن نسبة (ازداد) أو عدد (11–99) ← تمييز مفرد منصوب بالفتحة الظاهرة.</p>
          </>
        )}
      </motion.div>
    </div>
  );
}

/* 9. ar-shart-tafdeel: Conditional & Superlative Pillars */
export function ArabicShartTafdeelDiagram() {
  const [styleMode, setStyleMode] = useState<"shart" | "tafdeel">("shart");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">أركان الشرط (ص 167–169) والتفضيل (ص 251–254)</p>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          <button type="button" onClick={() => setStyleMode("shart")} className={cn("rounded-full px-3 py-1 text-xs font-medium", styleMode === "shart" ? "bg-ink text-surface" : "text-ink-muted")}>
            أسلوب الشرط
          </button>
          <button type="button" onClick={() => setStyleMode("tafdeel")} className={cn("rounded-full px-3 py-1 text-xs font-medium", styleMode === "tafdeel" ? "bg-ink text-surface" : "text-ink-muted")}>
            أسلوب التفضيل
          </button>
        </div>
      </div>

      <div dir="rtl" className="grid gap-2 sm:grid-cols-3 text-center text-xs">
        {(styleMode === "shart"
          ? [
              { label: "1. أداة الشرط", val: "مَنْ / إنْ" },
              { label: "2. فعل الشرط (مجزوم)", val: "يَسْعَ (حذف حرف العلة)" },
              { label: "3. جواب الشرط (مجزوم)", val: "يَنَلْ (السكون)" },
            ]
          : [
              { label: "1. المفضَّل", val: "العلمُ" },
              { label: "2. اسم التفضيل (أفعل)", val: "أنفعُ" },
              { label: "3. المفضَّل عليه", val: "من الجهلِ" },
            ]
        ).map((cell) => (
          <motion.div key={cell.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-[14px] border border-black/[0.08] bg-surface p-3">
            <p className="font-semibold text-ink-muted">{cell.label}</p>
            <p className="mt-1 text-sm font-bold text-ink">{cell.val}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* 10. ar-alif-layyinah: Interactive Non-Trilateral Verb Classifier */
export function ArabicAlifDecisionDiagram() {
  const [verbIdx, setVerbIdx] = useState(0);
  const verbs = [
    { word: "استدعى", hasYa: false, rule: "غير ثلاثي (6 حروف) لم تسبقه ياء ← مقصورة (ى)" },
    { word: "أحيا", hasYa: true, rule: "غير ثلاثي (4 حروف) سبقته ياء ← قائمة (ا) لمنع توالي ياءين" },
    { word: "اهتدى", hasYa: false, rule: "غير ثلاثي (5 حروف) لم تسبقه ياء ← مقصورة (ى)" },
    { word: "استحيا", hasYa: true, rule: "غير ثلاثي (6 حروف) سبقته ياء ← قائمة (ا)" },
  ];
  const cur = verbs[verbIdx];

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">
        مصنّف الألف اللينة في الأفعال غير الثلاثية (ص 153–158)
      </p>
      <div dir="rtl" className="flex flex-wrap gap-1.5">
        {verbs.map((v, i) => (
          <button key={v.word} type="button" onClick={() => setVerbIdx(i)} className={cn("rounded-full border px-3 py-1 text-xs font-semibold", verbIdx === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink")}>
            {v.word}
          </button>
        ))}
      </div>
      <motion.div
        key={verbIdx}
        dir="rtl"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn("rounded-[14px] border p-3.5 text-right text-xs", cur.hasYa ? "border-physics-border bg-physics-bg/60" : "border-status-pass/25 bg-status-pass-bg/60")}
      >
        <p className="text-sm font-bold text-ink">{cur.word}</p>
        <p className="mt-1 text-ink-muted">{cur.rule}</p>
      </motion.div>
    </div>
  );
}

/* 11. ar-tabeer: Short Story / Dialogue / Article Elements Architect */
export function ArabicTabeerArchitectDiagram() {
  const [genre, setGenre] = useState<"story" | "dialogue" | "essay">("story");
  const details = {
    story: { title: "القصة القصيرة (150–200 كلمة)", items: ["الشخصيات", "الزمان والمكان", "تسلسل الأحداث", "العقدة (المشكلة)", "الحل النهائي"] },
    dialogue: { title: "الحوار المنظم (150–200 كلمة)", items: ["تمهيد قصير للمشهد", "تحديد أطراف الحوار", "علامات الترقيم (: ، ؟ !)", "خاتمة متفقة أو فكرة ختامية"] },
    essay: { title: "المقال المتكامل (150–200 كلمة)", items: ["عنوان واضح", "مقدمة مشوّقة", "عرض بأدلة وشواهد", "خاتمة موجزة تلخص الرأي"] },
  }[genre];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">العناصر الفنية للتعبير الكتابي (150–200 كلمة)</p>
        <div className="inline-flex rounded-full border border-black/[0.08] bg-surface p-0.5">
          {(
            [
              { id: "story", label: "قصة قصيرة" },
              { id: "dialogue", label: "حوار" },
              { id: "essay", label: "مقال" },
            ] as const
          ).map((g) => (
            <button key={g.id} type="button" onClick={() => setGenre(g.id)} className={cn("rounded-full px-2.5 py-1 text-xs font-medium", genre === g.id ? "bg-ink text-surface" : "text-ink-muted")}>
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div dir="rtl" className="rounded-[14px] border border-black/[0.08] bg-surface p-3.5 text-right text-xs">
        <p className="font-semibold text-ink">{details.title}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {details.items.map((el) => (
            <span key={el} className="rounded-full bg-surface-subtle px-2.5 py-1 font-medium text-ink">
              {el}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 12. asl-lesson9: Interactive Healthy Habits Selector */
export function AslHabitsDiagram() {
  const [idx, setIdx] = useState(0);
  const habits = [
    { habit: "الغذاء المتوازن", sentence: "أتناول الفواكه والخضروات يومياً لأحافظ على صحة جسمي." },
    { habit: "النوم المبكر", sentence: "أنام مبكراً في الليل لأستيقظ نشيطاً للمدرسة." },
    { habit: "ممارسة الرياضة", sentence: "أمارس الرياضة مع أصدقائي لأنها تقوّي العضلات." },
    { habit: "تجنب السهر", sentence: "أبتعد عن السهر الطويل والوجبات السريعة الضارة." },
  ];
  const cur = habits[idx];

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">درس 9: عادات صحية مفيدة (ص 70–77)</p>
      <div dir="rtl" className="flex flex-wrap gap-1.5">
        {habits.map((h, i) => (
          <button key={h.habit} type="button" onClick={() => setIdx(i)} className={cn("rounded-full border px-3 py-1 text-xs font-semibold", idx === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink")}>
            {h.habit}
          </button>
        ))}
      </div>
      <motion.div key={idx} dir="rtl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-[14px] border border-english-border bg-english-bg/60 p-3.5 text-right text-sm font-medium text-ink">
        {cur.sentence}
      </motion.div>
    </div>
  );
}

/* 13. asl-lesson10: Animated Story Journey Arc */
export function AslStoryArcDiagram() {
  const [step, setStep] = useState(0);
  const steps = [
    { title: "1. البداية", desc: "التعريف ببطلة القصة «أميرة البحار السبعة» وحبّها لاستكشاف البحر." },
    { title: "2. الإبحار", desc: "انطلقت السفينةُ وسط الأمواج الزرقاء في رحلة طويلة." },
    { title: "3. التحدي", desc: "واجهت الأميرة والبحّارة عاصفة قوية وتغلّبوا عليها بالتعاون." },
    { title: "4. العبرة", desc: "الشجاعة والإصرار وحماية البحار قيم أساسية من القصة." },
  ];
  const cur = steps[step];

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink">درس 10: رحلة قصة «أميرة البحار السبعة» (ص 78–85)</p>
      <div dir="rtl" className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {steps.map((s, i) => (
          <button key={s.title} type="button" onClick={() => setStep(i)} className={cn("rounded-full border px-3 py-1 text-xs font-semibold transition", step === i ? "border-ink bg-ink text-surface" : "border-black/[0.08] bg-surface text-ink")}>
            {s.title}
          </button>
        ))}
      </div>
      <motion.div key={step} dir="rtl" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="rounded-[14px] border border-physics-border bg-physics-bg/50 p-3.5 text-right text-xs">
        <p className="font-bold text-ink">{cur.title}</p>
        <p className="mt-1 text-ink-muted">{cur.desc}</p>
      </motion.div>
    </div>
  );
}
