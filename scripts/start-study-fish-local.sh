#!/bin/bash
# The key is entered directly into this terminal and exists only in this
# process and Next's server environment. Never invoke this with xtrace.
set +x
set -eu
cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."

if [[ $# -ne 0 ]]; then
  printf >&2 '%s\n' 'This command takes no arguments. Enter the key only when prompted.'
  exit 2
fi
if [[ -n "${VERCEL:-}" || -n "${CI:-}" ]]; then
  printf >&2 '%s\n' 'Fish local is for an interactive Mac terminal, not deployment or CI.'
  exit 2
fi
if [[ ! -s .next/BUILD_ID || ! -x node_modules/.bin/next ]]; then
  printf >&2 '%s\n' 'Build Cryonex Study first (npm run build), then run this command again.'
  exit 2
fi
if ! { true </dev/tty; } 2>/dev/null; then
  printf >&2 '%s\n' 'Open Terminal on your Mac to enter the key privately.'
  exit 2
fi
if command -v lsof >/dev/null && lsof -nPiTCP:3943 -sTCP:LISTEN >/dev/null 2>&1; then
  printf >&2 '%s\n' 'Port 3943 is in use. Stop the previous private Fish preview, then retry.'
  exit 2
fi

unset FISH_AUDIO_API_KEY FISH_API_KEY
printf >&2 '%s\n' \
  'Use a Fish Audio key for a team with $0 API credit and no automatic top-up.' \
  'The key will not display, be logged, or be saved to a file.'
printf >&2 '%s' 'Fish Audio API key (hidden): '
if ! IFS= read -r -s key </dev/tty; then
  printf >&2 '\nCancelled; no server started.\n'
  exit 2
fi
printf >&2 '\n'
# A single visible-ASCII bearer credential only. Nothing here echoes it.
if [[ ! "$key" =~ ^[[:graph:]]{8,}$ ]]; then
  unset key
  printf >&2 '%s\n' 'No usable key entered; no server started.'
  exit 2
fi

# Keep hosted pairing disabled in this local process, even if an ambient
# .env sets flags. Our Next port is caller-independent and never public.
export FISH_AUDIO_API_KEY="$key" CRYONEX_FISH_LOCAL=1 CRYONEX_FISH_HOSTED=0
unset key
printf '%s\n' \
  'Starting the private preview. Choose Adam or Sarah at:' \
  'http://127.0.0.1:3943/personalize#sound' \
  'Press Ctrl+C here to shut it down.'
exec node_modules/.bin/next start --hostname 127.0.0.1 --port 3943
