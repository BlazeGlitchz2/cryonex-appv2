"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Lock,
  ShieldCheck,
  Sparkles,
  Target,
  Unlock,
} from "lucide-react";
import { ALHUSSAN_CAMPUSES, SUBJECT_META } from "@/lib/data/alhussan-seed";
import { useCryonexStore } from "@/lib/data/store";
import type { CurriculumTrack, SubjectCode } from "@/lib/types/cryonex";
import { PillButton, StatusBadge } from "@/components/ui/PillPrimitives";
import { useToast } from "@/components/ui/ToastProvider";
import { cn } from "@/lib/utils";

const GRADES = ["9", "10", "11", "12"] as const;
const TARGET_GRADES = [
  { id: "A*" as const, label: "A*", detail: "90%+ mastery bar" },
  { id: "A" as const, label: "A", detail: "80%+ solid recall" },
  { id: "B" as const, label: "B", detail: "70%+ core pass" },
];
const DAILY_RHYTHMS = [
  { minutes: 45, label: "45 min / day", detail: "1 focused sprint" },
  { minutes: 90, label: "90 min / day", detail: "40 / 10 / 40 split" },
  { minutes: 120, label: "120 min / day", detail: "Exam sprint week" },
];

const SUBJECT_ORDER = Object.keys(SUBJECT_META) as SubjectCode[];
const SUBJECT_PRESETS: Array<{ label: string; codes: SubjectCode[] }> = [
  { label: "All 12 Sem 1", codes: SUBJECT_ORDER },
  {
    label: "Triple Sciences",
    codes: [
      "english_0500",
      "math_0580",
      "physics_0625",
      "chemistry_0620",
      "biology_0610",
      "ict_0417",
      "arabic_sa",
    ],
  },
  {
    label: "Combined Science",
    codes: ["english_0500", "math_0580", "combined_0653", "business_0450", "ict_0417"],
  },
  { label: "Core Only", codes: ["english_0500", "math_0580", "physics_0625"] },
];

const STEPS = [
  { id: 1, label: "School" },
  { id: 2, label: "Grade & Goal" },
  { id: 3, label: "Subjects" },
  { id: 4, label: "Ready & Consent" },
] as const;

const normalizeGrade = (val: string) => val.replace(/^Grade\s+/i, "").trim() || "9";

