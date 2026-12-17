/** Browser-only Fish Audio access: the owner's link is single-purpose, never a setting. */
export const FISH_INVITE_PREFIX = "#fish-pair=";
export const FISH_INVITE_MAX_LENGTH = 850;

export type FishAccess = { fish: boolean; pairing: "available" | "paired" | null };
export const NO_FISH_ACCESS: FishAccess = { fish: false, pairing: null };

export type FishLinkResult = "connected" | "disconnected" | "invalid" | "unavailable" | "rate_limited" | "disconnect_failed" | "cookies_blocked";

export const FISH_CONNECTION_REQUEST = {
  cache: "no-store",
  credentials: "same-origin",
  mode: "same-origin",
  redirect: "error",
  // WebKit may serialize the Origin of a write as null with no-referrer.
  // Same-origin keeps the real Origin and sends no referrer off-site. The
  // invitation fragment is removed before fetch and never goes in a referrer.
  referrerPolicy: "same-origin",
} as const satisfies RequestInit;

export function readFishAccess(input: unknown): FishAccess {
  if (!input || typeof input !== "object") return NO_FISH_ACCESS;
  const { fish, pairing } = input as Record<string, unknown>;
  if (fish === true) return { fish: true, pairing: pairing === "paired" ? "paired" : null };
  return { fish: false, pairing: pairing === "available" ? "available" : null };
}

/**
 * Remove the fragment before any request or rendering. Keep Next's history
 * state and any unrelated query intact. Do not decode or store the token:
 * invites are generated with URL-safe characters.
 */
export function takeFishInvite(
  location: Pick<Location, "hash" | "pathname" | "search">,
  history: Pick<History, "replaceState" | "state">,
): string | null {
  if (location.pathname.replace(/\/$/, "") !== "/personalize" || !location.hash.startsWith(FISH_INVITE_PREFIX)) return null;
  const token = location.hash.slice(FISH_INVITE_PREFIX.length);
  history.replaceState(history.state, "", location.pathname + location.search + "#sound");
  return token;
}

export function isSecureStudyOrigin() {
  return window.location.protocol === "https:" || (
    window.location.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)
  );
}

export function fishLinkError(input: unknown): FishLinkResult {
  const error = input && typeof input === "object" ? (input as Record<string, unknown>).error : null;
  return error === "invalid" || error === "rate_limited" ? error : "unavailable";
}
