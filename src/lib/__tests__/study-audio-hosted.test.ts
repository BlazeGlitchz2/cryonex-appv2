// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/study-audio/route";
import { POST as pair, DELETE as unpair } from "@/app/api/study-audio/pair/route";
import { FISH_COOKIE } from "@/lib/study-fish-access";
import { INVITE_SECONDS, SESSION_SECONDS, issueFishToken, pairingKey, validFishToken } from "@/lib/study-fish-token.mjs";

const domain = "cryonex-appv2.vercel.app";
const second = "www.cryonex.app";
const testsOnly = Buffer.from("fixture-test-only-secret-byte-repeated").toString("base64url");
const key = pairingKey(testsOnly)!;
const passage = { lessonId: "phys-ch4-moments", section: "preview", voice: "adam", chunk: 0 };
const invite = () => issueFishToken("invite", domain, key);

function req(method: "POST" | "GET" | "DELETE", body?: object, changes: Record<string, string> = {}) {
  const host = changes.host ?? domain;
  const headers = {
    host, "x-forwarded-host": host, "x-forwarded-proto": "https", "sec-fetch-site": "same-origin",
    ...(method === "GET" ? {} : { origin: "https://" + host }),
    ...(body ? { "content-type": "application/json" } : {}),
    ...changes,
  };
  return new Request("https://" + host + "/api/study-audio", { method, headers, body: JSON.stringify(body) });
}
function now() { return Math.floor(Date.now() / 1000); }

