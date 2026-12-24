// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/study-audio/route";

const origin = "http://127.0.0.1:3010";
const local = { host: "127.0.0.1:3010", origin, "content-type": "application/json" };
const lesson = { lessonId: "phys-ch4-moments", section: "idea", voice: "adam", chunk: 0 };
function request(body: object, headers: Record<string, string> = {}) {
  return new Request(origin + "/api/study-audio", {
    method: "POST", headers: { ...local, ...headers }, body: JSON.stringify(body),
  });
}
function audio() { return new Response("ID3" + "X".repeat(90)); }

describe("personal-only Fish route", () => {
  const upstream = vi.fn<typeof fetch>();
  beforeEach(() => {
    vi.stubGlobal("fetch", upstream.mockReset());
    vi.stubEnv("FISH_AUDIO_API_KEY", "unit-test-only");
    vi.stubEnv("CRYONEX_FISH_LOCAL", "1");
    vi.stubEnv("CRYONEX_FISH_HOSTED", "");
    vi.stubEnv("VERCEL", "");
  });
  afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

  it("exposes only a capability and is off without both local opt-in and a key", async () => {
    const probe = new Request(origin, { headers: local });
    expect(await GET(probe).json()).toEqual({ fish: true, pairing: null });
    vi.stubEnv("CRYONEX_FISH_LOCAL", "");
    expect(await GET(probe).json()).toEqual({ fish: false, pairing: null });
    expect((await POST(request(lesson))).status).toBe(403);
    vi.stubEnv("CRYONEX_FISH_LOCAL", "1");
    vi.stubEnv("FISH_AUDIO_API_KEY", "");
    expect((await POST(request(lesson))).status).toBe(403);
    vi.stubEnv("FISH_AUDIO_API_KEY", "unit-test-only");
    vi.stubEnv("VERCEL", "1");
    expect((await POST(request(lesson))).status).toBe(403);
    expect(upstream).not.toHaveBeenCalled();
  });

  it("rejects non-local and cross-site requests", async () => {
    for (const headers of [
      { host: "example.com", origin: "https://example.com" },
      { host: "localhost.evil.example", origin: "http://localhost.evil.example" },
      { origin: "https://example.com" }, { origin: "" }, { origin: "null" },
      { "x-forwarded-host": "example.com" }, { "x-forwarded-for": "192.0.2.1" },
      { "sec-fetch-site": "cross-site" },
    ] as Record<string, string>[]) {
      expect((await POST(request(lesson, headers))).status).toBe(403);
    }
    expect(upstream).not.toHaveBeenCalled();
  });

  it("refuses arbitrary text, extra fields, unsupported IDs, unsafe chunks and oversized input", async () => {
    for (const patch of [
      { text: "a student’s private answer" }, { model: "s3-pro" }, { voice: "another-ID" },
      { lessonId: "constructor" }, { lessonId: "ar-reading-salman" },
      { chunk: -1 }, { chunk: 64 }, { chunk: 0.5 }, { step: -1 }, { section: "solution" },
    ]) expect((await POST(request({ ...lesson, ...patch }))).status).toBe(400);
    expect((await POST(request({ ...lesson, text: "X".repeat(600) }))).status).toBe(413);
    expect((await POST(request(lesson, { "content-type": "text/plain" }))).status).toBe(415);
    expect(upstream).not.toHaveBeenCalled();
  });

  it("does not retry on a paid model or echo vendor diagnostics", async () => {
    upstream.mockResolvedValueOnce(new Response("private diagnostics", { status: 402 }));
    const res = await POST(request({ ...lesson, section: "prompt" }));
    expect(res.status).toBe(502);
    expect(await res.text()).not.toMatch(/diagnostics|unit-test/);
    expect(upstream).toHaveBeenCalledTimes(1);
  });

  it("serves only a fixed free-model clip, not a public or persistent cache", async () => {
    upstream.mockResolvedValueOnce(audio());
    const first = await POST(request(lesson));
    expect(first.status).toBe(200);
    expect(first.headers.get("cache-control")).toContain("no-store");
    expect(first.headers.get("content-type")).toBe("audio/mpeg");
    expect((await POST(request(lesson))).status).toBe(200);
    expect(upstream).toHaveBeenCalledTimes(1);
    const [url, init] = upstream.mock.calls[0];
    expect(url).toBe("https://api.fish.audio/v1/tts");
    expect(init?.headers).toMatchObject({ model: "s3-pro-free", Authorization: "Bearer unit-test-only" });
    expect(init?.redirect).toEqual("error");
    const body = JSON.parse(init?.body as string);
    expect(body.text).toMatch(/^Why is the handle/);
    expect(body).toMatchObject({ format: "mp3", language: "en", latency: "balanced" });
    expect(Buffer.byteLength(body.text)).toBeLessThanOrEqual(200);
    expect(body.reference_id).toBe("722523118ee94709b661502c76b016b7");
    upstream.mockResolvedValueOnce(audio());
    expect((await POST(request({ ...lesson, voice: "sarah" }))).status).toBe(200);
    expect(JSON.parse(upstream.mock.calls[1][1]?.body as string).reference_id).toBe("933563129e564b19a115bedd57b7406a");
  });

  it("synthesises a fixed worksheet stage with either Fish voice, never a student's draft", async () => {
    const entry={lessonId:"worksheet-9-q1", section:"worksheet", step:1, voice:"sarah", chunk:0};
    upstream.mockImplementation(async () => audio());
    expect((await POST(request({...entry, text:"notices or private answers"}))).status).toBe(400);
    expect((await POST(request({...entry,step:63}))).status).toBe(400);
    expect(upstream).not.toHaveBeenCalled();
    for(const voice of ["sarah","adam"]){
      expect((await POST(request({...entry,voice}))).status).toBe(200);
      const init=upstream.mock.calls.at(-1)?.[1];
      expect(JSON.parse(String(init?.body)).text).toContain("Sketch the ball");
      expect(JSON.parse(String(init?.body)).text).not.toMatch(/1.764|5.27/);
      expect(init?.headers).toMatchObject({model:"s3-pro-free"});
    }
  });

  it("bounds concurrency and never returns upstream non-audio", async () => {
    const { promise, resolve } = Promise.withResolvers<Response>();
    upstream.mockReturnValueOnce(promise);
    const pending = POST(request({ ...lesson, section: "preview" }));
    await vi.waitFor(() => expect(upstream).toHaveBeenCalledTimes(1));
    expect((await POST(request({ ...lesson, section: "prompt" }))).status).toBe(429);
    resolve(new Response("<html>" + "unexpected".repeat(20)));
    expect((await pending).status).toBe(502);
    expect(upstream).toHaveBeenCalledTimes(1);
  });
});
