"use client";

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  ALHUSSAN_CAMPUSES,
  SEED_EXAM_WINDOWS,
  SEED_FSRS_CARDS,
  SEED_MISTAKES,
  SEED_OBJECTIVES,
  SEED_PROFILE,
  SEED_SCHEDULE,
} from "@/lib/data/alhussan-seed";
import type {
  AutopsyResult,
  Campus,
  ExamWindow,
  FeynmanDiffResult,
  FsrsCardState,
  MistakeEntry,
  ScheduleBlock,
  StudentProfile,
  StudyObjective,
  SubjectCode,
  SyncScopeSubmission,
} from "@/lib/types/cryonex";

const STORAGE_KEY = "cryonex_v2_state_v2_g9_sem1";
const LEECH_LAPSES = 3;
const TRIAGE_FAST_MS = 20_000;

export interface CryonexState {
  profile: StudentProfile;
  campuses: Campus[];
  examWindows: ExamWindow[];
  objectives: StudyObjective[];
  fsrsCards: FsrsCardState[];
  mistakes: MistakeEntry[];
  scheduleBlocks: ScheduleBlock[];
  syncSubmissions: SyncScopeSubmission[];
  completedExercises: Record<string, boolean>;
  readLessons: Record<string, boolean>;
  tourSeen: boolean;
}

export interface AttemptResultParams {
  objectiveId: string;
  variantId: string;
  result: AutopsyResult;
}

export interface TriageResult {
  objectiveId: string;
  correct: boolean | null;
  responseMs: number;
}

export interface RepSyncPayload {
  campusId: string;
  grade: string;
  subjectCode: SubjectCode;
  submittedBy: string;
  rawScopeText: string;
  objectives: StudyObjective[];
}

export type NewScheduleBlock = Omit<ScheduleBlock, "id">;

