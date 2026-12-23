import { afterEach, describe, expect, it, vi } from "vitest";

const request = (value: unknown, origin = "http://127.0.0.1:3017") => new Request("http://127.0.0.1:3017/api/chemistry-audio", {
  method: "POST",
  headers: { host: "127.0.0.1:3017", origin, "content-type": "application/json" },
  body: JSON.stringify(value),
});
const allowed = { lessonId: "chem-ch3-bonding", stepId: "bond-sharing", section: "explanation", index: 0, voice: "adam" };
const load = async () => {
  vi.resetModules();
  vi.stubEnv("VERCEL", "");
  vi.stubEnv("CRYONEX_FISH_LOCAL", "1");
  vi.stubEnv("FISH_AUDIO_API_KEY", "mock-local-credential");
  return import("@/app/api/chemistry-audio/route");
};

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("local Chemistry Fish narration", () => {
  it("rejects public/cross-origin, missing opt-in, and missing configuration", async () => {
    const { POST } = await load();
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    expect((await POST(request(allowed, "https://external.test"))).status).toBe(403);
    vi.stubEnv("VERCEL", "1");
    expect((await POST(request(allowed))).status).toBe(403);
    vi.stubEnv("VERCEL", "");
    vi.stubEnv("FISH_AUDIO_API_KEY", "");
    expect((await POST(request(allowed))).status).toBe(403);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejects arbitrary text, practice answers, unknown voice and missing step indexes", async () => {
    const { POST } = await load();
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    for (const invalid of [{ ...allowed, text: "not lesson copy" }, { ...allowed, section: "check" }, { ...allowed, voice: "unknown" }, { ...allowed, section: "worked", index: 15 }, { ...allowed, stepId: "invented" }]) {
      expect((await POST(request(invalid))).status).toBe(400);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("sends only approved copy to the explicit free model and caches replay", async () => {
    const { POST } = await load();
    const mockAudio = new Uint8Array(100);
    mockAudio.set([73,68,51]);
    const fetch = vi.fn(async () => new Response(mockAudio));
    vi.stubGlobal("fetch", fetch);
    const res = await POST(request(allowed));
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("audio/mpeg");
    expect(res.headers.get("cache-control")).toContain("no-store");
    expect(new Uint8Array(await res.arrayBuffer())).toEqual(mockAudio);
    const calls = fetch.mock.calls as unknown as [string, RequestInit][];
    const [url, config] = calls[0];
    expect(url).toBe("https://api.fish.audio/v1/tts");
    expect((config.headers as Record<string,string>).model).toBe("s3-pro-free");
    expect(JSON.parse(String(config.body)).text).toContain("O₂ is a molecule");
    expect((await POST(request(allowed))).status).toBe(200);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("fails closed when Fish returns quota errors, without returning provider details", async () => {
    const { POST } = await load();
    vi.stubGlobal("fetch", vi.fn(async () => new Response("raw provider response", { status: 429 })));
    const res = await POST(request(allowed));
    expect(res.status).toBe(429);
    expect(await res.text()).not.toContain("raw provider response");
  });

  it("narrates only a real report note, never answers or arbitrary text", async () => {
    const { POST } = await load();
    const audio = new Uint8Array(100);
    audio.set([73,68,51]);
    const fetch = vi.fn(async (_url: string, _config: RequestInit) => new Response(audio));
    vi.stubGlobal("fetch", fetch);
    const note = { lessonId:"chem-report", stepId:"particles", section:"explanation", index:0, voice:"sarah" };
    for (const invalid of [{...note, section:"worked"}, {...note, index:15}, {...note, text:"private"}, {...note, stepId:"not-a-topic"}]) {
      expect((await POST(request(invalid))).status).toBe(400);
    }
    expect((await POST(request(note))).status).toBe(200);
    expect(fetch).toHaveBeenCalledTimes(1);
    const payload = JSON.parse(String(fetch.mock.calls[0][1].body));
    expect(payload.text).toContain("Solid. Particles are close");
  });
});
