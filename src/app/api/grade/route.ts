import { NextResponse } from "next/server";
import { gradeAttemptLocally } from "@/lib/grader/local-autopsy";
import { AttemptSubmissionSchema } from "@/lib/schemas/autopsy";

export async function POST(request: Request): Promise<NextResponse> {
  const body: unknown = await request.json().catch(() => null);
  const parsed = AttemptSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({
      error: parsed.error.issues[0]?.message || "Cold-Attempt Gate locked: enter real working or handwriting first.",
      code: "COLD_ATTEMPT_LOCKED",
    }, { status: 400 });
  }

  const result = gradeAttemptLocally(parsed.data);
  return NextResponse.json(result, { status: 200 });
}