export interface CryonexStore extends CryonexState {
  hydrated: boolean;
  completeOnboarding: (profileUpdate: Partial<StudentProfile>) => void;
  submitAttemptResult: (params: AttemptResultParams) => void;
  logFeynmanResult: (objectiveId: string, diff: FeynmanDiffResult) => void;
  applyTriageResults: (results: TriageResult[]) => void;
  publishRepSyncObjectives: (payload: RepSyncPayload) => SyncScopeSubmission;
  addScheduleBlock: (block: NewScheduleBlock) => ScheduleBlock;
  toggleExercise: (key: string) => void;
  toggleLessonRead: (objectiveId: string) => void;
  markTourSeen: () => void;
  reopenTour: () => void;
  resetDemoData: () => void;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function buildSeedState(): CryonexState {
  return {
    profile: SEED_PROFILE,
    campuses: ALHUSSAN_CAMPUSES,
    examWindows: SEED_EXAM_WINDOWS,
    objectives: SEED_OBJECTIVES,
    fsrsCards: SEED_FSRS_CARDS,
    mistakes: SEED_MISTAKES,
    scheduleBlocks: SEED_SCHEDULE,
    syncSubmissions: [],
    completedExercises: {},
    readLessons: {},
    tourSeen: false,
  };
}

function newId(prefix: string): string {
  const uuid =
    typeof globalThis.crypto?.randomUUID === "function"
      ? globalThis.crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}-${uuid}`;
}

function blankCard(objectiveId: string, dueAt: string): FsrsCardState {
  return {
    objectiveId,
    dueAt,
    stability: 0,
    difficulty: 0,
    elapsedDays: 0,
    scheduledDays: 0,
    reps: 0,
    lapses: 0,
    state: 0,
    isLeech: false,
    clampedByExamDate: false,
  };
}

function isPersistedState(value: unknown): value is Partial<CryonexState> {
  return typeof value === "object" && value !== null && "objectives" in value && Array.isArray(value.objectives);
}

function readPersistedState(): CryonexState | null {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.warn(`Could not read saved study data (${STORAGE_KEY}).`, error);
    return null;
  }
  if (!raw) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
    if (!isPersistedState(parsed)) throw new Error("Saved state has an invalid shape.");
  } catch (error) {
    try {
      window.localStorage.setItem(`${STORAGE_KEY}.corrupt.${Date.now()}`, raw);
    } catch (backupError) {
      console.warn(`Could not back up damaged study data (${STORAGE_KEY}).`, backupError);
    }
    console.warn(`Saved study data is damaged (${STORAGE_KEY}); preserved a backup.`, error);
    return null;
  }
    // Fill any keys added after the state was saved from the seed, and refresh
    // objective content (explanations, pages) from the seed while preserving
    // the student's mastery and last score per objective id.
    const seed = buildSeedState();
    const savedObjectives = parsed.objectives ?? [];
    const persistedById = new Map(savedObjectives.map((o) => [o.id, o]));
    const seedIds = new Set(seed.objectives.map((o) => o.id));
    const objectives = [
      ...seed.objectives.map((fresh) => {
        const saved = persistedById.get(fresh.id);
        return saved
          ? { ...fresh, mastery: saved.mastery, lastScore: saved.lastScore }
          : fresh;
      }),
      // Keep any rep-synced objectives that are not part of the seed.
      ...savedObjectives.filter((o) => !seedIds.has(o.id)),
    ];
    return {
      ...seed,
      ...parsed,
      profile: parsed.profile
        ? { ...seed.profile, ...parsed.profile, guardianEmail: undefined, guardianConsentGiven: false, onboarded: parsed.profile.isUnder18 ? false : parsed.profile.onboarded }
        : seed.profile,
      syncSubmissions: (parsed.syncSubmissions ?? []).map((saved) => {
        const old = saved as SyncScopeSubmission & { parsedObjectives?: StudyObjective[] };
        return {
          id: old.id,
          campusId: old.campusId,
          grade: old.grade,
          subjectCode: old.subjectCode,
          submittedBy: old.submittedBy,
          objectiveCount: old.objectiveCount ?? old.parsedObjectives?.length ?? 0,
          createdAt: old.createdAt,
          status: "draft" as const,
        };
      }),
      readLessons: parsed.readLessons ?? {},
      tourSeen: parsed.tourSeen ?? false,
      objectives,
    };
}

// ---------------------------------------------------------------------------
// Pure state transitions
// ---------------------------------------------------------------------------

function applyAttemptResult(state: CryonexState, params: AttemptResultParams, nowIso: string): CryonexState {
  const { objectiveId, variantId, result } = params;
  const objective = state.objectives.find((o) => o.id === objectiveId);

  // Ignore results for variants that do not belong to this objective.
  if (!objective || !objective.variants.some((v) => v.id === variantId)) {
    return state;
  }

  const existingCard = state.fsrsCards.find((c) => c.objectiveId === objectiveId);
  const card: FsrsCardState = { ...result.nextReviewCard, lastReviewAt: nowIso };
  const isLeech = card.isLeech;

  let mastery: StudyObjective["mastery"];
  if (isLeech) {
    mastery = "leech";
  } else if (result.verdict === "Exam-Ready") {
    mastery = "exam_ready";
  } else {
    mastery = "shaky";
  }

  const fsrsCards = existingCard
    ? state.fsrsCards.map((c) => (c.objectiveId === objectiveId ? card : c))
    : [...state.fsrsCards, card];

  const objectives = state.objectives.map((o) =>
    o.id === objectiveId
      ? { ...o, mastery, lastScore: { awarded: result.marksAwarded, total: result.maxMarks } }
      : o,
  );

  // Auto-log the dropped mark. Repeat errors on the same objective bump the lapse count.
  let mistakes = state.mistakes;
  if (result.loggedToLedger && result.primaryErrorTag) {
    const errorTag = result.primaryErrorTag;
    const whatWentWrong =
      result.rubricTicks
        .filter((tick) => !tick.awarded)
        .map((tick) => tick.reason)
        .join(" ") || result.fixRule;
    const existing = mistakes.find(
      (m) => m.objectiveId === objectiveId && m.errorTag === errorTag && m.status !== "resolved",
    );

    if (existing) {
      const nextLapses = existing.lapses + 1;
      mistakes = mistakes.map((m) =>
        m.id === existing.id
          ? {
              ...m,
              lapses: nextLapses,
              whatWentWrong,
              fixRule: result.fixRule,
              nextRedoAt: result.nextReviewIso,
              status: m.status === "quarantined" || nextLapses >= LEECH_LAPSES ? "quarantined" : "active",
            }
          : m,
      );
    } else {
      mistakes = [
        ...mistakes,
        {
          id: newId("mistake"),
          objectiveId,
          subjectCode: objective.subjectCode,
          objectiveTitle: objective.title,
          errorTag,
          whatWentWrong,
          fixRule: result.fixRule,
          lapses: 1,
          nextRedoAt: result.nextReviewIso,
          resolvedCount: 0,
          status: "active",
        },
      ];
    }
  }

  return { ...state, objectives, fsrsCards, mistakes };
}

function applyFeynmanResult(state: CryonexState, objectiveId: string, diff: FeynmanDiffResult, nowIso: string): CryonexState {
  const objective = state.objectives.find((o) => o.id === objectiveId);
  if (!objective) {
    return state;
  }

  const card = state.fsrsCards.find((c) => c.objectiveId === objectiveId);
  const isLeech = card?.isLeech ?? false;
  const clean = diff.coveragePercent >= 85 && diff.misconceptions.length === 0;

  let mastery: StudyObjective["mastery"];
  if (isLeech) {
    mastery = "leech";
  } else if (clean) {
    mastery = "exam_ready";
  } else {
    mastery = "shaky";
  }

  const objectives = state.objectives.map((o) => (o.id === objectiveId ? { ...o, mastery } : o));

  // A factual misconception pins the objective to the top of Today's Queue.
  let fsrsCards = state.fsrsCards;
  if (diff.misconceptions.length > 0) {
    const pinned = card ? { ...card, dueAt: nowIso } : blankCard(objectiveId, nowIso);
    fsrsCards = card
      ? state.fsrsCards.map((c) => (c.objectiveId === objectiveId ? pinned : c))
      : [...state.fsrsCards, pinned];
  }

  return { ...state, objectives, fsrsCards };
}

function applyTriage(state: CryonexState, results: TriageResult[], nowIso: string): CryonexState {
  let next = state;

  for (const { objectiveId, correct, responseMs } of results) {
    if (correct === null) continue;
    const objective = next.objectives.find((o) => o.id === objectiveId);
    if (!objective) {
      continue;
    }

    const card = next.fsrsCards.find((c) => c.objectiveId === objectiveId);
    const isLeech = card?.isLeech ?? false;

    let mastery: StudyObjective["mastery"] = objective.mastery;
    if (correct && responseMs <= TRIAGE_FAST_MS) {
      mastery = isLeech ? "leech" : "exam_ready";
    } else if (!isLeech && (objective.mastery === "untested" || !correct)) {
      mastery = "shaky";
    }

    const objectives = next.objectives.map((o) => (o.id === objectiveId ? { ...o, mastery } : o));

    // Misses pin to the top of Today's Queue.
    let fsrsCards = next.fsrsCards;
    if (!correct) {
      const pinned = card ? { ...card, dueAt: nowIso } : blankCard(objectiveId, nowIso);
      fsrsCards = card
        ? next.fsrsCards.map((c) => (c.objectiveId === objectiveId ? pinned : c))
        : [...next.fsrsCards, pinned];
    }

    next = { ...next, objectives, fsrsCards };
  }

  return next;
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

const CryonexContext = createContext<CryonexStore | null>(null);

export function CryonexProvider({ children }: { children: ReactNode }) {
  // Start from the seed on both server and client so the first render matches.
  const [state, setState] = useState<CryonexState>(buildSeedState);
  const [hydrated, setHydrated] = useState(false);

  // Load saved state once after mount. This must be an effect because
  // localStorage does not exist during server rendering.
  useEffect(() => {
    const persisted = readPersistedState();
    if (persisted) {
      setState(persisted);
    }
    setHydrated(true);
  }, []);

  // Only write after hydration, so the seed never overwrites saved progress.
  useEffect(() => {
    if (!hydrated) {
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn(`Could not persist study data (${STORAGE_KEY}).`, error);
    }
  }, [hydrated, state]);

  const completeOnboarding = useCallback((profileUpdate: Partial<StudentProfile>) => {
    setState((prev) => {
      const profile = { ...prev.profile, ...profileUpdate };
      // This demo has no trusted guardian verification path.
      return { ...prev, profile: { ...profile, guardianEmail: undefined, guardianConsentGiven: false, onboarded: !profile.isUnder18 } };
    });
  }, []);

  const submitAttemptResult = useCallback((params: AttemptResultParams) => {
    const nowIso = new Date().toISOString();
    setState((prev) => applyAttemptResult(prev, params, nowIso));
  }, []);

  const logFeynmanResult = useCallback((objectiveId: string, diff: FeynmanDiffResult) => {
    const nowIso = new Date().toISOString();
    setState((prev) => applyFeynmanResult(prev, objectiveId, diff, nowIso));
  }, []);

  const applyTriageResults = useCallback((results: TriageResult[]) => {
    const nowIso = new Date().toISOString();
    setState((prev) => applyTriage(prev, results, nowIso));
  }, []);

  const publishRepSyncObjectives = useCallback((payload: RepSyncPayload): SyncScopeSubmission => {
    if (!hydrated) throw new Error("Study data is still loading. Try again in a moment.");
    const submission: SyncScopeSubmission = {
      id: newId("sync"),
      campusId: payload.campusId,
      grade: payload.grade,
      subjectCode: payload.subjectCode,
      submittedBy: payload.submittedBy,
      objectiveCount: payload.objectives.length,
      createdAt: new Date().toISOString(),
      status: "draft",
    };

    // Re-publishing an objective updates its text but keeps the student's mastery.
    const incoming = new Map(payload.objectives.map((o) => [o.id, o]));
    const merged = state.objectives.map((existing) => {
      const update = incoming.get(existing.id);
      if (!update) return existing;
      incoming.delete(existing.id);
      return { ...update, mastery: existing.mastery, lastScore: existing.lastScore };
    });
    const next = {
      ...state,
      objectives: [...merged, ...incoming.values()],
      syncSubmissions: [...state.syncSubmissions, submission],
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      throw new Error("Could not save this import on the device. Free browser storage, then try again.");
    }
    setState(next);

    return submission;
  }, [hydrated, state]);

  const addScheduleBlock = useCallback((block: NewScheduleBlock): ScheduleBlock => {
    const created: ScheduleBlock = { ...block, id: newId("blk") };
    setState((prev) => ({ ...prev, scheduleBlocks: [...prev.scheduleBlocks, created] }));
    return created;
  }, []);

  const toggleExercise = useCallback((key: string) => {
    setState((prev) => ({
      ...prev,
      completedExercises: {
        ...prev.completedExercises,
        [key]: !prev.completedExercises[key],
      },
    }));
  }, []);

  const toggleLessonRead = useCallback((objectiveId: string) => {
    setState((prev) => ({
      ...prev,
      readLessons: {
        ...prev.readLessons,
        [objectiveId]: !prev.readLessons[objectiveId],
      },
    }));
  }, []);

  const markTourSeen = useCallback(() => {
    setState((prev) => (prev.tourSeen ? prev : { ...prev, tourSeen: true }));
  }, []);

  const reopenTour = useCallback(() => {
    setState((prev) => ({ ...prev, tourSeen: false }));
  }, []);

  const resetDemoData = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors. The in-memory state still resets below.
    }
    setState(buildSeedState());
  }, []);

  const value = useMemo<CryonexStore>(
    () => ({
      ...state,
      hydrated,
      completeOnboarding,
      submitAttemptResult,
      logFeynmanResult,
      applyTriageResults,
      publishRepSyncObjectives,
      addScheduleBlock,
      toggleExercise,
      toggleLessonRead,
      markTourSeen,
      reopenTour,
      resetDemoData,
    }),
    [
      state,
      hydrated,
      completeOnboarding,
      submitAttemptResult,
      logFeynmanResult,
      applyTriageResults,
      publishRepSyncObjectives,
      addScheduleBlock,
      toggleExercise,
      toggleLessonRead,
      markTourSeen,
      reopenTour,
      resetDemoData,
    ],
  );

  return createElement(CryonexContext.Provider, { value }, children);
}

export function useCryonexStore(): CryonexStore {
  const store = useContext(CryonexContext);
  if (!store) {
    throw new Error("useCryonexStore must be used inside <CryonexProvider>.");
  }
  return store;
}
