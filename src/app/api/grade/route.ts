import { NextResponse } from "next/server";
import { gradeAttemptLocally } from "@/lib/grader/local-autopsy";
import { AttemptSubmissionSchema } from "@/lib/schemas/autopsy";
import { selfCheck } from "@/lib/grader/answer-checks";
import { SEED_EXAM_WINDOWS } from "@/lib/data/alhussan-seed";
import { SEED_OBJECTIVES } from "@/lib/data/seed-objectives.server";
import { minimumAttemptLength } from "@/lib/grader/answer-checks";

export async function POST(request: Request): Promise<NextResponse> {
  const raw = await request.text().catch(() => "");
  if (new TextEncoder().encode(raw).byteLength > 5_250_000) {
    return NextResponse.json({ error: "Attempt payload is too large." }, { status: 413 });
  }
  const body: unknown = await Promise.resolve().then(() => JSON.parse(raw)).catch(() => null);
  const parsed = AttemptSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({
      error: parsed.error.issues[0]?.message || "Cold-Attempt Gate locked: enter real working or handwriting first.",
      code: "COLD_ATTEMPT_LOCKED",
    }, { status: 400 });
  }

  const submission = parsed.data;
  const objective = SEED_OBJECTIVES.find((item) => item.id === submission.objectiveId);
  const variant = objective?.variants.find((item) => item.id === submission.variantId);
  if (!objective || !variant || !variant.rubric || !variant.modelAnswer) {
    return NextResponse.json(selfCheck("This imported question is available for self-check only."));
  }
  if (submission.hasHandwritingInk || submission.photoDataUrl) {
    const canReleaseAnswer = submission.attemptText.trim().length >= minimumAttemptLength(submission.variantId);
    return NextResponse.json({
      ...selfCheck(canReleaseAnswer
        ? "Compare your handwriting with the example. No handwriting recognition is used."
        : "Write a short note about your attempt before opening the example."),
      ...(canReleaseAnswer ? { releasedAnswer: variant.modelAnswer } : {}),
    });
  }

  const examDate = SEED_EXAM_WINDOWS.find((window) => window.id === objective.examWindowId)?.examDate;
  const reviewCard = submission.reviewCard?.objectiveId === objective.id ? submission.reviewCard : undefined;
  const result = gradeAttemptLocally({
    ...submission,
    rubric: variant.rubric,
    modelAnswer: variant.modelAnswer,
    commandWord: variant.commandWord,
    marks: variant.marks,
    examDate,
    reviewCard,
  });
  return NextResponse.json({ ...result, releasedAnswer: variant.modelAnswer }, { status: 200 });
}
