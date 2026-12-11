"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Flame,
  GraduationCap,
  Swords,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface WelcomeOnboardingModalProps {
  open: boolean;
  campusLabel: string;
  onDismiss: () => void;
}

const SLIDES = [
  {
    id: "books",
    stepLabel: "1 of 3",
    title: "Start with your exact Al-Hussan textbook",
    summary:
      "Every lesson from form AH-AC-FM-081 (all 12 Grade 9 British subjects) is already mapped to exact page numbers, interactive diagrams, worked examples, and your own private PDF viewer.",
    accentBg: "#E6E8FB",
    accentBorder: "#D4D7F5",
    image: "/assets/3d/physics-saturn.png",
    Icon: BookOpen,
    highlights: [
      "43 full lessons with step-by-step worked examples",
      "Side-by-side local PDF reader — stays 100% on your device",
      "Built-in 30-second Quick Check before you drill",
    ],
  },
  {
    id: "predict",
    stepLabel: "2 of 3",
    title: "Know what actually shows up on Semester 1 exams",
    summary:
      "Past papers follow recurring patterns. Cryonex ranks every syllabus objective by past-paper likelihood so you spend midnight hours on high-yield marks instead of guessing.",
    accentBg: "#FCE6DF",
    accentBorder: "#F4D2C7",
    image: "/assets/3d/math-torus.png",
    Icon: Flame,
    highlights: [
      "85–95% probability breakdown by topic & command word",
      "Side-by-side 'Don't write vs Examiner awards marks for' rules",
      "Instant transition from any prediction to its full lesson",
    ],
  },
  {
    id: "recall",
    stepLabel: "3 of 3",
    title: "Prove you know it before the mark scheme unlocks",
    summary:
      "Passive reading creates false confidence. In Recall Arena, you type, sketch with Apple Pencil, or snap paper working first — then get strict [M1][A1][B1] grading and FSRS-7 redos clamped before exam day.",
    accentBg: "#DFEEE6",
    accentBorder: "#C7DFD3",
    image: "/assets/3d/english-prism.png",
    Icon: Swords,
    highlights: [
      "Cold-Attempt Gate blocks spoilers until real working is entered",
      "Automatic Mistake Ledger flags unit errors & missing keywords",
      "FSRS-7 schedules every redo strictly before your exam date",
    ],
  },
] as const;

export default function WelcomeOnboardingModal({
  open,
  campusLabel,
  onDismiss,
}: WelcomeOnboardingModalProps) {
  const router = useRouter();
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    setSlideIndex(0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onDismiss]);

  const current = SLIDES[slideIndex] ?? SLIDES[0];
  const isLast = slideIndex === SLIDES.length - 1;
  const SlideIcon = current.Icon;

  function handleSetup() {
    onDismiss();
    router.push("/onboarding");
  }

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/40 p-0 backdrop-blur-[3px] sm:items-center sm:p-6"
          onClick={onDismiss}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-tour-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-t-[28px] border border-black/[0.08] bg-surface sm:rounded-[28px]"
          >
            {/* Top pastel visual header */}
            <div
              className="relative overflow-hidden border-b px-6 pb-6 pt-6 transition-colors duration-300 sm:px-8"
              style={{
                backgroundColor: current.accentBg,
                borderColor: current.accentBorder,
              }}
            >
              <img
                src={current.image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-4 w-36 select-none opacity-90 sm:w-44"
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-surface/90 px-3 py-1 text-xs font-medium text-ink">
                  <GraduationCap className="h-3.5 w-3.5 text-status-synced" aria-hidden="true" />
                  <span>{campusLabel}</span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onDismiss}
                    className="rounded-full px-3 py-1 text-xs font-medium text-ink-muted transition hover:bg-black/[0.05] hover:text-ink"
                  >
                    Skip tour
                  </button>
                  <button
                    type="button"
                    onClick={onDismiss}
                    aria-label="Close welcome tour"
                    className="grid h-8 w-8 place-items-center rounded-full border border-black/[0.08] bg-surface/90 text-ink-muted transition hover:text-ink"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative z-10 mt-6 max-w-[82%]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[11px] font-medium text-surface">
                  <SlideIcon className="h-3 w-3" aria-hidden="true" />
                  {current.stepLabel}
                </span>
                <h2
                  id="welcome-tour-title"
                  className="mt-3 text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[28px]"
                >
                  {current.title}
                </h2>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:px-8 sm:py-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <p className="text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                    {current.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-black/[0.07] pt-4">
                    {current.highlights.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm text-ink">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* Footer controls */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] pt-5">
                <div className="flex items-center gap-2">
                  {SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={cn(
                        "h-2 rounded-full transition-all",
                        idx === slideIndex ? "w-6 bg-ink" : "w-2 bg-black/15 hover:bg-black/30",
                      )}
                    />
                  ))}
                  <button
                    type="button"
                    onClick={handleSetup}
                    className="ml-2 text-xs font-medium text-ink-muted underline-offset-4 hover:text-ink hover:underline"
                  >
                    Customize campus &amp; subjects
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {slideIndex > 0 ? (
                    <button
                      type="button"
                      onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                      className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-surface px-4 py-2 text-xs font-medium text-ink transition hover:bg-surface-subtle"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Back
                    </button>
                  ) : null}

                  {isLast ? (
                    <button
                      type="button"
                      onClick={onDismiss}
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-surface transition hover:bg-ink/90"
                    >
                      Start Exploring Cryonex
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSlideIndex((i) => Math.min(SLIDES.length - 1, i + 1))}
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-surface transition hover:bg-ink/90"
                    >
                      Next
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
