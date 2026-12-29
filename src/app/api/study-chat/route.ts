import { NextResponse } from "next/server";
import { z } from "zod";
import {
  buildGroundedFallbackReply,
  resolveStudyContext,
} from "@/lib/study-chat-context";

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
] as const;

async function streamGemini(
  apiKey: string,
  systemPrompt: string,
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  controller: ReadableStreamDefaultController<Uint8Array>,
): Promise<boolean> {
  const custom = process.env.GEMINI_MODEL?.trim();
  const models = custom
    ? [custom, ...GEMINI_MODEL_CANDIDATES.filter((m) => m !== custom)]
    : [...GEMINI_MODEL_CANDIDATES];

  let res: Response | null = null;
  let activeModel = models[0];
  for (const model of models) {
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
      res = attempt;
      activeModel = model;
      break;
    }
  }
  if (!res || !res.body) return false;

  controller.enqueue(sseEncode({ mode: "live", provider: activeModel }));
  const reader = res.body.getReader();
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
        const parsed = JSON.parse(raw) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const delta = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
        if (delta) controller.enqueue(sseEncode({ delta }));
      } catch {
        // Ignore partial JSON frames
      }
    }
  }
  return true;
}

async function streamOpenAI(
  apiKey: string,
  systemPrompt: string,
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  controller: ReadableStreamDefaultController<Uint8Array>,
): Promise<boolean> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      stream: true,
      temperature: 0.35,
      max_tokens: 900,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
    }),
  });
  if (!res.ok || !res.body) return false;

  controller.enqueue(sseEncode({ mode: "live", provider: "OpenAI" }));
  const reader = res.body.getReader();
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
        const parsed = JSON.parse(raw) as {
          choices?: Array<{ delta?: { content?: string } }>;
        };
        const delta = parsed.choices?.[0]?.delta?.content;
        if (delta) controller.enqueue(sseEncode({ delta }));
      } catch {
        // Ignore partial frames
      }
    }
  }
  return true;
}

async function streamAnthropic(
  apiKey: string,
  systemPrompt: string,
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  controller: ReadableStreamDefaultController<Uint8Array>,
): Promise<boolean> {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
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
  if (!res.ok || !res.body) return false;

  controller.enqueue(sseEncode({ mode: "live", provider: "Claude" }));
  const reader = res.body.getReader();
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
      if (!raw) continue;
      try {
        const parsed = JSON.parse(raw) as {
          type?: string;
          delta?: { text?: string };
        };
        if (parsed.type === "content_block_delta" && parsed.delta?.text) {
          controller.enqueue(sseEncode({ delta: parsed.delta.text }));
        }
      } catch {
        // Ignore partial frames
      }
    }
  }
  return true;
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
  const openaiKey = process.env.OPENAI_API_KEY?.trim();
  const anthropicKey = process.env.ANTHROPIC_API_KEY?.trim();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        let streamed = false;
        if (geminiKey) {
          streamed = await streamGemini(geminiKey, systemPrompt, messages, controller).catch(() => false);
        }
        if (!streamed && openaiKey) {
          streamed = await streamOpenAI(openaiKey, systemPrompt, messages, controller).catch(() => false);
        }
        if (!streamed && anthropicKey) {
          streamed = await streamAnthropic(anthropicKey, systemPrompt, messages, controller).catch(() => false);
        }

        if (!streamed) {
          const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
          const reply = buildGroundedFallbackReply(lastUser, resolved);
          controller.enqueue(sseEncode({ mode: "notes", provider: "Study Notes" }));
          // Stream in smooth chunks for immediate realtime feel
          const words = reply.split(/(\s+)/);
          for (let i = 0; i < words.length; i += 4) {
            controller.enqueue(sseEncode({ delta: words.slice(i, i + 4).join("") }));
          }
        }
        controller.enqueue(sseEncode({ done: true }));
      } catch {
        controller.enqueue(
          sseEncode({
            delta: "Sorry, I hit a temporary snag. Try asking again in a moment.",
            done: true,
          }),
        );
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
