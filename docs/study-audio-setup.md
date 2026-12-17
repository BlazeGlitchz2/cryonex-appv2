# Study audio: private setup and checks

## What ships without a key

**Personalize → Voice & sound** and the lesson **Listen** row offer browser narration, a voice picker, six playback speeds and a voice sample. Use Pause, Resume, Stop or Replay. Changing the passage, speed or voice stops the old reading. When no suitable voice is installed, try another browser or install a speech voice in system settings. The default prefers a matching local voice, but browser voices are not guaranteed to work offline.

The music button starts or stops sound independently. Drift is an original six-chord instrumental bed, Rain is modulated filtered noise, and White noise is unfiltered. Web Audio produces all three locally. Sound starts **off**, softens to 12% of the selected volume during speech, and stops after 25 minutes by default. Change the timer to 10, 15, 25, 45 or 60 minutes, or no timer. Preferences persist in this browser, not playback state. No Brain.fm tracks, algorithms or efficacy claims are involved. See [evidence and tradeoffs](study-audio-evidence.md).

## Optional Fish Audio: private Mac only

1. Keep the existing key in the owner's secure environment. Supply it at runtime under `FISH_AUDIO_API_KEY` and set `CRYONEX_FISH_LOCAL=1` **only** for the private process. Never prefix the key with NEXT_PUBLIC_, commit it, put it in a URL, or include it in a browser bundle.
2. Bind the server to the loopback socket: `pnpm exec next dev -H 127.0.0.1 -p 3000` or, after building, `pnpm exec next start -H 127.0.0.1 -p 3000`. Open `http://127.0.0.1:3000/personalize#sound` on that computer.
3. Pick Adam or Sarah under Fish Audio and press **Try voice**. Open a lesson and select **Listen**. The two public English reference voices are for private evaluation here. They are not evidence of a commercial license. Other languages use browser speech. Fish request failures fall back to the browser.
4. To disable Fish, unset the opt-in and key, then restart. Never deploy either to a public server, LAN, tunnel or proxy. Host and origin checks are extra defenses, **not authentication**; the trusted loopback boundary is required. This route is disabled on Vercel. A shared implementation would need authenticated access, per-user quotas, consent and suitable licenses.

The client requests only an approved lesson ID, section, step, clip number and voice. The route derives text from public lesson material. Neither typed answers, private notes nor account data are sent. Playing a passage sends selected lesson text to Fish in chunks of at most 200 UTF-8 bytes, with one clip of look-ahead. Only `model: s3-pro-free` is requested; there is no paid retry. Recheck [Fish’s model header](https://docs.fish.audio/api-reference/endpoint/openapi-v1/text-to-speech) and [pricing and limits](https://docs.fish.audio/developer-guide/models-pricing/pricing-and-rate-limits) before enabling: the provider documents fallback to a paid model if the header is missing or unrecognized. Use a zero-balance key for a hard financial boundary. Check [usage rights](https://fish.audio/app/developers/billing/) before any non-personal use.

Limits: one upstream request at a time, 20 uncached requests per minute per process, 18-second upstream timeout, 24 matching clips in bounded process memory and no persistent HTTP cache. The personal service is not a public text-to-speech API.

## Verification

Run `pnpm test` and `pnpm typecheck`. Route tests use fake responses, never actual API credentials. For a manual check, verify playback is silent on a fresh load, try both voices, change reading speed, switch the lesson step mid-sentence, pause/stop narration with focus sound running, and check that reload preserves preferences but does not restart either source.
