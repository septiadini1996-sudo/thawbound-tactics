#!/usr/bin/env bash
# Take the four 1024x640 screenshots from the live game renderer.
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-$HOME/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell}"
mkdir -p screenshots /tmp/thawbound-shots
PORT=8079 node serve.mjs >/tmp/thawbound-shots/server.log 2>&1 &
SERVER_PID=$!
trap 'kill $SERVER_PID' EXIT
sleep 1
shoot() {
  local name="$1" scene="$2"
  "$CHROME" --no-sandbox --disable-gpu --hide-scrollbars \
    --window-size=1024,640 --virtual-time-budget=3500 \
    --screenshot="/tmp/thawbound-shots/$name.png" \
    "http://localhost:8079/index.html?shot=$scene" >/dev/null 2>&1
  # q6 keeps every frame under the 256 KiB screenshot cap
  ffmpeg -y -loglevel error -i "/tmp/thawbound-shots/$name.png" -q:v 6 "screenshots/$name.jpg"
  echo "screenshots/$name.jpg $(stat -c%s "screenshots/$name.jpg") bytes"
}
shoot 1-cover cover
shoot 2-miss miss
shoot 3-codex codex
shoot 4-ledger ledger
