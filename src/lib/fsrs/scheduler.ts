import { createEmptyCard, dateDiffInDays, fsrs, generatorParameters, Rating, State, type Card } from "ts-fsrs";
import type { FsrsCardState, StudyObjective } from "../types/cryonex";

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const LEECH_LAPSES = 3;

// A single step needs no step index in the persisted card state.
const scheduler = fsrs(generatorParameters({ learning_steps: ["1m"] }));

function toCardState(
  objectiveId: string,
  card: Card,
  elapsedDays = 0,
  clampedByExamDate = false,
): FsrsCardState {
  return {
    objectiveId,
    dueAt: card.due.toISOString(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsedDays,
    scheduledDays: card.scheduled_days,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    lastReviewAt: card.last_review?.toISOString(),
    isLeech: card.lapses >= LEECH_LAPSES,
    clampedByExamDate,
  };
}

export function createInitialFsrsCard(objectiveId: string, now = new Date()): FsrsCardState {
  return toCardState(objectiveId, createEmptyCard(now));
}

export function ratingFromScore(marksAwarded: number, maxMarks: number): 1 | 2 | 3 | 4 {
  if (maxMarks <= 0) return Rating.Again;

  const score = marksAwarded / maxMarks;
  if (score >= 1) return Rating.Easy;
  if (score >= 0.75) return Rating.Good;
  if (score >= 0.5) return Rating.Hard;
  return Rating.Again;
}

export function scheduleObjectiveReview(
  card: FsrsCardState,
  rating: 1 | 2 | 3 | 4,
  examDateIso: string,
  now = new Date(),
): FsrsCardState {
  const lastReview = card.lastReviewAt ? new Date(card.lastReviewAt) : undefined;
  const { card: reviewed } = scheduler.next({
    due: new Date(card.dueAt),
    stability: card.stability,
    difficulty: card.difficulty,
    scheduled_days: card.scheduledDays,
    learning_steps: 0,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: lastReview,
  }, now, rating);

  const nowMs = now.getTime();
  const examMs = Date.parse(examDateIso);
  const examCutoff = examMs > nowMs ? examMs - 12 * HOUR_MS : Infinity;
  const quarantineCutoff = reviewed.lapses >= LEECH_LAPSES ? nowMs + DAY_MS : Infinity;
  const redoAt = Math.min(reviewed.due.getTime(), quarantineCutoff);
  const dueAt = Math.min(redoAt, examCutoff);
  const elapsedDays = lastReview && card.state !== State.New ? dateDiffInDays(lastReview, now) : 0;

  return toCardState(card.objectiveId, {
    ...reviewed,
    due: new Date(dueAt),
    scheduled_days: Math.max(0, Math.floor((dueAt - nowMs) / DAY_MS)),
  }, elapsedDays, dueAt < redoAt);
}

export function getDueRedos(cards: FsrsCardState[], now = new Date()): FsrsCardState[] {
  const nowMs = now.getTime();

  return cards
    .filter((card) => Date.parse(card.dueAt) <= nowMs)
    .sort((left, right) => Date.parse(left.dueAt) - Date.parse(right.dueAt));
}

export function computeReadinessPercent(objectives: StudyObjective[]): number {
  if (objectives.length === 0) return 0;

  const ready = objectives.filter(({ mastery }) => mastery === "exam_ready").length;
  return Math.round(100 * ready / objectives.length);
}
