"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Check, ShieldCheck } from "lucide-react";
import { ALHUSSAN_CAMPUSES, SUBJECT_META } from "@/lib/data/alhussan-seed";
import { useCryonexStore } from "@/lib/data/store";
import type { CurriculumTrack, SubjectCode } from "@/lib/types/cryonex";
import { PillButton, StatusBadge } from "@/components/ui/PillPrimitives";

const GRADES = ["9", "10", "11", "12"] as const;
const SUBJECT_ORDER: SubjectCode[] = [
  "physics_0625",
  "math_0580",
  "english_0500",
  "chemistry_0620",
];
const STEPS = [
  { id: 1, label: "Campus" },
  { id: 2, label: "Grade & Track" },
  { id: 3, label: "Subjects" },
  { id: 4, label: "PDPL & Finish" },
] as const;

export default function OnboardingPage() {
  const router = useRouter();
  const { profile, hydrated, completeOnboarding } = useCryonexStore();

  const [step, setStep] = useState<number>(1);
  const [dirty, setDirty] = useState(false);

  const [campusId, setCampusId] = useState<string>(profile.campusId);
  const [grade, setGrade] = useState<string>(profile.grade);
  const [track, setTrack] = useState<CurriculumTrack>(profile.track);
  const [section, setSection] = useState<string>(profile.section);
  const [activeSubjects, setActiveSubjects] = useState<SubjectCode[]>(profile.activeSubjects);
  const [studentName, setStudentName] = useState<string>(
    profile.name === "Demo Student" ? "" : profile.name,
  );
  const [isUnder18, setIsUnder18] = useState<boolean>(profile.isUnder18);
  const [guardianEmail, setGuardianEmail] = useState<string>(profile.guardianEmail ?? "");
  const [guardianConsentGiven, setGuardianConsentGiven] = useState<boolean>(
    profile.guardianConsentGiven,
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [emailTouched, setEmailTouched] = useState(false);

  useEffect(() => {
    if (!hydrated || dirty) return;
    setCampusId(profile.campusId);
    setGrade(profile.grade);
    setTrack(profile.track);
    setSection(profile.section);
    setActiveSubjects(profile.activeSubjects);
    setStudentName(profile.name === "Demo Student" ? "" : profile.name);
    setIsUnder18(profile.isUnder18);
    setGuardianEmail(profile.guardianEmail ?? "");
    setGuardianConsentGiven(profile.guardianConsentGiven);
  }, [hydrated, dirty, profile]);

  const selectedCampus =
    ALHUSSAN_CAMPUSES.find((c) => c.id === campusId) ?? ALHUSSAN_CAMPUSES[0];
  const availableSections = selectedCampus.sectionsByGrade[grade] ?? ["O", "Q", "P", "A"];
  const emailValid =
    !isUnder18 || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guardianEmail.trim());

  const toggleSubject = (code: SubjectCode) => {
    setDirty(true);
    setErrorMessage(null);
    setActiveSubjects((current) =>
      current.includes(code)
        ? current.filter((item) => item !== code)
        : [...current, code],
    );
  };

  const handleNext = () => {
    setErrorMessage(null);
    if (step === 3 && activeSubjects.length === 0) {
      setErrorMessage("Select at least one active subject to build your study list.");
      return;
    }
    setStep((current) => Math.min(4, current + 1));
  };

  const handleBack = () => {
    setErrorMessage(null);
    setStep((current) => Math.max(1, current - 1));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = studentName.trim();
    if (trimmedName.length < 2) {
      setErrorMessage("Enter your full name or first name (at least 2 characters).");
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
      grade,
      track,
      section,
      activeSubjects,
      isUnder18,
      guardianEmail: isUnder18 ? guardianEmail.trim() : undefined,
      guardianConsentGiven: isUnder18 ? guardianConsentGiven : true,
    });

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 pt-6 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Home
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold tracking-tight text-ink">Cryonex v2.0</span>
          <StatusBadge status="synced" label="30-Sec Sync" />
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6">
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-subtle">
            Step {step} of {STEPS.length} · Campus Onboarding
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Sync your Al-Hussan study list.
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Zero blank states — we pre-load your exact syllabus objectives and exam countdowns.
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
                className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-left text-xs font-medium transition-colors ${
                  active
                    ? "border-ink bg-ink text-surface"
                    : completed
                      ? "border-black/[0.07] bg-surface text-ink hover:bg-surface-subtle"
                      : "border-black/[0.07] bg-surface-subtle text-ink-subtle"
                }`}
              >
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full font-mono text-[10px] font-semibold ${
                    active
                      ? "bg-white/20 text-surface"
                      : completed
                        ? "bg-status-pass-bg text-status-pass"
                        : "bg-black/[0.06] text-ink-subtle"
                  }`}
                >
                  {completed ? <Check className="h-3 w-3" aria-hidden="true" /> : item.id}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-[28px] border border-black/[0.07] bg-surface p-5 sm:p-8"
        >
          {/* Step 1: Campus */}
          {step === 1 ? (
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-ink">
                1. Choose your campus
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Exam windows and Class Rep scopes sync by campus.
              </p>

              <fieldset className="mt-5">
                <legend className="sr-only">Al-Hussan Campus</legend>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ALHUSSAN_CAMPUSES.map((campus) => {
                    const selected = campus.id === campusId;
                    return (
                      <button
                        key={campus.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setDirty(true);
                          setCampusId(campus.id);
                        }}
                        className={`flex items-start justify-between gap-3 rounded-[20px] border p-4 text-left transition-colors ${
                          selected
                            ? "border-ink bg-surface-subtle"
                            : "border-black/[0.07] bg-surface hover:bg-surface-subtle"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink">{campus.name}</p>
                          <p className="mt-1 text-xs text-ink-muted">
                            {campus.city}, {campus.country} · {campus.tracks.length} tracks
                          </p>
                        </div>
                        <span
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                            selected
                              ? "border-ink bg-ink text-surface"
                              : "border-black/20 bg-surface"
                          }`}
                        >
                          {selected ? <Check className="h-3 w-3" aria-hidden="true" /> : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          ) : null}

          {/* Step 2: Grade, Track & Class Section */}
          {step === 2 ? (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-ink">
                  2. Grade, Curriculum Track &amp; Section
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Selected campus: <span className="font-medium text-ink">{selectedCampus.name}</span>
                </p>
              </div>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Grade (9–12)
                </legend>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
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
                        className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                          selected
                            ? "border-ink bg-ink text-surface"
                            : "border-black/[0.07] bg-surface-subtle text-ink hover:bg-black/[0.04]"
                        }`}
                      >
                        Grade {g}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Curriculum Track
                </legend>
                <div className="mt-2.5 flex flex-wrap gap-2">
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
                        className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                          selected
                            ? "border-ink bg-ink text-surface"
                            : "border-black/[0.07] bg-surface-subtle text-ink hover:bg-black/[0.04]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Class Section
                </legend>
                <div className="mt-2.5 grid grid-cols-4 gap-2.5 sm:max-w-sm">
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
                        className={`rounded-full border py-2.5 font-mono text-sm font-semibold transition-colors ${
                          selected
                            ? "border-ink bg-ink text-surface"
                            : "border-black/[0.07] bg-surface-subtle text-ink hover:bg-black/[0.04]"
                        }`}
                      >
                        {grade}-{sec}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          ) : null}

          {/* Step 3: Active Subjects */}
          {step === 3 ? (
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-ink">
                3. Toggle your active subjects
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Choose the Term 2 exam subjects to load into your Study List.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {SUBJECT_ORDER.map((code) => {
                  const meta = SUBJECT_META[code];
                  const active = activeSubjects.includes(code);
                  return (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleSubject(code)}
                      className="relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-[22px] border p-5 text-left transition"
                      style={{
                        backgroundImage: active ? meta.cardGradient : undefined,
                        backgroundColor: active ? undefined : "#F9F8F5",
                        borderColor: active ? meta.borderHex : "rgba(18,18,18,0.07)",
                      }}
                    >
                      <img
                        src={meta.asset3d}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-4 -right-3 w-24 select-none opacity-90"
                      />
                      <div className="relative z-10 flex items-start justify-between gap-2">
                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">
                            {meta.boardCode}
                          </p>
                          <p className="mt-1 text-lg font-bold text-ink">{meta.label}</p>
                        </div>
                        <span
                          className={`grid h-6 w-6 place-items-center rounded-full border ${
                            active
                              ? "border-ink bg-ink text-surface"
                              : "border-black/20 bg-surface"
                          }`}
                        >
                          {active ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                        </span>
                      </div>
                      <span className="relative z-10 mt-4 inline-flex w-fit rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-ink">
                        {active ? "Synced in Term 2" : "Tap to include"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Step 4: PDPL Minor Consent Gate + Student Name */}
          {step === 4 ? (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-ink">
                  4. Student profile &amp; Saudi PDPL gate
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Confirm your name and guardian consent status before entering your Study List.
                </p>
              </div>

              <div>
                <label
                  htmlFor="student-name"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
                >
                  Student Name <span aria-hidden="true">*</span>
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
                  className="mt-2 min-h-[48px] w-full rounded-[16px] border border-black/[0.12] bg-surface-subtle px-4 text-base text-ink outline-none transition placeholder:text-ink-subtle focus:border-ink focus:bg-surface"
                />
              </div>

              <div className="rounded-[20px] border border-black/[0.07] bg-surface-subtle p-4 sm:p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-status-pass" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        PDPL Minor Consent Gate
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                        Students under 18 require guardian notification and consent under Saudi
                        Personal Data Protection Law.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3">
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
                    className="h-5 w-5 accent-ink"
                  />
                  <label htmlFor="under-18-toggle" className="text-sm font-medium text-ink">
                    I am under 18 years old (Grade {grade})
                  </label>
                </div>

                {isUnder18 ? (
                  <div className="mt-4 space-y-4 border-t border-black/[0.07] pt-4">
                    <div>
                      <label
                        htmlFor="guardian-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
                      >
                        Parent / Guardian Email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="guardian-email"
                        name="guardianEmail"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={guardianEmail}
                        aria-invalid={emailTouched && !emailValid}
                        aria-describedby="guardian-email-hint"
                        onBlur={() => setEmailTouched(true)}
                        onChange={(e) => {
                          setDirty(true);
                          setErrorMessage(null);
                          setGuardianEmail(e.target.value);
                        }}
                        placeholder="parent@example.com"
                        className="mt-2 min-h-[48px] w-full rounded-[16px] border border-black/[0.12] bg-surface px-4 text-base text-ink outline-none transition placeholder:text-ink-subtle focus:border-ink"
                      />
                      <p id="guardian-email-hint" className="mt-1.5 text-xs text-ink-subtle">
                        Used only for PDPL consent audit logs — no marketing emails.
                      </p>
                    </div>

                    <div className="flex items-start gap-3">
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
                        className="mt-0.5 h-5 w-5 shrink-0 accent-ink"
                      />
                      <label htmlFor="guardian-consent" className="text-sm leading-snug text-ink">
                        My parent/guardian has reviewed and consents to Cryonex storing my study
                        progress locally and syncing campus exam scopes.
                      </label>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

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
              <PillButton onClick={handleNext}>Continue →</PillButton>
            ) : (
              <PillButton type="submit">Enter Study List →</PillButton>
            )}
          </div>
        </form>
      </main>
    </div>
  );
}
