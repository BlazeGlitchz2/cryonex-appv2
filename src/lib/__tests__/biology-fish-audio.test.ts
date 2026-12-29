// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/study-audio/route";

const origin = "http://127.0.0.1:3010";
const local = { host: "127.0.0.1:3010", origin, "content-type": "application/json" };

function req(body: object) {
  return new Request(origin + "/api/study-audio", {
    method: "POST",
    headers: local,
    body: JSON.stringify(body),
  });
}

function fakeMp3() {
  return new Response("ID3" + "A".repeat(120));
}

describe("Fish Audio integration for Biology chapters, sections & worksheets", () => {
  const upstream = vi.fn<typeof fetch>();

  beforeEach(() => {
    vi.stubGlobal("fetch", upstream.mockReset());
    vi.stubEnv("FISH_AUDIO_API_KEY", "unit-test-only");
    vi.stubEnv("CRYONEX_FISH_LOCAL", "1");
    vi.stubEnv("CRYONEX_FISH_HOSTED", "");
    vi.stubEnv("VERCEL", "");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("streams approved Fish Audio clips for Biology chapter overview, per-section audio, and worked solutions", async () => {
    upstream.mockImplementation(async () => fakeMp3());

    // 1. Biology chapter overview (step 0) with Adam
    const chRes = await POST(
      req({ lessonId: "bio-ch6-plant", section: "chapter", step: 0, voice: "adam", chunk: 0 }),
    );
    expect(chRes.status).toBe(200);
    expect(chRes.headers.get("content-type")).toBe("audio/mpeg");
    const chBody = JSON.parse(String(upstream.mock.calls.at(-1)?.[1]?.body));
    expect(chBody.text).toContain("Chapter 6: Plant nutrition");
    expect(chBody.language).toBe("en");

    // 2. Biology individual section 4.1 (step 1) with Sarah
    const secRes = await POST(
      req({ lessonId: "bio-ch4-molecules", section: "chapter", step: 1, voice: "sarah", chunk: 0 }),
    );
    expect(secRes.status).toBe(200);
    const secBody = JSON.parse(String(upstream.mock.calls.at(-1)?.[1]?.body));
    expect(secBody.text).toContain("Section 4.1");

    // 3. Biology worksheet worked solution with Adam
    const wsRes = await POST(
      req({ lessonId: "bio-ws-5-mcq-2", section: "worksheet", step: 1, voice: "adam", chunk: 0 }),
    );
    expect(wsRes.status).toBe(200);
    const wsBody = JSON.parse(String(upstream.mock.calls.at(-1)?.[1]?.body));
    expect(wsBody.text).toContain("Worked solution for Question 2");

    // 4. Rejects out-of-range section step cleanly
    const badRes = await POST(
      req({ lessonId: "bio-ch4-molecules", section: "chapter", step: 9, voice: "adam", chunk: 0 }),
    );
    expect(badRes.status).toBe(400);
  });
});
