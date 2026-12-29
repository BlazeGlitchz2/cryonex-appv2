import { describe, expect, it } from "vitest";
import {
  buildGroundedFallbackReply,
  resolveStudyContext,
} from "@/lib/study-chat-context";
import { POST } from "@/app/api/study-chat/route";

describe("Realtime AI Study Tutor chat context & SSE API", () => {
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

  it("answers worksheet question lookups and topic keywords via grounded fallback", () => {
    const ws4 = resolveStudyContext({
      pathname: "/biology/worksheets",
      hash: "#chapter-4",
    });
    const q1 = buildGroundedFallbackReply("Explain Q1", ws4);
    expect(q1).toContain("Q1");
    expect(q1).toContain("Answer:");

    const traps = buildGroundedFallbackReply("What are the top traps?", ws4);
    expect(traps).toContain("Write [B1]");
  });

  it("streams SSE responses from POST /api/study-chat and rejects invalid payloads", async () => {
    const badReq = new Request("http://localhost/api/study-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [], context: { pathname: "/" } }),
    });
    const badRes = await POST(badReq);
    expect(badRes.status).toBe(400);

    const req = new Request("http://localhost/api/study-chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [{ role: "user", content: "Explain Q1" }],
        context: { pathname: "/biology/worksheets", hash: "#chapter-5" },
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/event-stream");
    const body = await res.text();
    expect(body).toContain("data:");
    expect(body).toContain('"done":true');
  });
});
