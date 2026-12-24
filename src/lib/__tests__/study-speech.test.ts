import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { narrationChunks } from "@/lib/study-audio";
import { startReading, type ReaderStatus } from "@/lib/study-speech";

const fixture = {
  passage: { lessonId: "worksheet-9-q1", section: "worksheet" as const, step: 1 },
  text: "First compare the directions of the two forces. ".repeat(4) +
    "Then consider the net force and its direction. ".repeat(4) +
    "Finally, explain what this means for the motion. ".repeat(4),
  lang: "en", rate: 1.1, voice: "sarah",
};
class MockAudio {
  static latest: MockAudio;
  constructor(public src = "") { MockAudio.latest = this; }
  currentTime = 0;
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  play = vi.fn(async () => {});
  pause = vi.fn();
  removeAttribute() {}
}
class MockPhrase {
  constructor(public text: string) {}
  voice?: SpeechSynthesisVoice;
  onstart?: () => void;
  onend?: () => void;
}
function systemVoice(name: string, localService: boolean, lang = "en-US") {
  return { name, voiceURI: name, lang, localService, default: false } as SpeechSynthesisVoice;
}

describe("study narration player (mocked: no audio generated)", () => {
  const request = vi.fn<typeof fetch>();
  const speak = vi.fn((phrase: MockPhrase) => phrase.onstart?.());
  const local = systemVoice("Local English", true);
  const online = systemVoice("Remote voice", false);
  const voices = vi.fn(() => [online, local]);
  let states: ReaderStatus[];
  let player: ReturnType<typeof startReading> | undefined;
  let create: typeof URL.createObjectURL;
  let revoke: typeof URL.revokeObjectURL;
  beforeEach(() => {
    states = [];
    speak.mockClear();
    voices.mockReturnValue([online, local]);
    request.mockReset();
    vi.stubGlobal("Audio", MockAudio);
    vi.stubGlobal("SpeechSynthesisUtterance", MockPhrase);
    vi.stubGlobal("speechSynthesis", { getVoices: voices, speak, cancel: vi.fn(), resume: vi.fn(), pause: vi.fn() });
    vi.stubGlobal("fetch", request);
    create = URL.createObjectURL; revoke = URL.revokeObjectURL;
    URL.createObjectURL = vi.fn(() => "blob:mock-lesson");
    URL.revokeObjectURL = vi.fn();
  });
  afterEach(() => {
    player?.stop(); player = undefined;
    URL.createObjectURL = create; URL.revokeObjectURL = revoke;
    vi.unstubAllGlobals();
  });
  const track = (s: ReaderStatus) => states.push(s);
  const mp3 = () => new Response(new Uint8Array([1,2,3]), { headers: { "content-type": "audio/mpeg" } });

  it("reports the correct transcript and uses the existing clip to replay/skip without duplicate requests", async () => {
    request.mockImplementation(async () => mp3());
    const parts = narrationChunks(fixture.text);
    player = startReading(fixture, track);
    await vi.waitFor(() => expect(states.at(-1)).toMatchObject({phase:"playing", index:0, source:"fish", line:parts[0]}));
    expect(request).toHaveBeenCalledTimes(2); // current + one look-ahead
    const audio = MockAudio.latest;
    audio.currentTime = 3;
    player.pause();
    expect(states.at(-1)?.phase).toBe("paused");
    player.replayPart();
    expect(audio.currentTime).toBe(0);
    expect(states.at(-1)?.phase).toBe("playing");
    expect(request).toHaveBeenCalledTimes(2);
    player.nextPart();
    await vi.waitFor(() => expect(states.at(-1)).toMatchObject({phase:"playing", index:1, line:parts[1]}));
    expect(request.mock.calls.map(call => JSON.parse(String(call[1]?.body)).chunk)).toEqual([0,1,2]);
    for (const [,init] of request.mock.calls) {
      expect(Object.keys(JSON.parse(String(init?.body))).sort()).toEqual(["chunk","lessonId","section","step","voice"]);
      expect(init?.credentials).toBe("same-origin");
    }
    player.stop();
    expect(request.mock.calls[0][1]?.signal?.aborted).toBe(true);
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(2);
    expect(speak).not.toHaveBeenCalled();
  });

  it("falls back at the failed part, uses only a matching local voice, and skips without restarting Fish", async () => {
    request.mockResolvedValueOnce(mp3()).mockResolvedValueOnce(new Response(null, {status:429}));
    const parts = narrationChunks(fixture.text);
    player = startReading(fixture,track);
    await vi.waitFor(() => expect(states.at(-1)?.phase).toBe("playing"));
    MockAudio.latest.onended?.();
    await vi.waitFor(() => expect(states.at(-1)).toMatchObject({index:1,phase:"playing",source:"device",line:parts[1],message:"Fish Audio is busy."}));
    expect(speak.mock.calls[0][0].voice).toBe(local);
    player.replayPart();
    expect(speak.mock.calls[1][0].text).toBe(parts[1]);
    player.nextPart();
    expect(speak.mock.calls[2][0].text).toBe(parts[2]);
    expect(request).toHaveBeenCalledTimes(2);
  });

  it("does not submit lesson text to a second cloud voice when pairing fails or a Fish preference is stale", async () => {
    voices.mockReturnValue([online,systemVoice("Local Arabic",true,"ar")]);
    request.mockResolvedValueOnce(new Response(null,{status:403}));
    player = startReading(fixture,track);
    await vi.waitFor(() => expect(states.at(-1)?.phase).toBe("unavailable"));
    expect(states.at(-1)?.message).toMatch(/not connected.*on-device voice/i);
    player = startReading({...fixture,voice:"",localOnly:true},track);
    expect(states.at(-1)?.phase).toBe("unavailable");
    expect(speak).not.toHaveBeenCalled();
    expect(request).toHaveBeenCalledTimes(1);
  });

  it("does not start speech or advance stale status after cancel during loading", async () => {
    const deferred = Promise.withResolvers<Response>();
    request.mockReturnValueOnce(deferred.promise);
    player = startReading(fixture,track);
    player.stop();
    const count = states.length;
    deferred.resolve(mp3());
    await new Promise(resolve => setTimeout(resolve, 5));
    expect(states).toHaveLength(count);
    expect(speak).not.toHaveBeenCalled();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
  });
});
