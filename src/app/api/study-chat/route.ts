import { NextResponse } from "next/server";
import { z } from "zod";
import { resolveStudyContext } from "@/lib/study-chat-context";

const ChatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(2000),
      }),
    )
    .min(1)
    .max(16),
  context: z.object({
    pathname: z.string().max(300).default("/"),
    search: z.string().max(300).optional(),
    hash: z.string().max(120).optional(),
    pageTitle: z.string().max(200).optional(),
  }),
});

type ChatMsg = { role: "user" | "assistant"; content: string };

function buildSystemPrompt(contextText: string, label: string): string {
  return [
    "You are Cryonex Study Tutor, a crisp, encouraging Cambridge IGCSE (Grade 9 British) tutor.",
    `Current student location: ${label}.`,
    "Rules:",
    "1. Stay strictly within the Cambridge IGCSE 0610 / 0625 Grade 9 Study List. Do NOT introduce A-level jargon (never use peptide bonds, ATP, chlorosis, chyme, bolus, cellulase, or uracil).",
    "2. Be concise, clear, and exam-focused: use short bullet points, bold key Cambridge terms, and highlight [B1] mark-scheme phrases.",
    "3. When the student asks about a worksheet question (e.g. Q4 or Structured Q2), walk through the logic step-by-step and state why wrong options fail.",
    "4. If the student asks to be quizzed, ask 2–3 short exam questions and wait for their answers before revealing the mark scheme.",
    "",
    "GROUNDED STUDY CONTEXT:",
    contextText.slice(0, 14_000),
  ].join("\n");
}

function sseEncode(data: Record<string, unknown>): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(data)}\n\n`);
}

const GEMINI_MODEL_CANDIDATES = [
  "gemini-3.8-flash",
  "gemini-flash-latest",
  "gemini-2.5-flash",
  "gemini-2.0-flash",
] as const;

async function openGeminiStream(
  apiKey: string,
  systemPrompt: string,
  messages: ChatMsg[],
  errors: string[],
): Promise<{ res: Response; label: string } | null> {
  const custom = process.env.GEMINI_MODEL?.trim();
  const models = custom
    ? [custom, ...GEMINI_MODEL_CANDIDATES.filter((m) => m !== custom)]
    : [...GEMINI_MODEL_CANDIDATES];

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`;
      const attempt = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: messages.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          })),
          generationConfig: { temperature: 0.35, maxOutputTokens: 900 },
        }),
      });
      if (attempt.ok && attempt.body) {
        return { res: attempt, label: model };
      }
      errors.push(`Gemini(${model}): HTTP ${attempt.status}`);
      if (attempt.status === 401 || attempt.status === 403) break;
    } catch {
      errors.push(`Gemini(${model}): network error`);
      break;
    }
  }
  return null;
}

async function openOpenAICompatStream(
  name: string,
  endpoint: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  messages: ChatMsg[],
  errors: string[],
  extraHeaders?: Record<string, string>,
): Promise<{ res: Response; label: string } | null> {
  try {
    const attempt = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        ...extraHeaders,
      },
      body: JSON.stringify({
        model,
        stream: true,
        temperature: 0.35,
        max_tokens: 900,
        messages: [{ role: "system", content: systemPrompt }, ...messages],
      }),
    });
    if (attempt.ok && attempt.body) {
      return { res: attempt, label: `${name} · ${model.split("/").pop()}` };
    }
    errors.push(`${name}: HTTP ${attempt.status}`);
  } catch {
    errors.push(`${name}: network error`);
  }
  return null;
}

async function openAnthropicStream(
  apiKey: string,
  systemPrompt: string,
  messages: ChatMsg[],
  errors: string[],
): Promise<{ res: Response; label: string } | null> {
  try {
    const attempt = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 900,
        stream: true,
        system: systemPrompt,
        messages,
      }),
    });
    if (attempt.ok && attempt.body) {
      return { res: attempt, label: "Claude Haiku" };
    }
    errors.push(`Anthropic: HTTP ${attempt.status}`);
  } catch {
    errors.push("Anthropic: network error");
  }
  return null;
}