export default function OnboardingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { profile, objectives, hydrated, completeOnboarding, markTourSeen } =
    useCryonexStore();

  const [step, setStep] = useState<number>(1);
  const [dirty, setDirty] = useState(false);

  const [campusId, setCampusId] = useState<string>(profile.campusId);
  const [grade, setGrade] = useState<string>(normalizeGrade(profile.grade));
  const [track, setTrack] = useState<CurriculumTrack>(profile.track);
  const [section, setSection] = useState<string>(profile.section);
  const [targetGrade, setTargetGrade] = useState<"A*" | "A" | "B">(
    profile.targetGrade ?? "A*",
  );
  const [dailyMinutesGoal, setDailyMinutesGoal] = useState<number>(
    profile.dailyMinutesGoal ?? 90,
  );
  const [activeSubjects, setActiveSubjects] = useState<SubjectCode[]>(
    profile.activeSubjects,
  );
  const [studentName, setStudentName] = useState<string>(
    profile.name === "Demo Student" ? "" : profile.name,
  );
  const [warmupAttempt, setWarmupAttempt] = useState("");
  const [isUnder18, setIsUnder18] = useState<boolean>(profile.isUnder18);
  const [guardianEmail, setGuardianEmail] = useState<string>(
    profile.guardianEmail ?? "",
  );
  const [guardianConsentGiven, setGuardianConsentGiven] = useState<boolean>(
    profile.guardianConsentGiven,
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [emailTouched, setEmailTouched] = useState(false);

  useEffect(() => {
    if (!hydrated || dirty) return;
    setCampusId(profile.campusId);
    setGrade(normalizeGrade(profile.grade));
    setTrack(profile.track);
    setSection(profile.section);
    setTargetGrade(profile.targetGrade ?? "A*");
    setDailyMinutesGoal(profile.dailyMinutesGoal ?? 90);
    setActiveSubjects(profile.activeSubjects);
    setStudentName(profile.name === "Demo Student" ? "" : profile.name);
    setIsUnder18(profile.isUnder18);
    setGuardianEmail(profile.guardianEmail ?? "");
    setGuardianConsentGiven(profile.guardianConsentGiven);
  }, [hydrated, dirty, profile]);

  const selectedCampus =
    ALHUSSAN_CAMPUSES.find((c) => c.id === campusId) ?? ALHUSSAN_CAMPUSES[0];
  const availableSections =
    selectedCampus.sectionsByGrade[grade] ??
    selectedCampus.sectionsByGrade[`Grade ${grade}`] ??
    ["O", "Q", "P", "A"];
  const emailValid =
    !isUnder18 || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guardianEmail.trim());

  const syncedLessonCount = useMemo(
    () => objectives.filter((o) => activeSubjects.includes(o.subjectCode)).length,
    [objectives, activeSubjects],
  );

  const toggleSubject = (code: SubjectCode) => {
    setDirty(true);
    setErrorMessage(null);
    setActiveSubjects((current) =>
      current.includes(code)
        ? current.filter((item) => item !== code)
        : [...current, code],
    );
  };

  const applyPreset = (codes: SubjectCode[]) => {
    setDirty(true);
    setErrorMessage(null);
    setActiveSubjects(codes);
  };

  const handleNext = () => {
    setErrorMessage(null);
    if (step === 3 && activeSubjects.length === 0) {
      setErrorMessage("Select at least one subject to build your study list.");
      return;
    }
    setStep((current) => Math.min(4, current + 1));
  };

  const handleBack = () => {
    setErrorMessage(null);
    setStep((current) => Math.max(1, current - 1));
  };

  const handleSkip = () => {
    markTourSeen();
    router.push("/books");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < 4) {
      handleNext();
      return;
    }
    setErrorMessage(null);

    const trimmedName = studentName.trim();
    if (trimmedName.length < 2) {
      setErrorMessage("Enter your first name or full name (at least 2 characters).");
      document.getElementById("student-name")?.focus();
      return;
    }

    if (activeSubjects.length === 0) {
      setStep(3);
      setErrorMessage("Select at least one active subject.");
      return;
    }

    if (isUnder18) {
      setEmailTouched(true);
      if (!emailValid) {
        setErrorMessage("Enter a valid parent or guardian email for Saudi PDPL consent.");
        document.getElementById("guardian-email")?.focus();
        return;
      }
      if (!guardianConsentGiven) {
        setErrorMessage("Guardian consent is required for students under 18.");
        document.getElementById("guardian-consent")?.focus();
        return;
      }
    }

    completeOnboarding({
      name: trimmedName,
      campusId: selectedCampus.id,
      grade: `Grade ${grade}`,
      track,
      section,
      activeSubjects,
      targetGrade,
      dailyMinutesGoal,
      isUnder18,
      guardianEmail: isUnder18 ? guardianEmail.trim() : undefined,
      guardianConsentGiven: isUnder18 ? guardianConsentGiven : true,
    });
    markTourSeen();
    toast(
      `Study plan synced for ${selectedCampus.city} Grade ${grade}-${section}`,
      "pass",
    );
    router.push("/books");
  };

  const warmupUnlocked = warmupAttempt.trim().length >= 3;

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 pt-6 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
          <span className="text-sm font-bold tracking-tight text-ink">Cryonex v2.0</span>
        </div>

        <div className="flex items-center gap-3">
          <StatusBadge status="synced" label="30-Sec Sync" />
          <button
            type="button"
            onClick={handleSkip}
            className="rounded-full px-3 py-1.5 text-xs font-medium text-ink-muted transition hover:bg-black/[0.04] hover:text-ink"
          >
            Skip setup →
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
        <div className="mb-6 max-w-2xl">
          <p className="text-sm font-medium text-ink-muted">
            Step {step} of {STEPS.length} · Personalize your study space
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-ink sm:text-[38px] sm:leading-[1.1]">
            Sync your Al-Hussan study list.
          </h1>
          <p className="mt-2 text-sm text-ink-muted sm:text-[15px]">
            Zero blank states — pick your campus, grade, and exam targets to pre-load exact textbooks, explanations, and past-paper predictions.
          </p>
        </div>

        {/* Stepper pills */}
        <nav aria-label="Onboarding steps" className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STEPS.map((item) => {
            const active = step === item.id;
            const completed = step > item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id <= step) {
                    setErrorMessage(null);
                    setStep(item.id);
                  }
                }}
                disabled={item.id > step}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-3.5 py-2 text-left text-xs font-medium transition-colors",
                  active
                    ? "border-ink bg-ink text-surface"
                    : completed
                      ? "border-black/[0.07] bg-surface text-ink hover:bg-surface-subtle"
                      : "border-black/[0.07] bg-surface-subtle text-ink-subtle",
                )}
              >
                <span
                  className={cn(
                    "grid h-5 w-5 shrink-0 place-items-center rounded-full font-mono text-[10px] font-semibold",
                    active
                      ? "bg-white/20 text-surface"
                      : completed
                        ? "bg-status-pass-bg text-status-pass"
                        : "bg-black/[0.06] text-ink-subtle",
                  )}
                >
                  {completed ? <Check className="h-3 w-3" aria-hidden="true" /> : item.id}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Asymmetric 2-column onboarding studio */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[28px] border border-black/[0.07] bg-surface p-5 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                >
                  <h2 className="text-xl font-semibold tracking-tight text-ink">
                    1. Choose your school &amp; campus
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted">
                    Exam dates and Class Rep study lists sync directly to your campus.
                  </p>

                  <fieldset className="mt-5">
                    <legend className="sr-only">Al-Hussan Campus</legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {ALHUSSAN_CAMPUSES.map((campus) => {
                        const selected = campus.id === campusId;
                        const isJubail = campus.city.toLowerCase().includes("jubail");
                        return (
                          <button
                            key={campus.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setDirty(true);
                              setCampusId(campus.id);
                            }}
                            className={cn(
                              "flex items-start justify-between gap-3 rounded-[20px] border p-4 text-left transition-colors",
                              selected
                                ? "border-ink bg-surface-subtle"
                                : "border-black/[0.07] bg-surface hover:bg-surface-subtle",
                            )}
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="text-sm font-semibold text-ink">{campus.name}</p>
                                {isJubail ? (
                                  <span className="rounded-full bg-status-pass-bg px-2 py-0.5 text-[10px] font-semibold text-status-pass">
                                    Synced Sem 1 Ready
                                  </span>
                                ) : null}
                              </div>
                              <p className="mt-1 text-xs text-ink-muted">
                                {campus.city}, {campus.country} · {campus.tracks.length} tracks
                              </p>
                            </div>
                            <span
                              className={cn(
                                "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border",
                                selected
                                  ? "border-ink bg-ink text-surface"
                                  : "border-black/20 bg-surface",
                              )}
                            >
                              {selected ? <Check className="h-3 w-3" aria-hidden="true" /> : null}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </motion.div>
              ) : null}

              {step === 2 ? (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight text-ink">
                      2. Grade, track &amp; exam goal
                    </h2>
                    <p className="mt-1 text-sm text-ink-muted">
                      Selected campus: <span className="font-medium text-ink">{selectedCampus.name}</span>
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <fieldset>
                      <legend className="text-xs font-semibold text-ink-muted">Grade (9–12)</legend>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {GRADES.map((g) => {
                          const selected = grade === g;
                          return (
                            <button
                              key={g}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                setDirty(true);
                                setGrade(g);
                              }}
                              className={cn(
                                "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                                selected
                                  ? "border-ink bg-ink text-surface"
                                  : "border-black/[0.07] bg-surface-subtle text-ink hover:bg-black/[0.04]",
                              )}
                            >
                              Grade {g}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <fieldset>
                      <legend className="text-xs font-semibold text-ink-muted">Class section</legend>
                      <div className="mt-2 grid grid-cols-4 gap-2">
                        {availableSections.map((sec) => {
                          const selected = section === sec;
                          return (
                            <button
                              key={sec}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                setDirty(true);
                                setSection(sec);
                              }}
                              className={cn(
                                "rounded-full border py-2 font-mono text-sm font-semibold transition-colors",
                                selected
                                  ? "border-ink bg-ink text-surface"
                                  : "border-black/[0.07] bg-surface-subtle text-ink hover:bg-black/[0.04]",
                              )}
                            >
                              {grade}-{sec}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  </div>

                  <fieldset>
                    <legend className="text-xs font-semibold text-ink-muted">Curriculum track</legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {selectedCampus.tracks.map((item) => {
                        const selected = track === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setDirty(true);
                              setTrack(item);
                            }}
                            className={cn(
                              "rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                              selected
                                ? "border-ink bg-ink text-surface"
                                : "border-black/[0.07] bg-surface-subtle text-ink hover:bg-black/[0.04]",
                            )}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid gap-5 border-t border-black/[0.07] pt-5 sm:grid-cols-2">
                    <fieldset>
                      <legend className="text-xs font-semibold text-ink-muted">Target grade</legend>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {TARGET_GRADES.map((g) => {
                          const selected = targetGrade === g.id;
                          return (
                            <button
                              key={g.id}
                              type="button"
                              onClick={() => {
                                setDirty(true);
                                setTargetGrade(g.id);
                              }}
                              className={cn(
                                "rounded-[16px] border p-2.5 text-left transition",
                                selected
                                  ? "border-ink bg-ink text-surface"
                                  : "border-black/[0.07] bg-surface-subtle text-ink hover:border-black/20",
                              )}
                            >
                              <p className="font-mono text-base font-bold">{g.label}</p>
                              <p
                                className={cn(
                                  "mt-0.5 text-[11px]",
                                  selected ? "text-surface/75" : "text-ink-muted",
                                )}
                              >
                                {g.detail}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <fieldset>
                      <legend className="text-xs font-semibold text-ink-muted">Daily rhythm</legend>
                      <div className="mt-2 space-y-2">
                        {DAILY_RHYTHMS.map((r) => {
                          const selected = dailyMinutesGoal === r.minutes;
                          return (
                            <button
                              key={r.minutes}
                              type="button"
                              onClick={() => {
                                setDirty(true);
                                setDailyMinutesGoal(r.minutes);
                              }}
                              className={cn(
                                "flex w-full items-center justify-between rounded-full border px-3.5 py-2 text-xs font-medium transition",
                                selected
                                  ? "border-ink bg-ink text-surface"
                                  : "border-black/[0.07] bg-surface-subtle text-ink hover:border-black/20",
                              )}
                            >
                              <span>{r.label}</span>
                              <span
                                className={cn(
                                  "text-[11px]",
                                  selected ? "text-surface/75" : "text-ink-muted",
                                )}
                              >
                                {r.detail}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  </div>
                </motion.div>
              ) : null}

              {step === 3 ? (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                >
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-semibold tracking-tight text-ink">
                        3. Pick your Semester 1 subjects
                      </h2>
                      <p className="mt-1 text-sm text-ink-muted">
                        Choose a preset or toggle individual subjects ({activeSubjects.length} selected).
                      </p>
                    </div>
                  </div>

                  {/* Presets */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {SUBJECT_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => applyPreset(preset.codes)}
                        className="rounded-full border border-black/[0.08] bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink transition hover:border-ink hover:bg-surface"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SUBJECT_ORDER.map((code) => {
                      const meta = SUBJECT_META[code];
                      const active = activeSubjects.includes(code);
                      return (
                        <button
                          key={code}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleSubject(code)}
                          className="relative flex items-center justify-between gap-3 overflow-hidden rounded-[18px] border p-3.5 text-left transition"
                          style={{
                            backgroundImage: active ? meta.cardGradient : undefined,
                            backgroundColor: active ? undefined : "#F9F8F5",
                            borderColor: active ? meta.borderHex : "rgba(18,18,18,0.07)",
                          }}
                        >
                          <div className="min-w-0">
                            <p className="font-mono text-[11px] font-medium text-ink/65">
                              {meta.boardCode}
                            </p>
                            <p className="mt-0.5 truncate text-sm font-semibold text-ink">
                              {meta.label}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "grid h-6 w-6 shrink-0 place-items-center rounded-full border",
                              active
                                ? "border-ink bg-ink text-surface"
                                : "border-black/20 bg-surface",
                            )}
                          >
                            {active ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : null}

              {step === 4 ? (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight text-ink">
                      4. Name, 10-second demo &amp; PDPL consent
                    </h2>
                    <p className="mt-1 text-sm text-ink-muted">
                      Try how Cryonex&apos;s Cold-Attempt lock feels, then save your profile.
                    </p>
                  </div>

                  {/* Interactive 10-second Cold-Attempt Warmup */}
                  <div className="rounded-[20px] border border-physics-border bg-physics-bg/45 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink">
                        10-Second Warmup · Physics 0625
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink">
                        {warmupUnlocked ? (
                          <>
                            <Unlock className="h-3 w-3 text-status-pass" aria-hidden="true" />
                            Mark Scheme Unlocked
                          </>
                        ) : (
                          <>
                            <Lock className="h-3 w-3 text-ink-muted" aria-hidden="true" />
                            Locked Until Attempt
                          </>
                        )}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink">
                      What are the SI units for the moment of a force (M = F × d)?
                    </p>
                    <input
                      type="text"
                      value={warmupAttempt}
                      onChange={(e) => setWarmupAttempt(e.target.value)}
                      placeholder="Type an answer (e.g. N m) to see how grading unlocks…"
                      className="mt-2.5 w-full rounded-full border border-black/[0.1] bg-surface px-3.5 py-2 text-xs text-ink outline-none placeholder:text-ink-subtle focus:border-ink"
                    />
                    {warmupUnlocked ? (
                      <p className="mt-2 text-xs font-medium text-status-pass">
                        [B1] Correct: newton-metre (N m) — because force is in N and perpendicular distance in m (not cm!).
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="student-name"
                      className="block text-xs font-semibold text-ink-muted"
                    >
                      Your Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="student-name"
                      name="studentName"
                      type="text"
                      required
                      autoComplete="name"
                      value={studentName}
                      onChange={(e) => {
                        setDirty(true);
                        setErrorMessage(null);
                        setStudentName(e.target.value);
                      }}
                      placeholder="e.g., Omar Al-Qahtani"
                      className="mt-1.5 min-h-[46px] w-full rounded-[16px] border border-black/[0.12] bg-surface-subtle px-4 text-sm text-ink outline-none transition placeholder:text-ink-subtle focus:border-ink focus:bg-surface"
                    />
                  </div>

                  <div className="rounded-[20px] border border-black/[0.07] bg-surface-subtle p-4">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-status-pass" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-ink">Saudi PDPL Minor Consent Gate</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                          Students under 18 require guardian consent under Saudi Personal Data Protection Law. Progress is stored locally on your device.
                        </p>
                      </div>
                    </div>

                    <div className="mt-3.5 flex items-center gap-3">
                      <input
                        id="under-18-toggle"
                        name="isUnder18"
                        type="checkbox"
                        checked={isUnder18}
                        onChange={(e) => {
                          setDirty(true);
                          setErrorMessage(null);
                          setIsUnder18(e.target.checked);
                        }}
                        className="h-4 w-4 accent-ink"
                      />
                      <label htmlFor="under-18-toggle" className="text-sm font-medium text-ink">
                        I am under 18 years old (Grade {grade})
                      </label>
                    </div>

                    {isUnder18 ? (
                      <div className="mt-4 space-y-3.5 border-t border-black/[0.07] pt-4">
                        <div>
                          <label
                            htmlFor="guardian-email"
                            className="block text-xs font-semibold text-ink-muted"
                          >
                            Parent / Guardian Email <span aria-hidden="true">*</span>
                          </label>
                          <input
                            id="guardian-email"
                            name="guardianEmail"
                            type="email"
                            required
                            autoComplete="email"
                            value={guardianEmail}
                            aria-invalid={emailTouched && !emailValid}
                            onBlur={() => setEmailTouched(true)}
                            onChange={(e) => {
                              setDirty(true);
                              setErrorMessage(null);
                              setGuardianEmail(e.target.value);
                            }}
                            placeholder="parent@example.com"
                            className="mt-1.5 min-h-[44px] w-full rounded-[14px] border border-black/[0.12] bg-surface px-3.5 text-sm text-ink outline-none transition placeholder:text-ink-subtle focus:border-ink"
                          />
                        </div>

                        <div className="flex items-start gap-2.5">
                          <input
                            id="guardian-consent"
                            name="guardianConsentGiven"
                            type="checkbox"
                            required
                            checked={guardianConsentGiven}
                            onChange={(e) => {
                              setDirty(true);
                              setErrorMessage(null);
                              setGuardianConsentGiven(e.target.checked);
                            }}
                            className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
                          />
                          <label htmlFor="guardian-consent" className="text-xs leading-snug text-ink">
                            My parent/guardian has reviewed and consents to Cryonex saving study progress locally and syncing campus exam scopes.
                          </label>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {errorMessage ? (
              <p
                role="alert"
                aria-live="polite"
                className="mt-5 rounded-[14px] border border-status-fail/20 bg-status-fail-bg px-4 py-2.5 text-xs font-medium text-status-fail"
              >
                {errorMessage}
              </p>
            ) : null}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] pt-5">
              {step > 1 ? (
                <PillButton variant="secondary" onClick={handleBack}>
                  ← Back
                </PillButton>
              ) : (
                <span className="text-xs text-ink-muted">
                  {selectedCampus.city} · Grade {grade}-{section}
                </span>
              )}

              {step < 4 ? (
                <PillButton key="step-next" type="button" onClick={handleNext}>
                  Continue →
                </PillButton>
              ) : (
                <PillButton key="step-submit" type="submit">
                  Open My Synced Books
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </PillButton>
              )}
            </div>
          </form>

          {/* Right Column: Live Study Plan Preview */}
          <aside className="rounded-[28px] border border-black/[0.07] bg-surface p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Your synced study plan
              </span>
              <span className="rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                Target {targetGrade}
              </span>
            </div>

            <div className="mt-4 border-t border-black/[0.07] pt-4">
              <p className="text-base font-bold text-ink">{selectedCampus.name}</p>
              <p className="mt-0.5 text-xs text-ink-muted">
                Grade {grade}-{section} · {track} · AH-AC-FM-081
              </p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 border-y border-black/[0.07] py-4">
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-ink">
                  {activeSubjects.length}
                </p>
                <p className="text-[11px] text-ink-muted">Textbooks</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-ink">
                  {syncedLessonCount}
                </p>
                <p className="text-[11px] text-ink-muted">Lessons</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-ink">
                  {dailyMinutesGoal}m
                </p>
                <p className="text-[11px] text-ink-muted">Daily plan</p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <p className="text-xs font-semibold text-ink">What opens immediately after setup</p>
              <div className="flex items-start gap-2.5 text-xs text-ink-muted">
                <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Book-First Studio:</strong> Interactive diagrams, step-by-step worked examples, and private local PDF view.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-ink-muted">
                <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Exam Predictor:</strong> Past-paper probability rankings for {activeSubjects.length} chosen subjects.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-ink-muted">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" aria-hidden="true" />
                <span>
                  <strong className="text-ink">FSRS-7 Clamp:</strong> Every redo locked strictly before your Semester 1 exam day.
                </span>
              </div>
            </div>

            {activeSubjects.length > 0 ? (
              <div className="mt-5 border-t border-black/[0.07] pt-4">
                <p className="text-xs font-medium text-ink-muted">Included subjects</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeSubjects.slice(0, 8).map((code) => {
                    const m = SUBJECT_META[code];
                    return (
                      <span
                        key={code}
                        className="rounded-full border px-2.5 py-0.5 text-[11px] font-medium text-ink"
                        style={{ backgroundColor: m.blockHex, borderColor: m.borderHex }}
                      >
                        {m.shortName}
                      </span>
                    );
                  })}
                  {activeSubjects.length > 8 ? (
                    <span className="rounded-full border border-black/[0.07] bg-surface-subtle px-2.5 py-0.5 text-[11px] text-ink-muted">
                      +{activeSubjects.length - 8} more
                    </span>
                  ) : null}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </main>
    </div>
  );
}