describe("hosted owner access reserved for paired browsers", () => {
  const upstream = vi.fn<typeof fetch>();
  beforeEach(() => {
    vi.stubGlobal("fetch", upstream.mockReset());
    vi.stubEnv("CRYONEX_FISH_LOCAL", "");
    vi.stubEnv("CRYONEX_FISH_HOSTED", "1");
    vi.stubEnv("FISH_AUDIO_API_KEY", "unit-test-only");
    vi.stubEnv("STUDY_FISH_PAIRING_SECRET", testsOnly);
    vi.stubEnv("STUDY_FISH_HOSTS", domain + "," + second);
    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("VERCEL_ENV", "production");
  });
  afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

  it("tells unpaired readers to use browser speech and never contacts Fish", async () => {
    expect(await GET(req("GET")).json()).toEqual({ fish: false, pairing: "available" });
    expect((await POST(req("POST", passage))).status).toBe(403);
    expect(upstream).not.toHaveBeenCalled();
  });
  it("fails closed without secrets, hosted toggle, or a production host", async () => {
    for (const [name, value] of [
      ["FISH_AUDIO_API_KEY", ""], ["STUDY_FISH_PAIRING_SECRET", "weak"],
      ["CRYONEX_FISH_HOSTED", ""], ["VERCEL_ENV", "preview"], ["VERCEL_ENV", ""],
      ["STUDY_FISH_HOSTS", "www.cryonex.app,*.vercel.app"],
    ]) {
      const last = process.env[name]!;
      vi.stubEnv(name, value);
      expect(await GET(req("GET")).json()).toEqual({ fish: false, pairing: null });
      expect((await pair(req("POST", { token: invite() }))).status).toBe(403);
      vi.stubEnv(name, last);
    }
    expect(upstream).not.toHaveBeenCalled();
  });
  it("rejects HTTP, crossed origins, forwarded hosts, and lookalike hostnames", async () => {
    for (const headers of [
      { origin: "http://" + domain },
      { origin: "https://bad.example" }, { "sec-fetch-site": "cross-site" },
      { host: domain + ".bad.example" }, { host: "cryonex.app" }, { origin: "null" },
      { "x-forwarded-proto": "http" }, { "x-forwarded-host": second },
    ] as Record<string, string>[]) {
      const res = await pair(req("POST", { token: invite() }, headers));
      expect(res.status, JSON.stringify(headers)).toBe(403);
      expect(res.headers.get("set-cookie")).toBeNull();
    }
    expect(upstream).not.toHaveBeenCalled();
  });
  it("binds the session to the canonical host forwarded by Vercel, not its worker Host", async () => {
    const worker = {
      host: "worker.internal.example",
      "x-forwarded-host": domain,
      "x-forwarded-proto": "https",
      forwarded: "for=192.0.2.1;proto=https",
      origin: "https://" + domain,
    };
    const response = await pair(req("POST", { token: invite() }, worker));
    expect(response.status).toBe(200);
    const cookie = response.headers.get("set-cookie")!.split(";")[0];
    expect(await GET(req("GET", undefined, { ...worker, cookie })).json()).toEqual({ fish: true, pairing: "paired" });
    for (const headers of [
      { ...worker, "x-forwarded-host": "" },
      { ...worker, "x-forwarded-host": domain + ", " + second },
      { ...worker, "x-forwarded-host": "worker.internal.example" },
      { ...worker, origin: "https://worker.internal.example" },
    ]) expect((await pair(req("POST", { token: invite() }, headers))).status).toBe(403);
    vi.stubEnv("VERCEL", "");
    expect((await pair(req("POST", { token: invite() }, worker))).status).toBe(403);
    expect((await pair(req("POST", { token: invite() }))).status).toBe(200);
  });
  it("never turns unsigned, expired, cross-domain or wrong-purpose claims into sessions", async () => {
    const valid = invite();
    const [body, sig] = valid.split(".");
    const tampered = body + "." + (sig[0] === "A" ? "B" : "A") + sig.slice(1);
    for (const token of [
      tampered, "not signed", issueFishToken("invite", second, key),
      issueFishToken("session", domain, key), issueFishToken("invite", domain, key, now() - INVITE_SECONDS),
      issueFishToken("invite", domain, key, now() + 1000),
    ]) {
      const res = await pair(req("POST", { token }));
      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ error: "invalid" });
      expect(res.headers.get("set-cookie")).toBeNull();
    }
  });
  it("pairs for one exact host, rejects edited or duplicated cookies, and stops after expiry", async () => {
    const token = invite();
    const result = await pair(req("POST", { token }));
    expect(result.status).toBe(200);
    expect(await result.json()).toEqual({ fish: true, pairing: "paired" });
    expect(result.headers.get("cache-control")).toBe("private, no-store");
    const setCookie = result.headers.get("set-cookie")!;
    expect(setCookie).toMatch(/^__Host-study-fish=/);
    expect(setCookie).toContain("Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + SESSION_SECONDS);
    expect(setCookie).not.toMatch(/Domain=/);
    expect(setCookie).not.toContain(token);
    const cookie = setCookie.split(";")[0];
    expect(await GET(req("GET", undefined, { cookie })).json()).toEqual({ fish: true, pairing: "paired" });
    for (const headers of [
      { host: second, cookie }, { cookie: cookie + "junk" }, { cookie: cookie + "; " + cookie },
      { cookie: FISH_COOKIE + "=" + issueFishToken("session", domain, key, now() - SESSION_SECONDS) },
      { cookie: FISH_COOKIE + "=" + token },
    ] as Record<string, string>[]) {
      expect(await GET(req("GET", undefined, headers)).json()).toEqual({ fish: false, pairing: "available" });
      expect((await POST(req("POST", passage, headers))).status).toBe(403);
    }
    expect(upstream).not.toHaveBeenCalled();

    upstream.mockResolvedValueOnce(new Response("ID3" + "Q".repeat(85)));
    expect((await POST(req("POST", passage, { cookie }))).status).toBe(200);
    expect(upstream).toHaveBeenCalledTimes(1);
    expect(upstream.mock.calls[0][1]?.headers).toMatchObject({ model: "s3-pro-free" });
    expect((await POST(req("POST", { ...passage, text: "private" }, { cookie }))).status).toBe(400);
    expect(upstream).toHaveBeenCalledTimes(1);

    expect(unpair(req("DELETE", undefined, { cookie, origin: "https://bad.example" })).status).toBe(403);
    const logout = unpair(req("DELETE", undefined, { cookie }));
    expect(logout.headers.get("set-cookie")).toContain(FISH_COOKIE + "=;");
    expect(logout.headers.get("set-cookie")).toContain("Max-Age=0");
    expect(await logout.json()).toEqual({ fish: false, pairing: "available" });
  });
  it("checks the signature and audience independently of current Vercel path", () => {
    expect(validFishToken(invite(), "invite", domain, key)).toBe(true);
    expect(validFishToken(invite(), "invite", second, key)).toBe(false);
    expect(validFishToken(invite(), "session", domain, key)).toBe(false);
    expect(pairingKey("a".repeat(42))).toBeNull();
    expect(pairingKey("ab".repeat(32))?.length).toBe(48);
  });
});
