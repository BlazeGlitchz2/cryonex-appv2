import { NextResponse } from "next/server";
import { evaluateFeynmanLocally } from "@/lib/grader/local-autopsy";
import { FeynmanRequestSchema } from "@/lib/schemas/autopsy";

export async function POST(request: Request): Promise<NextResponse> {
  const body: unknown = await request.json().catch(() => null);
  const parsed = FeynmanRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid Feynman request." }, { status: 400 });
  }

  const result = evaluateFeynmanLocally(parsed.data);
  return NextResponse.json(result, { status: 200 });
}
