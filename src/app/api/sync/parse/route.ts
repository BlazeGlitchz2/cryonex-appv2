import { NextResponse } from "next/server";
import { ScopeParseRequestSchema } from "@/lib/schemas/autopsy";
import { parseTeacherScopeText } from "@/lib/sync/scope-parser";

export async function POST(request: Request): Promise<NextResponse> {
  const body: unknown = await request.json().catch(() => null);
  const parsed = ScopeParseRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid scope request." }, { status: 400 });
  }

  const { rawText, subjectCode, examWindowId } = parsed.data;
  const objectives = parseTeacherScopeText(rawText, subjectCode, examWindowId);
  return NextResponse.json({ objectives }, { status: 200 });
}
