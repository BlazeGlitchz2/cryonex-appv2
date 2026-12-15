import { describe, expect, it } from "vitest";
import type { StudyObjective } from "../types/cryonex";
import {
  computeReadinessPercent,
  createInitialFsrsCard,
  getDueRedos,
  ratingFromScore,
  scheduleObjectiveReview,
} from "../fsrs/scheduler";

const now = new Date("2026-12-01T12:00:00.000Z");
const oneDay = 24 * 60 * 60 * 1000;

describe("FSRS scheduling", () => {
  it.each([
    ["2026-12-02T12:00:00.000Z", "2026-12-02T00:00:00.000Z"],
    ["2026-12-01T18:00:00.000Z", "2026-12-01T06:00:00.000Z"],
  ])("clamps the due date twelve hours before an upcoming exam at %s", (examDate, expected) => {
    const card = createInitialFsrsCard("force", now);
    const review = scheduleObjectiveReview(card, 4, examDate, now);

    expect(review.dueAt).toBe(expected);
    expect(review.clampedByExamDate).toBe(true);
    expect(card.dueAt).toBe(now.toISOString());
  });

  it("skips the cap for an exam that has passed", () => {
    const card = createInitialFsrsCard("force", now);
    const review = scheduleObjectiveReview(card, 4, "2026-11-30T12:00:00.000Z", now);

    expect(Date.parse(review.dueAt)).toBeGreaterThan(now.getTime());
    expect(review.clampedByExamDate).toBe(false);
  });

  it("quarantines an objective on its third lapse and keeps its next redo within 24 hours", () => {
    const examDate = "2027-06-01T00:00:00.000Z";
    let card = scheduleObjectiveReview(createInitialFsrsCard("force", now), 4, examDate, now);

    for (const lapses of [1, 2, 3]) {
      card = scheduleObjectiveReview(card, 1, examDate, new Date(card.dueAt));
      expect(card.lapses).toBe(lapses);
      expect(card.isLeech).toBe(lapses === 3);
      if (lapses < 3) card = scheduleObjectiveReview(card, 4, examDate, new Date(card.dueAt));
    }

    const nextReviewAt = new Date(card.dueAt);
    const review = scheduleObjectiveReview(card, 4, examDate, nextReviewAt);

    expect(review.isLeech).toBe(true);
    expect(Date.parse(review.dueAt)).toBeLessThanOrEqual(nextReviewAt.getTime() + oneDay);
    expect(review.clampedByExamDate).toBe(false);
  });

  it("returns due cards in due order, including cards due now", () => {
    const dueNow = createInitialFsrsCard("force", now);
    const overdue = createInitialFsrsCard("mass", new Date(now.getTime() - oneDay));
    const future = createInitialFsrsCard("speed", new Date(now.getTime() + oneDay));

    expect(getDueRedos([dueNow, future, overdue], now)).toEqual([overdue, dueNow]);
  });
});

describe("scores and readiness", () => {
  it.each([[0, 1], [49, 1], [50, 2], [74, 2], [75, 3], [99, 3], [100, 4]])(
    "maps %i percent to rating %i",
    (score, rating) => expect(ratingFromScore(score, 100)).toBe(rating),
  );

  it("rounds the share of exam-ready objectives and returns zero for an empty scope", () => {
    const objective: StudyObjective = {
      id: "force",
      subjectCode: "physics_0625",
      examWindowId: "exam",
      syllabusCode: "1.5",
      unitName: "Mechanics",
      title: "Forces",
      mastery: "exam_ready",
      sniperCard: {
        formulaOrDefinition: "Force = mass × acceleration",
        siUnits: "N",
        commonTrap: "Use mass in kg.",
        commandWordHint: "Show the substitution.",
      },
      rubricKeywords: ["mass", "acceleration"],
      variants: [],
    };

    expect(computeReadinessPercent([])).toBe(0);
    expect(computeReadinessPercent([objective])).toBe(100);
    expect(computeReadinessPercent([
      objective,
      { ...objective, id: "mass", mastery: "leech" },
      { ...objective, id: "speed", mastery: "untested" },
    ])).toBe(33);
  });
});
