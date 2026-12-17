import "server-only";
import { z } from "zod";
import { AUDIO_HEADERS, FISH_COOKIE, hostedFish, readBounded } from "@/lib/study-fish-access";
import { issueFishToken, MAX_TOKEN_LENGTH, SESSION_SECONDS, validFishToken } from "@/lib/study-fish-token.mjs";

export const runtime = "nodejs";

const pair = z.strictObject({ token: z.string().min(86).max(MAX_TOKEN_LENGTH) });

function fail(code: "invalid" | "unavailable", status: number) {
  return Response.json({ error: code }, { status, headers: AUDIO_HEADERS });
}
function cookie(value: string, lifetime: number) {
  // __Host- additionally enforces Secure, Path=/ and absence of a Domain.
  return FISH_COOKIE + "=" + value + "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + lifetime;
}

export async function POST(request: Request) {
  const config = hostedFish(request);
  if (!config) return fail("unavailable", 403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return fail("invalid", 415);
  try {
    const raw = await readBounded(request, 1024);
    if (!raw) return fail("invalid", 413);
    const { token } = pair.parse(JSON.parse(new TextDecoder().decode(raw)));
    if (!validFishToken(token, "invite", config.host, config.key)) return fail("invalid", 400);
    const session = issueFishToken("session", config.host, config.key);
    return Response.json({ fish: true, pairing: "paired" }, {
      headers: { ...AUDIO_HEADERS, "Set-Cookie": cookie(session, SESSION_SECONDS) },
    });
  } catch {
    // Never echo or log a pairing token/signature, even a broken one.
    return fail("invalid", 400);
  }
}

export function DELETE(request: Request) {
  if (!hostedFish(request)) return fail("unavailable", 403);
  return Response.json({ fish: false, pairing: "available" }, {
    headers: { ...AUDIO_HEADERS, "Set-Cookie": cookie("", 0) },
  });
}
