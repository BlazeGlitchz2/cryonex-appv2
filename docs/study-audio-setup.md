# Study audio: setup and checks

## What ships without a key

**Personalize → Voice & sound** and the lesson **Listen** row offer browser narration, a voice picker, six playback speeds and a voice sample. Use Pause, Resume, Stop or Replay. Changing the passage, speed or voice stops the old reading. When no suitable voice is installed, try another browser or install a speech voice in system settings. The default prefers a matching local voice, but browser voices are not guaranteed to work offline.

The music button starts or stops sound independently. Drift is an original six-chord instrumental bed, Rain is modulated filtered noise, Pink noise has approximately even energy per octave, and White noise is unfiltered. Web Audio produces all four locally. Sound starts **off**, softens to 12% of the selected volume during speech, and stops after 25 minutes by default. Change the timer to 10, 15, 25, 45 or 60 minutes, or no timer. Preferences persist in this browser, not playback state. No Brain.fm tracks, algorithms or efficacy claims are involved. See [evidence and tradeoffs](study-audio-evidence.md).

## Fish Audio on the live site: paired browsers only

The public site still defaults to browser narration. A private owner pairing link authorizes an individual browser on one trusted production hostname. Ordinary public visits cannot call Fish.

1. Configure production-only variables: CRYONEX_FISH_HOSTED=1, STUDY_FISH_HOSTS (a comma-separated list of exact canonical HTTPS hostnames), FISH_AUDIO_API_KEY, and a separate random STUDY_FISH_PAIRING_SECRET (canonical base64url, at least 32 random bytes of entropy). Store the last two as sensitive server-only variables, never NEXT_PUBLIC_ values. Do not enable them in Preview. Vercel deployments must expose VERCEL_ENV=production.
2. On a private machine with the same pairing secret and allowlist in the process environment, run: node scripts/mint-study-fish-pair.mjs cryonex-appv2.vercel.app (or another exact configured hostname). The script writes a **private link**, not credentials for the Fish API. Don't paste it into a public or shared thread, log, commit, screenshot or issue tracker. Do not put the real secret in the shell command or its history.
3. Open the link in the same browser you use for Cryonex Study. The browser exchanges the fragment for a 30-day HttpOnly, Secure, SameSite=Strict cookie. Each browser and hostname needs a separate pair. Use **Personalize → Voice & sound** to pick Adam or Sarah, then **Try voice**.
4. Disconnect in the same browser to clear that cookie. An invitation is valid for 20 minutes and may be redeemed more than once within that time. The cookie is also a bearer session, not a user account, and logout only clears the current browser. Rotate the signing secret and redeploy to invalidate **all** live invites and sessions if a capability leaks. No persistent allowlist of linked devices is kept.

## Fish Audio on a private Mac

1. Keep the existing key in the owner's secure environment. Supply it at runtime under `FISH_AUDIO_API_KEY` and set `CRYONEX_FISH_LOCAL=1` **only** for the private process. Never prefix the key with NEXT_PUBLIC_, commit it, put it in a URL, or include it in a browser bundle.
2. Bind the server to the loopback socket: `pnpm exec next dev -H 127.0.0.1 -p 3000` or, after building, `pnpm exec next start -H 127.0.0.1 -p 3000`. Open `http://127.0.0.1:3000/personalize#sound` on that computer.
3. Pick Adam or Sarah under Fish Audio and press **Try voice**. Open a lesson and select **Listen**. The two public English reference voices are for private evaluation here. They are not evidence of a commercial license. Other languages use browser speech. Fish request failures fall back to the browser.
4. To disable Fish, unset the opt-in and key, then restart. Never expose local mode on a LAN, tunnel or proxy. Host and origin checks are extra defenses, **not authentication**; the trusted loopback boundary is required. Local mode is disabled on Vercel; the separately configured owner-paired mode above is available there.

The client requests only an approved lesson ID, section, step, clip number and voice. The route derives text from public lesson material. Neither typed answers, private notes nor account data are sent. Playing a passage sends selected lesson text to Fish in chunks of at most 200 UTF-8 bytes, with one clip of look-ahead. Only `model: s3-pro-free` is requested; there is no paid retry. Recheck [Fish’s model header](https://docs.fish.audio/api-reference/endpoint/openapi-v1/text-to-speech) and [pricing and limits](https://docs.fish.audio/developer-guide/models-pricing/pricing-and-rate-limits) before enabling: the provider documents fallback to a paid model if the header is missing or unrecognized. Use a zero-balance key for a hard financial boundary. Check [usage rights](https://fish.audio/app/developers/billing/) before any non-personal use.

Limits: one upstream request at a time, 20 uncached requests per minute per instance, 18-second upstream timeout, 24 matching clips in bounded process memory and no persistent HTTP cache. The in-memory limit is not a distributed quota across serverless instances. Public use would need a separate authentication, durable quota and licensing design.

## Verification

Verify the live browser is unpaired in a fresh session, an unpaired request returns 403 without contacting Fish, a private correctly scoped link connects, and Disconnect drops back to browser speech. Run `pnpm test` and `pnpm typecheck`. Route tests use fake responses, never actual API credentials. For a manual check, verify playback is silent on a fresh load, try both voices, change reading speed, switch the lesson step mid-sentence, pause/stop narration with focus sound running, and check that reload preserves preferences but does not restart either source.