async function pipeProviderSSE(
  res: Response,
  format: "gemini" | "openai" | "anthropic",
  label: string,
  controller: ReadableStreamDefaultController<Uint8Array>,
) {
  controller.enqueue(sseEncode({ mode: "live", provider: label }));
  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.startsWith("data:")) continue;
      const raw = line.slice(5).trim();
      if (!raw || raw === "[DONE]") continue;
      try {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        let delta: string | undefined;
        if (format === "gemini") {
          const cands = parsed.candidates as Array<{ content?: { parts?: Array<{ text?: string }> } }> | undefined;
          delta = cands?.[0]?.content?.parts?.[0]?.text;
        } else if (format === "openai") {
          const choices = parsed.choices as Array<{ delta?: { content?: string } }> | undefined;
          delta = choices?.[0]?.delta?.content;
        } else {
          if (parsed.type === "content_block_delta") {
            delta = (parsed.delta as { text?: string } | undefined)?.text;
          }
        }
        if (delta) controller.enqueue(sseEncode({ delta }));
      } catch {
        // Ignore partial frames
      }
    }
  }
}

export async function POST(request: Request): Promise<Response> {
  const body: unknown = await request.json().catch(() => null);
  const parsed = ChatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid chat request." },
      { status: 400 },
    );
  }

  const { messages, context } = parsed.data;
  const resolved = resolveStudyContext(context);
  const systemPrompt = buildSystemPrompt(resolved.systemContext, resolved.label);

  const geminiKey =
    process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    process.env.GOOGLE_AI_API_KEY?.trim() ||
    process.env.GEMINI_API_KEY?.trim();
  const openrouterKey =
    process.env.OPENROUTER_API_KEY?.trim() ||
    process.env.VLY_OPENROUTER_API_KEY?.trim();
  const groqKey = process.env.GROQ_API_KEY?.trim();
  const cerebrasKey = process.env.CEREBRAS_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();
  const anthropicKey = process.env.ANTHROPIC_API_KEY?.trim();

  const errors: string[] = [];
  let chosen: { res: Response; label: string; format: "gemini" | "openai" | "anthropic" } | null = null;

  if (geminiKey) {
    const hit = await openGeminiStream(geminiKey, systemPrompt, messages, errors);
    if (hit) chosen = { ...hit, format: "gemini" };
  }
  if (!chosen && openrouterKey) {
    const hit = await openOpenAICompatStream(
      "OpenRouter",
      "https://openrouter.ai/api/v1/chat/completions",
      openrouterKey,
      "google/gemini-2.5-flash",
      systemPrompt,
      messages,
      errors,
      { "HTTP-Referer": "https://www.cryonex.app", "X-Title": "Cryonex Study" },
    );
    if (hit) chosen = { ...hit, format: "openai" };
  }
  if (!chosen && groqKey) {
    const hit = await openOpenAICompatStream(
      "Groq",
      "https://api.groq.com/openai/v1/chat/completions",
      groqKey,
      "llama-3.3-70b-versatile",
      systemPrompt,
      messages,
      errors,
    );
    if (hit) chosen = { ...hit, format: "openai" };
  }
  if (!chosen && cerebrasKey) {
    const hit = await openOpenAICompatStream(
      "Cerebras",
      "https://api.cerebras.ai/v1/chat/completions",
      cerebrasKey,
      "llama-3.3-70b",
      systemPrompt,
      messages,
      errors,
    );
    if (hit) chosen = { ...hit, format: "openai" };
  }
  if (!chosen && openaiKey) {
    const hit = await openOpenAICompatStream(
      "OpenAI",
      "https://api.openai.com/v1/chat/completions",
      openaiKey,
      "gpt-4o-mini",
      systemPrompt,
      messages,
      errors,
    );
    if (hit) chosen = { ...hit, format: "openai" };
  }
  if (!chosen && anthropicKey) {
    const hit = await openAnthropicStream(anthropicKey, systemPrompt, messages, errors);
    if (hit) chosen = { ...hit, format: "anthropic" };
  }

  if (!chosen) {
    const detail =
      errors.length > 0
        ? `Live AI API failed (${errors.join(", ")}). Update your GEMINI_API_KEY in Vercel.`
        : "No AI API key configured on this server. Add GEMINI_API_KEY in Vercel Environment Variables.";
    return NextResponse.json({ error: detail }, { status: 503 });
  }

  const active = chosen;
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        await pipeProviderSSE(active.res, active.format, active.label, controller);
        controller.enqueue(sseEncode({ done: true }));
      } catch {
        controller.enqueue(sseEncode({ delta: "\n\n[Stream interrupted]", done: true }));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
