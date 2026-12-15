import { NextResponse } from "next/server";
import { ScopeParseRequestSchema } from "@/lib/schemas/autopsy";
import { parseTeacherScopeText } from "@/lib/sync/scope-parser";

export async function POST(request: Request): Promise<NextResponse> {
  const raw = await request.text().catch(() => "");
  if (new TextEncoder().encode(raw).byteLength > 52_000) {
    return NextResponse.json({ error: "Scope payload is too large; limit it to 50 KB." }, { status: 413 });
  }
  const body: unknown = await Promise.resolve().then(() => JSON.parse(raw)).catch(() => null);
  const parsed = ScopeParseRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid scope request." }, { status: 400 });
  }

  const { rawText, subjectCode, examWindowId } = parsed.data;
  const objectives = parseTeacherScopeText(rawText, subjectCode, examWindowId).slice(0, 200);
  return NextResponse.json({ objectives }, { status: 200 });
}
