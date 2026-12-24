import { isFishVoice, narrationChunks, type Passage } from "./study-audio";

export type ReaderStatus = {
  phase: "loading" | "playing" | "paused" | "done" | "unavailable";
  index: number;
  count: number;
  line: string;
  source: "fish" | "device" | "browser";
  message?: string;
};

export function browserVoice(voices: SpeechSynthesisVoice[], voice: string, lang: string) {
  const language = (tag: string) => tag.toLowerCase().split(/[-_]/)[0];
  const matching = voices.filter(v => language(v.lang) === language(lang));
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
  // A saved Fish preference without current access must not silently select
  // another cloud provider via Web Speech's automatic default.
  localOnly?: boolean;
};

// Unlock this same audio element on the tap for mobile browsers.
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
  let paused = false;
  let speaking = false;
  let source: ReaderStatus["source"] = player ? "fish" : "browser";
  let deviceOnly = Boolean(input.localOnly || cloud);
  let message: string | undefined;
  let objectUrl: string | undefined;
  let timeout = 0;
  let replayPart: (() => void) | undefined;
  let nextPart: (() => void) | undefined;
  let phrase: SpeechSynthesisUtterance | undefined;

  function report(phase: ReaderStatus["phase"]) {
    notify({ phase, index, count: chunks.length, line: chunks[index] ?? "", source, message });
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
  function clearPart() {
    replayPart = nextPart = undefined;
    window.clearTimeout(timeout);
    if (phrase) phrase.onend = phrase.onerror = phrase.onstart = null;
    phrase = undefined;
  }
  function cancelSpeech() {
    if (!speaking) return;
    speaking = false;
    speech.cancel();
    if (speech.paused) speech.resume();
  }
  function stop() {
    if (!active) return;
    active = false;
    signal.abort();
    clearPart();
    unload();
    cancelSpeech();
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
    const noDevice = "No on-device voice is available for this language. Install one or choose a voice in settings.";
    if (!speech || !window.SpeechSynthesisUtterance) return finish(deviceOnly ? noDevice : "No speech voice here. Try another browser or install a system voice.");
    try {
      const voices = speech.getVoices();
      const voiceToUse = browserVoice(deviceOnly ? voices.filter(v => v.localService) : voices, voice, lang);
      if (deviceOnly && !voiceToUse) return finish(message ? message + " " + noDevice : noDevice);
      source = voiceToUse?.localService ? "device" : "browser";
      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      phrase = utterance;
      utterance.lang = voiceToUse?.lang ?? lang;
      if (voiceToUse) utterance.voice = voiceToUse;
      utterance.rate = rate;
      function move(offset: number) {
        if (!active || phrase !== utterance) return;
        clearPart();
        cancelSpeech();
        paused = false;
        index += offset;
        report("loading");
        playBrowser();
      }
      utterance.onstart = () => {
        if (!active || phrase !== utterance) return;
        window.clearTimeout(timeout);
        replayPart = () => move(0);
        nextPart = () => move(1);
        report("playing");
      };
      utterance.onend = () => {
        if (!active || phrase !== utterance) return;
        clearPart();
        speaking = false;
        index++;
        playBrowser();
      };
      utterance.onerror = () => {
        if (phrase === utterance) finish("That voice could not play. Choose another voice or check your speech settings.");
      };
      speaking = true;
      timeout = window.setTimeout(() => finish("No voice started. Try another voice or browser."), 10_000);
      speech.speak(utterance);
    } catch { finish("Could not start the browser voice. Choose a different voice."); }
  }
  async function getClip(chunk: number) {
    // Resolve errors into values: a look-ahead failure isn't an unhandled
    // rejection while the previous part is still playing.
    try {
      const result = await fetch("/api/study-audio", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...passage, chunk, voice }),
        signal: signal.signal, cache: "no-store", credentials: "same-origin",
        mode: "same-origin", redirect: "error", referrerPolicy: "same-origin",
      });
      if (!result.ok || !result.headers.get("content-type")?.includes("audio/mpeg")) {
        return { reason: result.status === 429 ? "Fish Audio is busy." :
          result.status === 403 ? "This browser is not connected to Fish Audio." : "Fish Audio is unavailable." };
      }
      const blob = await result.blob();
      if (blob.size) return { blob };
    } catch { /* Offline, closed, or interrupted. */ }
    return { reason: "Fish Audio is unavailable." };
  }
  async function playFish(audio: HTMLAudioElement) {
    let reason = "Fish Audio couldn’t play.";
    try {
      void audio.play().catch(() => {});
      let clip = getClip(0);
      for (; index < chunks.length; index++) {
        report("loading");
        const result = await clip;
        if (!active) return;
        if (!result.blob) { reason = result.reason!; break; }
        unload();
        objectUrl = URL.createObjectURL(result.blob);
        audio.src = objectUrl;
        audio.playbackRate = rate;
        audio.preservesPitch = true;
        await new Promise<void>((resolve, reject) => {
          let settled = false;
          const end = (failed = false) => {
            if (settled) return;
            settled = true;
            replayPart = nextPart = undefined;
            signal.signal.removeEventListener("abort", aborted);
            audio.onended = audio.onerror = null;
            if (failed) reject(new Error("Playback ended unexpectedly"));
            else resolve();
          };
          const aborted = () => end();
          signal.signal.addEventListener("abort", aborted, { once: true });
          audio.onerror = () => end(true);
          audio.onended = () => end();
          audio.play().then(() => {
            if (!active || settled) return;
            // One look-ahead only, and no extra Fish request when replaying.
            if (index + 1 < chunks.length) clip = getClip(index + 1);
            replayPart = () => {
              audio.currentTime = 0;
              if (paused) resume();
            };
            nextPart = () => { paused = false; audio.pause(); end(); };
            report("playing");
          }).catch(() => end(true));
        });
        if (!active) return;
      }
      if (index >= chunks.length) return finish();
    } catch { /* Decode/playback errors use the same fallback as network errors. */ }
    if (!active) return;
    unload();
    signal.abort(); // Discard any look-ahead before changing engine.
    deviceOnly = true;
    message = reason;
    playBrowser();
  }
  function resume() {
    if (!active || !paused) return;
    paused = false;
    if (speaking) speech.resume();
    else void player?.play().catch(() => finish("Couldn’t resume. Try playing again."));
    report("playing");
  }

  report("loading");
  if (!chunks.length) finish();
  else if (player) void playFish(player);
  else playBrowser();
  return {
    stop, resume,
    replayPart: () => replayPart?.(),
    nextPart: () => { if (index + 1 < chunks.length) nextPart?.(); },
    pause() {
      if (!active || paused || !replayPart) return;
      paused = true;
      if (speaking) speech.pause();
      else player?.pause();
      report("paused");
    },
  };
}
