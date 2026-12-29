import { afterEach, describe, expect, it, vi } from "vitest";
import { resolveStudyContext } from "@/lib/study-chat-context";
import { POST } from "@/app/api/study-chat/route";

const ENV_KEYS = [
  "GOOGLE_GENERATIVE_AI_API_KEY",
  "GOOGLE_AI_API_KEY",
  "GEMINI_API_KEY",
  "OPENROUTER_API_KEY",
  "VLY_OPENROUTER_API_KEY",
  "GROQ_API_KEY",
  "CEREBRAS_API_KEY",
  "OPENAI_API_KEY",
  "ANTHROPIC_API_KEY",
] as const;

describe("Realtime AI Study Tutor chat context & live SSE API", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    for (const k of ENV_KEYS) delete process.env[k];
  });

  it("resolves Biology chapter & worksheet context automatically from URL", () => {
    const ch5 = resolveStudyContext({
      pathname: "/books/bio-david-sang-4e",
      search: "?lesson=bio-ch5-enzymes",
    });
    expect(ch5.subject).toBe("biology");
    expect(ch5.chapterNumber).toBe(5);
    expect(ch5.isWorksheet).toBe(false);
    expect(ch5.systemContext).toContain("CHAPTER 5: Enzymes");

    const ws7 = resolveStudyContext({
      pathname: "/biology/worksheets",
      hash: "#chapter-7",
    });
    expect(ws7.subject).toBe("biology");
    expect(ws7.chapterNumber).toBe(7);
    expect(ws7.isWorksheet).toBe(true);
    expect(ws7.systemContext).toContain("WORKSHEET: Chapter 7");
  });

  it("rejects invalid payloads with 400 and fails explicitly with 503 when no API key is configured", async () => {
    const badReq = new Request("http://localhost/api/study-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [], context: { pathname: "/" } }),
    });
    const badRes = await POST(badReq);
    expect(badRes.status).toBe(400);

    for (const k of ENV_KEYS) delete process.env[k];
    const noKeyReq = new Request("http://localhost/api/study-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [{ role: "user", content: "What is an enzyme?" }],
        context: { pathname: "/biology/worksheets", hash: "#chapter-5" },
      }),
    });
    const noKeyRes = await POST(noKeyReq);
    expect(noKeyRes.status).toBe(503);
  });

  it("streams live Gemini SSE tokens when GEMINI_API_KEY is present", async () => {
    process.env.GEMINI_API_KEY = "test-key";
    const encoder = new TextEncoder();
    const fakeStream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              candidates: [{ content: { parts: [{ text: "Enzymes are biological catalysts." }] } }],
            })}\n\n`,
          ),
        );
        controller.close();
      },
    });
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(fakeStream, {
        status: 200,
        headers: { "Content-Type": "text/event-stream" },
      }),
    );

    const req = new Request("http://localhost/api/study-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [{ role: "user", content: "What is an enzyme?" }],
        context: { pathname: "/books/bio-david-sang-4e", search: "?lesson=bio-ch5-enzymes" },
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/event-stream");
    const body = await res.text();
    expect(body).toContain('"mode":"live"');
    expect(body).toContain("Enzymes are biological catalysts.");
    expect(body).toContain('"done":true');
  });
});
