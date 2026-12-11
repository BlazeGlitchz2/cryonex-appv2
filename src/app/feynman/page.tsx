"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Brain } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import {
  PillButton,
  ReadinessRing,
  StatusBadge,
  type StatusTone,
} from "@/components/ui/PillPrimitives";
import { cn } from "@/lib/utils";
import { CryonexProvider, useCryonexStore } from "@/lib/data/store";
import type {
  FeynmanDiffResult,
  MasteryState,
  StudyObjective,
} from "@/lib/types/cryonex";

const MIN_EXPLANATION_LENGTH = 10;

const MASTERY_BADGE: Record<MasteryState, { tone: StatusTone; label: string }> = {
  untested: { tone: "neutral", label: "Untested" },
  shaky: { tone: "warn", label: "Shaky" },
  leech: { tone: "fail", label: "Leech" },
  exam_ready: { tone: "pass", label: "Exam-Ready" },
};

// ---------------------------------------------------------------------------
// Browser speech recognition (not in the TypeScript DOM lib)
// ---------------------------------------------------------------------------

interface SpeechResultLike {
  isFinal: boolean;
  [index: number]: { transcript: string } | undefined;
}

interface SpeechEventLike {
  results: { length: number; [index: number]: SpeechResultLike };
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const scoped = window as typeof window & {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return scoped.SpeechRecognition ?? scoped.webkitSpeechRecognition ?? null;
}

// ---------------------------------------------------------------------------

export default function FeynmanPage() {
  return (
    <CryonexProvider>
      <AppShell>
        <FeynmanPageContent />
      </AppShell>
    </CryonexProvider>
  );
}

function FeynmanPageContent() {
  const { objectives, logFeynmanResult } = useCryonexStore();

  const [selectedId, setSelectedId] = useState(objectives[0]?.id ?? "");
  const [text, setText] = useState("");
  const [result, setResult] = useState<FeynmanDiffResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const baseTextRef = useRef("");

  const objective: StudyObjective | undefined =
    objectives.find((item) => item.id === selectedId) ?? objectives[0];

  useEffect(() => {
    setVoiceSupported(getRecognitionCtor() !== null);
  }, []);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const selectObjective = (id: string) => {
    setSelectedId(id);
    setResult(null);
    setError(null);
  };

  const startListening = () => {
    if (listening) return;
    const Ctor = getRecognitionCtor();
    if (!Ctor) {
      setVoiceError(
        "Voice capture is not supported in this browser. Type your explanation instead.",
      );
      return;
    }

    const recognition = new Ctor();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-GB";
    baseTextRef.current = text;

    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";
      for (let index = 0; index < event.results.length; index += 1) {
        const spoken = event.results[index];
        const transcript = spoken?.[0]?.transcript ?? "";
        if (spoken?.isFinal) {
          finalText += transcript;
        } else {
          interimText += transcript;
        }
      }
      const prefix = baseTextRef.current.trimEnd();
      const spoken = `${finalText}${interimText}`.trim();
      setText(`${prefix ? `${prefix} ` : ""}${spoken}`.trimStart());
    };
    recognition.onerror = () => {
      setListening(false);
      setVoiceError(
        "Microphone capture stopped. Type, or hold to speak again.",
      );
    };
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
    setVoiceError(null);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
  };

