import "server-only";
import {
  canonicalFishHost, configuredFishHosts, pairingKey, validFishToken,
} from "./study-fish-token.mjs";

export const FISH_COOKIE = "__Host-study-fish";
export const AUDIO_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  Vary: "Cookie",
};

function sameOrigin(request: Request, origin: string) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  const requested = request.headers.get("origin");
  return requested === origin || (request.method === "GET" && requested === null);
}

function requestHost(request: Request) {
  const h = request.headers;
  const host = h.get("host");
  if (!host || h.has("forwarded") || (h.has("x-forwarded-host") && h.get("x-forwarded-host") !== host)) return null;
  return host.toLowerCase();
}

function configuredKey() { return Boolean(process.env.FISH_AUDIO_API_KEY?.trim()); }

export function localFish(request: Request) {
  if (process.env.CRYONEX_FISH_LOCAL?.trim() !== "1" || process.env.VERCEL || !configuredKey()) return false;
  // Host/Origin is not authentication. Keep the personal process bound to
  // 127.0.0.1, without a local tunnel or reverse proxy.
  const host = requestHost(request);
  if (!host || !/^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?$/.test(host)) return false;
  for (const name of ["x-forwarded-for", "x-real-ip"]) {
    const value = request.headers.get(name);
    if (value !== null && !["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(value)) return false;
  }
  return sameOrigin(request, "http://" + host) || sameOrigin(request, "https://" + host);
}

type Gate = "opt-in" | "provider-config" | "not-production" | "host-header" |
  "host-allowlist" | "https" | "same-origin" | "signer-config";
const diagnosed = new Set<Gate>();

function blockHosted(gate: Gate) {
  // One fixed code per warm Vercel instance. Never log request headers,
  // cookies, token/body, origin, host value, or any environment value.
  if (process.env.VERCEL && !diagnosed.has(gate)) {
    diagnosed.add(gate);
    console.warn("[study-fish-gate]", gate);
  }
  return null;
}

export function hostedFish(request: Request) {
  if (process.env.CRYONEX_FISH_HOSTED?.trim() !== "1") return blockHosted("opt-in");
  if (!configuredKey()) return blockHosted("provider-config");
  if (process.env.VERCEL && process.env.VERCEL_ENV !== "production") return blockHosted("not-production");
  // Vercel's edge supplies the public client-facing host; a worker or proxy
  // can give the request a different internal Host. Ignore Forwarded; if
  // the runtime omits x-forwarded-host, Host still must be an exact public
  // allowlist match (an internal or deployment hostname will not pass).
  // Outside Vercel use the strict incoming Host; no proxy overrides.
  const host = process.env.VERCEL
    ? (request.headers.get("x-forwarded-host") ?? request.headers.get("host"))?.toLowerCase()
    : requestHost(request);
  if (!host) return blockHosted("host-header");
  if (canonicalFishHost(host) !== host || !configuredFishHosts(process.env.STUDY_FISH_HOSTS).has(host))
    return blockHosted("host-allowlist");
  const proto = request.headers.get("x-forwarded-proto");
  if (proto ? proto !== "https" : new URL(request.url).protocol !== "https:") return blockHosted("https");
  if (!sameOrigin(request, "https://" + host)) return blockHosted("same-origin");
  const key = pairingKey(process.env.STUDY_FISH_PAIRING_SECRET);
  return key ? { host, key } : blockHosted("signer-config");
}

export function hasFishSession(request: Request, config: NonNullable<ReturnType<typeof hostedFish>>) {
  const values = request.headers.get("cookie")?.split(";").map(x => x.trim())
    .filter(x => x.startsWith(FISH_COOKIE + "=")) ?? [];
  if (values.length !== 1) return false;
  return validFishToken(values[0].slice(FISH_COOKIE.length + 1), "session", config.host, config.key);
}

export function fishStatus(request: Request) {
  if (localFish(request)) return { fish: true, pairing: null } as const;
  const hosted = hostedFish(request);
  if (!hosted) return { fish: false, pairing: null } as const;
  if (hasFishSession(request, hosted)) return { fish: true, pairing: "paired" } as const;
  return { fish: false, pairing: "available" } as const;
}

// Bound payload size even when transfer coding omits Content-Length.
export async function readBounded(source: Request | Response, limit: number) {
  if (!source.body) return null;
  const reader = source.body.getReader();
  if (Number(source.headers.get("content-length")) > limit) {
    await reader.cancel();
    return null;
  }
  const parts = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    parts.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const part of parts) { bytes.set(part, offset); offset += part.byteLength; }
  return bytes;
}
