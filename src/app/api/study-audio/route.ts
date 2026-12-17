import "server-only";
import { z } from "zod";
import { NARRATION_SECTIONS, narrationChunks } from "@/lib/study-audio";
import { getNarrationText } from "@/lib/study-narration";

export const runtime = "nodejs";

// Public voice model IDs, not API keys. Personal, loopback-only playback.
const references = {
  adam: "722523118ee94709b661502c76b016b7",
  sarah: "933563129e564b19a115bedd57b7406a",
};
const query = z.strictObject({
  lessonId: z.string().regex(/^[a-z0-9-]{1,64}$/),
  section: z.enum(NARRATION_SECTIONS),
  step: z.number().int().min(0).max(64).optional(),
  voice: z.enum(["adam", "sarah"]),
  chunk: z.number().int().min(0).max(64),
});
const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const fail = (status: number) => Response.json({ error: "Narration unavailable" }, { status, headers });

function enabled(request: Request) {
  if (process.env.CRYONEX_FISH_LOCAL !== "1" || process.env.VERCEL || !process.env.FISH_AUDIO_API_KEY?.trim()) return false;
  // Run the personal server bound to 127.0.0.1 only. Reject normal external,
  // proxied or cross-site requests as an extra check, not as authentication.
  const h = request.headers;
  const host = h.get("host");
  if (!host || !/^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?$/i.test(host)) return false;
  if (h.has("forwarded") || (h.has("x-forwarded-host") && h.get("x-forwarded-host") !== host)) return false;
  for (const name of ["x-forwarded-for", "x-real-ip"]) {
    if (h.has(name) && !["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(h.get(name)!)) return false;
  }
  if (h.has("sec-fetch-site") && h.get("sec-fetch-site") !== "same-origin") return false;
  const origin = h.get("origin");
  return (request.method === "GET" && !origin) || origin === "http://" + host || origin === "https://" + host;
}

export function GET(request: Request) {
  return Response.json({ fish: enabled(request) }, { headers });
}

// Enforce byte limits even for a chunked request with no Content-Length.
async function readBounded(source: Request | Response, limit: number) {
  if (!source.body || Number(source.headers.get("content-length")) > limit) return null;
  const reader = source.body.getReader();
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

// Personal single-process throttle. Cache only approved clips, in memory,
// with a hard upper bound. Multiple tabs cannot run parallel Fish jobs.
let busy = false;
const times: number[] = [];
const recent = new Map<string, ArrayBuffer>();
function clip(audio: ArrayBuffer) {
  return new Response(audio, { headers: { ...headers, "Content-Type": "audio/mpeg" } });
}

export async function POST(request: Request) {
  if (!enabled(request)) return fail(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return fail(415);
  let input: z.infer<typeof query>;
  try {
    const raw = await readBounded(request, 512);
    if (!raw) return fail(413);
    input = query.parse(JSON.parse(new TextDecoder().decode(raw)));
  } catch { return fail(400); }

  const { lessonId, section, step, voice, chunk } = input;
  if (/^(ar|asl|urdu)-/.test(lessonId)) return fail(400);
  const text = narrationChunks(getNarrationText(lessonId, section, step))[chunk];
  if (!text || new TextEncoder().encode(text).length > 200) return fail(400);
  const key = voice + ":" + text;
  const cached = recent.get(key);
  if (cached) return clip(cached);

  const now = Date.now();
  while (times.length && times[0] <= now - 60_000) times.shift();
  if (busy || times.length >= 20) return fail(429);
  busy = true;
  times.push(now);
  try {
    const upstream = await fetch("https://api.fish.audio/v1/tts", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.FISH_AUDIO_API_KEY!.trim(),
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
        model: "s3-pro-free",
      },
      body: JSON.stringify({ text, reference_id: references[voice], format: "mp3", latency: "normal" }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(18_000)]),
    });
    if (!upstream.ok) return fail(upstream.status === 429 ? 429 : 502);
    const audio = await readBounded(upstream, 1_048_576);
    if (!audio || audio.length < 64 ||
      !((audio[0] === 73 && audio[1] === 68 && audio[2] === 51) || (audio[0] === 255 && (audio[1] & 224) === 224))) {
      return fail(502);
    }
    if (recent.size >= 24) recent.delete(recent.keys().next().value!);
    recent.set(key, audio.buffer);
    return clip(audio.buffer);
  } catch {
    // Neither vendor errors nor credentials belong in a browser response.
    return fail(502);
  } finally { busy = false; }
}