  const handleSubmit = async () => {
    if (!objective) return;
    const explanationText = text.trim();
    if (explanationText.length < MIN_EXPLANATION_LENGTH) {
      setError("Write at least a full sentence before the diff can run.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/feynman", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          objectiveId: objective.id,
          objectiveTitle: objective.title,
          rubricKeywords: objective.rubricKeywords,
          explanationText,
        }),
      });
      const payload: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          typeof payload === "object" &&
          payload !== null &&
          "error" in payload
            ? String((payload as { error: unknown }).error)
            : "The syllabus diff failed. Try again.";
        throw new Error(message);
      }

      const diff = payload as FeynmanDiffResult;
      setResult(diff);
      logFeynmanResult(objective.id, diff);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "The syllabus diff failed. Try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <section className="relative overflow-hidden rounded-[24px] border border-black/[0.07] bg-surface">
        <Image
          src="/assets/3d/english-prism.png"
          alt=""
          width={168}
          height={168}
          aria-hidden
          className="pointer-events-none absolute -right-5 -top-5 select-none opacity-90"
        />
        <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)] lg:items-center">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
              Feynman Gate · Reverse summary
            </p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Teach it from memory, then let the syllabus check you
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
              The Sniper Card stays hidden. Explain the idea in your own words
              and the diff names the mandatory keywords you missed.
            </p>
          </div>
          <div className="flex items-center gap-2 lg:justify-self-end">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface-subtle px-3 py-1.5 text-[11px] font-medium text-ink-muted">
              <Brain className="h-3.5 w-3.5" aria-hidden />
              No spoilers
            </span>
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)] lg:items-start">
        <section
          aria-label="Choose an objective"
          className="rounded-[24px] border border-black/[0.07] bg-surface p-4"
        >
          <div className="flex items-baseline justify-between">
            <h2 className="text-sm font-semibold text-ink">Pick the concept</h2>
            <span className="font-mono text-[11px] text-ink-subtle">
              {objectives.length}
            </span>
          </div>

          <div className="mt-3 flex flex-col gap-1.5">
            {objectives.length === 0 ? (
              <p className="rounded-[16px] bg-surface-subtle px-4 py-6 text-center text-xs text-ink-muted">
                No objectives synced yet. Publish a class rep scope first.
              </p>
            ) : (
              objectives.map((item) => {
                const active = item.id === objective?.id;
                const badge = MASTERY_BADGE[item.mastery];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectObjective(item.id)}
                    aria-pressed={active}
                    className={cn(
                      "w-full rounded-[16px] border px-3 py-2.5 text-left transition",
                      active
                        ? "border-ink bg-ink text-surface"
                        : "border-black/[0.07] bg-surface-subtle text-ink hover:border-black/[0.14]",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-mono text-[10px] uppercase tracking-[0.1em]",
                          active ? "text-surface/65" : "text-ink-subtle",
                        )}
                      >
                        {item.syllabusCode}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em]",
                          active
                            ? "bg-surface/15 text-surface/80"
                            : "bg-surface text-ink-subtle",
                        )}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] font-semibold leading-snug">
                      {item.title}
                    </p>
                    <p
                      className={cn(
                        "mt-0.5 truncate text-[11px]",
                        active ? "text-surface/60" : "text-ink-muted",
                      )}
                    >
                      {item.unitName} · {item.rubricKeywords.length} hidden
                      keywords
                    </p>
                  </button>
                );
              })
            )}
          </div>
        </section>

        <section
          aria-label="Feynman explanation"
          className="rounded-[24px] border border-black/[0.07] bg-surface p-5 sm:p-6"
        >
          {!objective ? (
            <p className="py-10 text-center text-sm text-ink-muted">
              Sync a study list to open the Feynman Gate.
            </p>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                    {objective.syllabusCode} · {objective.unitName}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink">
                    {objective.title}
                  </h2>
                </div>
                <StatusBadge
                  status={MASTERY_BADGE[objective.mastery].tone}
                  label={MASTERY_BADGE[objective.mastery].label}
                />
              </div>

              <p className="mt-2 text-[11px] text-ink-subtle">
                {objective.rubricKeywords.length} mandatory keywords are hidden
                until you submit. Definitions and formulas are locked.
              </p>

              <label
                htmlFor="feynman-explanation"
                className="mt-4 block text-xs font-medium text-ink-muted"
              >
                Your explanation, from memory
              </label>
              <textarea
                id="feynman-explanation"
                value={text}
                onChange={(event) => setText(event.target.value)}
                rows={10}
                spellCheck
                placeholder="Explain it as if you were teaching a Year 8 student who missed the lesson. Name the formula, the units and why each step happens."
                className="mt-1.5 w-full resize-y rounded-[18px] border border-black/[0.07] bg-surface-subtle px-4 py-3 text-sm leading-relaxed text-ink outline-none placeholder:text-ink-subtle focus:border-ink/25"
              />

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
                <button
                  type="button"
                  onPointerDown={(event) => {
                    event.preventDefault();
                    startListening();
                  }}
                  onPointerUp={stopListening}
                  onPointerLeave={() => {
                    if (listening) stopListening();
                  }}
                  onPointerCancel={stopListening}
                  onKeyDown={(event) => {
                    if (event.key === " " || event.key === "Enter") {
                      event.preventDefault();
                      startListening();
                    }
                  }}
                  onKeyUp={(event) => {
                    if (event.key === " " || event.key === "Enter") {
                      event.preventDefault();
                      stopListening();
                    }
                  }}
                  className={cn(
                    "inline-flex touch-none select-none items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                    listening
                      ? "bg-status-fail text-surface"
                      : "border border-black/[0.07] bg-surface text-ink hover:bg-surface-subtle",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "h-2 w-2 rounded-full",
                      listening ? "bg-surface" : "bg-status-fail",
                    )}
                  />
                  {listening ? "Listening… release to stop" : "Hold to Speak (Voice)"}
                </button>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] tabular-nums text-ink-subtle">
                    {text.trim().split(/\s+/).filter(Boolean).length} words
                  </span>
                  <PillButton
                    onClick={handleSubmit}
                    disabled={submitting || !objective}
                    size="md"
                  >
                    {submitting ? "Running diff…" : "Submit for Syllabus Diff"}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </PillButton>
                </div>
              </div>

              {!voiceSupported ? (
                <p className="mt-2 text-[11px] text-ink-muted">
                  Voice capture is not supported in this browser. Type your
                  explanation instead.
                </p>
              ) : null}
              {voiceError ? (
                <p className="mt-2 text-[11px] font-medium text-status-fail">
                  {voiceError}
                </p>
              ) : null}
              {error ? (
                <p className="mt-2 text-[11px] font-medium text-status-fail">
                  {error}
                </p>
              ) : null}

              <div aria-live="polite" className="mt-5">
                {result ? (
                  <FeynmanResultPanel result={result} />
                ) : (
                  <p className="rounded-[18px] border border-dashed border-black/[0.12] bg-surface-subtle px-4 py-5 text-center text-xs text-ink-muted">
                    The coverage ring, missing keywords and the highlighted diff
                    appear here after you submit.
                  </p>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function FeynmanResultPanel({ result }: { result: FeynmanDiffResult }) {
  const clean =
    result.coveragePercent >= 85 && result.misconceptions.length === 0;
  const tone = result.misconceptions.length
    ? "fail"
    : clean
      ? "pass"
      : "warn";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4 rounded-[20px] border border-black/[0.07] bg-surface-subtle p-4">
        <ReadinessRing
          value={result.coveragePercent}
          tone={tone}
          size={64}
          label="Coverage"
        />
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
            Syllabus coverage
          </p>
          <p className="mt-1 text-sm font-semibold leading-snug text-ink">
            {result.verdict}
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          <KeywordCount
            label="Nailed"
            count={result.nailedConcepts.length}
            className="border-status-pass/20 bg-status-pass-bg text-status-pass"
          />
          <KeywordCount
            label="Missing"
            count={result.missingKeywords.length}
            className="border-status-warn/20 bg-status-warn-bg text-status-warn"
          />
          <KeywordCount
            label="Misconceptions"
            count={result.misconceptions.length}
            className="border-status-fail/20 bg-status-fail-bg text-status-fail"
          />
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-ink">Green · nailed concepts</h3>
        {result.nailedConcepts.length === 0 ? (
          <p className="mt-1.5 text-[11px] text-ink-muted">
            No mandatory keyword landed yet.
          </p>
        ) : (
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {result.nailedConcepts.map((concept) => (
              <span
                key={concept}
                className="rounded-full border border-status-pass/20 bg-status-pass-bg px-2.5 py-1 text-[11px] font-medium text-status-pass"
              >
                {concept}
              </span>
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="text-xs font-semibold text-ink">
          Amber · missing mandatory keywords
        </h3>
        {result.missingKeywords.length === 0 ? (
          <p className="mt-1.5 text-[11px] text-ink-muted">
            Nothing missing. Every mandatory keyword appeared.
          </p>
        ) : (
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {result.missingKeywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-full border border-status-warn/20 bg-status-warn-bg px-2.5 py-1 text-[11px] font-medium text-status-warn"
              >
                {keyword}
              </span>
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="text-xs font-semibold text-ink">Red · misconceptions</h3>
        {result.misconceptions.length === 0 ? (
          <p className="mt-1.5 text-[11px] text-ink-muted">
            No factual misconceptions detected.
          </p>
        ) : (
          <ul className="mt-1.5 flex flex-col gap-1.5">
            {result.misconceptions.map((misconception) => (
              <li
                key={misconception}
                className="rounded-[14px] border border-status-fail/20 bg-status-fail-bg px-3 py-2 text-[11px] font-medium leading-relaxed text-status-fail"
              >
                {misconception}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3 className="text-xs font-semibold text-ink">Inline diff</h3>
        <p className="mt-1.5 text-sm leading-7 text-ink-muted">
          {result.segments.map((segment, index) => (
            <span
              key={`${index}-${segment.text.slice(0, 12)}`}
              title={segment.note}
              className={cn(
                "rounded px-0.5",
                segment.status === "green" && "bg-status-pass-bg text-status-pass",
                segment.status === "amber" && "bg-status-warn-bg text-status-warn",
                segment.status === "red" && "bg-status-fail-bg text-status-fail",
              )}
            >
              {segment.text}
            </span>
          ))}
        </p>
        <div className="mt-2 flex flex-wrap gap-3 text-[10px] text-ink-subtle">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-status-pass" />
            Matched keyword
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-status-warn" />
            No keyword in sentence
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-status-fail" />
            Needs correction
          </span>
        </div>
      </div>
    </div>
  );
}

function KeywordCount({
  label,
  count,
  className,
}: {
  label: string;
  count: number;
  className: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
        className,
      )}
    >
      {label}
      <span className="font-mono tabular-nums">{count}</span>
    </span>
  );
}
