import { isFishVoice, narrationChunks, type Passage } from "./study-audio";

export type ReaderStatus = {
  phase: "loading" | "playing" | "paused" | "done" | "unavailable";
  index: number;
  count: number;
  message?: string;
};

export function browserVoice(voices: SpeechSynthesisVoice[], voice: string, lang: string) {
  const matching = voices.filter(v => v.lang.toLowerCase().split(/[-_]/)[0] === lang.toLowerCase().split("-")[0]);
  return matching.find(v => "browser:" + v.voiceURI === voice)
    ?? matching.find(v => v.localService && v.default)
    ?? matching.find(v => v.localService)
    ?? matching.find(v => v.default) ?? matching[0];
}

type ReaderInput = {
  passage?: Passage;
  text: string;
  lang: string;
  rate: number;
  voice: string;
};

// A locally generated 10 ms silent PCM WAV. Unlock the same audio element on
// the tap, rather than asking a mobile browser to autoplay after a network wait.
const silent = "data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAA" + "A".repeat(216);

export function startReading(input: ReaderInput, notify: (s: ReaderStatus) => void) {
  const { passage, text, lang, rate, voice } = input;
  const chunks = narrationChunks(text);
  const signal = new AbortController();
  const cloud = passage && isFishVoice(voice) && lang.startsWith("en");
  const player = cloud && typeof Audio !== "undefined" ? new Audio(silent) : null;
  const speech = window.speechSynthesis;
  let index = 0;
  let active = true;
  let speaking = false;
  let message: string | undefined;
  let objectUrl: string | undefined;
  let timeout = 0;

  function report(phase: ReaderStatus["phase"]) {
    notify({ phase, index, count: chunks.length, message });
  }
  function unload() {
    if (player) {
      player.onended = null;
      player.onerror = null;
      player.pause();
      player.removeAttribute("src");
    }
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = undefined;
  }
  function stop() {
    active = false;
    signal.abort();
    window.clearTimeout(timeout);
    unload();
    if (speaking) {
      if (speech.paused) speech.resume();
      speech.cancel();
    }
  }
  function finish(error?: string) {
    if (!active) return;
    stop();
    message = error;
    report(error ? "unavailable" : "done");
  }
  function playBrowser() {
    if (!active) return;
    if (index >= chunks.length) return finish();
    if (!speech || !window.SpeechSynthesisUtterance) return finish("No speech voice here. Try another browser or install a system voice.");
    try {
      const voiceToUse = browserVoice(speech.getVoices(), voice, lang);
      const phrase = new SpeechSynthesisUtterance(chunks[index]);
      phrase.lang = voiceToUse?.lang ?? lang;
      if (voiceToUse) phrase.voice = voiceToUse;
      phrase.rate = rate;
      phrase.onstart = () => {
        if (!active) return;
        window.clearTimeout(timeout);
        report("playing");
      };
      phrase.onend = () => {
        if (!active) return;
        window.clearTimeout(timeout);
        speaking = false;
        index++;
        playBrowser();
      };
      phrase.onerror = () => finish("That voice could not play. Choose another voice or check your speech settings.");
      speaking = true;
      timeout = window.setTimeout(() => finish("No voice started. Try another voice or browser."), 10_000);
      speech.speak(phrase);
    } catch { finish("Could not start the browser voice. Choose a different voice."); }
  }
  async function getClip(chunk: number) {
    try {
      const result = await fetch("/api/study-audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...passage, chunk, voice }),
        signal: signal.signal,
        cache: "no-store",
        mode: "same-origin",
        redirect: "error",
        referrerPolicy: "same-origin",
      });
      return result.ok && result.headers.get("content-type")?.includes("audio/mpeg") ? await result.blob() : null;
    } catch { return null; }
  }
  async function playFish(audio: HTMLAudioElement) {
    try {
      // Prime only after a gesture. Blocked priming need not prevent playback.
      void audio.play().catch(() => {});
      let clip = getClip(0);
      for (; index < chunks.length; index++) {
        report("loading");
        const bytes = await clip;
        if (!active) return;
        if (!bytes) throw new Error();
        unload();
        objectUrl = URL.createObjectURL(bytes);
        audio.src = objectUrl;
        audio.playbackRate = rate;
        audio.preservesPitch = true;
        await new Promise<void>((resolve, reject) => {
          audio.onerror = reject;
          audio.onended = () => resolve();
          audio.play().then(() => {
            if (!active) return;
            report("playing");
            // One clip of look-ahead only, and never overlap provider requests.
            if (index + 1 < chunks.length) clip = getClip(index + 1);
          }).catch(reject);
        });
        if (!active) return;
      }
      finish();
    } catch {
      if (!active) return;
      unload();
      message = "Fish Audio unavailable. Continuing with a browser voice.";
      playBrowser();
    }
  }

  report("loading");
  if (player) void playFish(player);
  else playBrowser();
  return {
    stop,
    pause() {
      if (!active) return;
      if (speaking) speech.pause();
      else player?.pause();
      report("paused");
    },
    resume() {
      if (!active) return;
      if (speaking) speech.resume();
      else void player?.play().catch(() => finish("Couldn’t resume. Try playing again."));
      report("playing");
    },
  };
}
