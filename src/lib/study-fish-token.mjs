// Pure Node signing shared with the offline owner-link issuer. No key material
// is ever persisted here. This module is never imported by client components.
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const INVITE_SECONDS = 20 * 60;
export const SESSION_SECONDS = 30 * 24 * 60 * 60;
export const MAX_TOKEN_LENGTH = 850;

export function pairingKey(value) {
  if (typeof value !== "string" || !/^[A-Za-z0-9_-]{43,128}$/.test(value.trim())) return null;
  const key = Buffer.from(value.trim(), "base64url");
  return key.length >= 32 && key.toString("base64url") === value.trim() ? key : null;
}

export function canonicalFishHost(value) {
  if (typeof value !== "string" || value.length > 253) return null;
  // Exact ASCII host, without wildcards, ports, trailing dot or userinfo.
  const host = value.trim().toLowerCase();
  if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/.test(host)) return null;
  if (host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) return null;
  return host;
}

export function configuredFishHosts(env) {
  return new Set((env || "").split(",").map(canonicalFishHost).filter(Boolean));
}
function ttl(kind) { return kind === "invite" ? INVITE_SECONDS : kind === "session" ? SESSION_SECONDS : 0; }
function sign(body, key) {
  return createHmac("sha256", key).update("cryonex-study-fish-v1\0" + body).digest();
}
export function issueFishToken(kind, host, key, now = Math.floor(Date.now() / 1000)) {
  const seconds = ttl(kind);
  if (!seconds || !canonicalFishHost(host) || !Buffer.isBuffer(key) || key.length < 32)
    throw new Error("Invalid Fish pairing configuration");
  const body = Buffer.from(JSON.stringify({ kind, aud: host, iat: now, exp: now + seconds, nonce: randomBytes(16).toString("base64url") })).toString("base64url");
  return body + "." + sign(body, key).toString("base64url");
}
export function validFishToken(token, kind, host, key, now = Math.floor(Date.now() / 1000)) {
  if (typeof token !== "string" || !key || !ttl(kind) || token.length > MAX_TOKEN_LENGTH ||
    !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]{43}$/.test(token)) return false;
  const [body, sig] = token.split(".");
  const actual = Buffer.from(sig, "base64url");
  if (actual.length !== 32 || actual.toString("base64url") !== sig ||
    !timingSafeEqual(actual, sign(body, key))) return false;
  try {
    const claims = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    return claims.kind === kind && claims.aud === host &&
      typeof claims.nonce === "string" && /^[A-Za-z0-9_-]{22}$/.test(claims.nonce) &&
      Number.isSafeInteger(claims.iat) && Number.isSafeInteger(claims.exp) &&
      claims.iat <= now + 30 && claims.exp > now &&
      claims.exp > claims.iat && claims.exp - claims.iat <= ttl(kind);
  } catch { return false; }
}
