// Loopback-only Fish Audio for original guided lesson copy. No arbitrary text, paid model, or hosted access.
import { z } from "zod";
import { getChemistryLesson } from "@/lib/data/g9-british-sem1/chemistry-guided";
import { getChemistryFrame } from "@/lib/data/g9-british-sem1/chemistry-visual-copy";
import { CHEMISTRY_REPORT } from "@/lib/data/g9-british-sem1/chemistry-report";

export const runtime = "nodejs";

const query = z.strictObject({
  lessonId: z.string().regex(/^[a-z0-9-]{1,64}$/),
  stepId: z.string().regex(/^[a-z0-9-]{1,64}$/),
  section: z.enum(["explanation", "diagram", "worked"]),
  index: z.number().int().min(0).max(15),
  voice: z.enum(["adam", "sarah"]),
});
const voices = { adam: "722523118ee94709b661502c76b016b7", sarah: "933563129e564b19a115bedd57b7406a" };
const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const fail = (status: number) => Response.json({ error: "Narration unavailable" }, { status, headers });
const clips = new Map<string, ArrayBuffer>();
const started: number[] = [];
let busy = false;

function isLocal(req: Request) {
  if (process.env.CRYONEX_FISH_LOCAL !== "1" || process.env.VERCEL || !process.env.FISH_AUDIO_API_KEY?.trim()) return false;
  const host = req.headers.get("host")?.toLowerCase();
  if (!host || !/^(127\.0\.0\.1|localhost|\[::1\]):\d{1,5}$/.test(host)) return false;
  if (req.headers.has("forwarded") || (req.headers.get("x-forwarded-host") ?? host).toLowerCase() !== host) return false;
  for (const name of ["x-forwarded-for", "x-real-ip"]) {
    const value = req.headers.get(name);
    if (value && !["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(value)) return false;
  }
  const site = req.headers.get("sec-fetch-site");
  if (site !== null && site !== "same-origin") return false;
  const origin = req.headers.get("origin");
  return origin === "http://" + host || (req.method === "GET" && origin === null);
}
async function readBounded(body: ReadableStream<Uint8Array> | null, max: number): Promise<ArrayBuffer | null> {
  if (!body) return null;
  const reader = body.getReader();
  const parts: Uint8Array[] = [];
  let n = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      n += value.length;
      if (n > max) {
        await reader.cancel();
        return null;
      }
      parts.push(value);
    }
  } finally { reader.releaseLock(); }
  const result = new Uint8Array(n);
  let offset = 0;
  for (const part of parts) { result.set(part, offset); offset += part.length; }
  return result.buffer;
}
const mp3 = (audio: ArrayBuffer) =>
  new Response(audio, { headers: { ...headers, "Content-Type": "audio/mpeg" } });

export function GET(req: Request) {
  return Response.json({ fish: isLocal(req) }, { headers });
}

export async function POST(req: Request) {
  if (!isLocal(req)) return fail(403);
  if (req.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return fail(415);
  let data: z.infer<typeof query>;
  try {
    const raw = await readBounded(req.body, 512);
    if (!raw) return fail(413);
    data = query.parse(JSON.parse(new TextDecoder().decode(raw)));
  } catch { return fail(400); }

  const step = getChemistryLesson(data.lessonId)?.steps.find(s => s.id === data.stepId);
  const reportNote = data.lessonId === "chem-report" && data.section === "explanation"
    ? CHEMISTRY_REPORT.find(item => item.id === data.stepId)?.notes[data.index] : undefined;
  if (!step && !reportNote) return fail(400);
  const bit = data.section === "explanation" && step ? step.explanation[data.index]
    : data.section === "diagram" && step ? getChemistryFrame(step.diagram, step.id, data.index)
    : undefined;
  const text = (reportNote ? reportNote[0] + ". " + reportNote[1]
    : data.section === "worked" ? step?.worked.steps[data.index]
    : bit ? bit.heading + (/[.!?]$/.test(bit.heading) ? " " : ". ") + bit.body : "")?.trim();
  if (!text || new TextEncoder().encode(text).length > 1500) return fail(400);

  const key = data.voice + ":" + text;
  const cache = clips.get(key);
  if (cache) return mp3(cache);
  const now = Date.now();
  while (started.length && started[0] <= now - 60_000) started.shift();
  if (busy || started.length >= 12) return fail(429);
  busy = true;
  started.push(now);

  try {
    const api = await fetch("https://api.fish.audio/v1/tts", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.FISH_AUDIO_API_KEY!.trim(),
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
        model: "s3-pro-free",
      },
      body: JSON.stringify({ text, reference_id: voices[data.voice], format: "mp3", latency: "balanced" }),
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.any([req.signal, AbortSignal.timeout(18_000)]),
    });
    if (!api.ok) return fail(api.status === 429 ? 429 : 502);
    const audio = await readBounded(api.body, 1_048_576);
    if (!audio) return fail(502);
    const a = new Uint8Array(audio);
    if (a.length < 64 || !((a[0] === 73 && a[1] === 68 && a[2] === 51) || (a[0] === 255 && (a[1] & 224) === 224))) {
      return fail(502);
    }
    if (clips.size >= 24) clips.delete(clips.keys().next().value!);
    clips.set(key, audio);
    return mp3(audio);
  } catch { return fail(502); } finally { busy = false; }
}
