import "server-only";
import { z } from "zod";
import { NARRATION_SECTIONS, narrationChunks } from "@/lib/study-audio";
import { getNarrationText } from "@/lib/study-narration";
import { AUDIO_HEADERS as headers, fishStatus, readBounded } from "@/lib/study-fish-access";

export const runtime = "nodejs";

// Public voice model IDs, not API keys. Server access stays owner-only.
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
const fail = (status: number) => Response.json({ error: "Narration unavailable" }, { status, headers });

export function GET(request: Request) {
  return Response.json(fishStatus(request), { headers });
}

// Per-instance throttle. Cache only approved clips, in memory, with a hard
// upper bound. Serverless instances do not share this memory or rate limit.
let busy = false;
const times: number[] = [];
const recent = new Map<string, ArrayBuffer>();
function clip(audio: ArrayBuffer) {
  return new Response(audio, { headers: { ...headers, "Content-Type": "audio/mpeg" } });
}

export async function POST(request: Request) {
  if (!fishStatus(request).fish) return fail(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return fail(415);
  let input: z.infer<typeof query>;
  try {
    const raw = await readBounded(request, 512);
    if (!raw) return fail(413);
    input = query.parse(JSON.parse(new TextDecoder().decode(raw)));
  } catch { return fail(400); }

  const { lessonId, section, step, voice, chunk } = input;
  if (/^(ar|asl|urdu)-/.test(lessonId) || (lessonId.startsWith("fr-") && section !== "idea")) return fail(400);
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
      // Short physics passages contain symbols and units; do not guess the
      // language independently for every approved English clip.
      body: JSON.stringify({ text, reference_id: references[voice], language: "en", format: "mp3", latency: "balanced" }),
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
