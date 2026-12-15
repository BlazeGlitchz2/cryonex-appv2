import { NextResponse } from "next/server";
import { z } from "zod";
import { SEED_OBJECTIVES } from "@/lib/data/seed-objectives.server";

const requestSchema = z.object({
  answers: z.array(z.object({
    objectiveId: z.string().min(1).max(200),
    answer: z.string().max(2_000),
    responseMs: z.number().finite().min(0).max(180_000),
  }).strict()).max(5),
}).strict();

const normalize = (value: string) => value.normalize("NFKC").toLowerCase()
  .replace(/[٠-٩۰-۹]/g, (digit) => String.fromCharCode(digit.charCodeAt(0) + (digit >= "۰" ? -1584 : -1632)))
  .replace(/[^\p{L}\p{M}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();

const containsPhrase = (answer: string, expected: string) => {
  const given = ` ${normalize(answer)} `;
  const phrase = ` ${normalize(expected)} `;
  return phrase.trim().length > 0 && given.includes(phrase);
};

export async function POST(request: Request): Promise<NextResponse> {
  const raw = await request.text().catch(() => "");
  if (new TextEncoder().encode(raw).byteLength > 12_000) {
    return NextResponse.json({ error: "Diagnostic payload is too large." }, { status: 413 });
  }
  const body: unknown = await Promise.resolve().then(() => JSON.parse(raw)).catch(() => null);
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid diagnostic answers." }, { status: 400 });

  const results = parsed.data.answers.map(({ objectiveId, answer, responseMs }) => {
    const objective = SEED_OBJECTIVES.find((item) => item.id === objectiveId);
    const criteria = objective?.variants[0]?.rubric ?? [];
    const supported = criteria.length > 0 && criteria.every((criterion) =>
      criterion.expectedKeywords.length > 0 || criterion.numericTarget !== undefined || Boolean(criterion.requiredUnit),
    );
    const normalizedAnswer = normalize(answer);
    const passed = !supported ? null : normalizedAnswer.length < 2 ? false : criteria.every((criterion) => {
      const keywordsPresent = criterion.expectedKeywords.every((keyword) =>
        containsPhrase(answer, keyword) || (criterion.keywordAlternatives?.[keyword] ?? []).some((alternative) => containsPhrase(answer, alternative)),
      );
      const digits = answer.replace(/[٠-٩۰-۹]/g, (digit) => String.fromCharCode(digit.charCodeAt(0) + (digit >= "۰" ? -1584 : -1632)));
      const numberPresent = criterion.numericTarget === undefined || (digits.match(/[-+]?\d+(?:\.\d+)?/g) ?? [])
        .some((value) => Math.abs(Number(value) - criterion.numericTarget!) <= (criterion.tolerance ?? 0));
      const unitPresent = !criterion.requiredUnit || containsPhrase(answer, criterion.requiredUnit);
      return keywordsPresent && numberPresent && unitPresent;
    });
    return { objectiveId, passed, responseMs };
  });

  return NextResponse.json({ results });
}
