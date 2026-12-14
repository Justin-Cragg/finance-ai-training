#!/usr/bin/env bash
# Launch a Deloitte workshop deck (macOS / Linux / Git Bash).
# Usage: ./launch.sh <workshop-folder> [chapter] [slide]    e.g. ./launch.sh ~/work/my-workshop 3
#        ./launch.sh <workshop-folder> stop                 stop that workshop's server
#        ./launch.sh                                        open the template's layout gallery
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIR="$(cd "${1:-$HERE/../template}" && pwd)"
[[ -f "$DIR/index.html" ]] || { echo "No index.html in $DIR" >&2; exit 1; }
KEY="$(printf '%s' "$DIR" | cksum | cut -d' ' -f1)"
PIDFILE="${TMPDIR:-/tmp}/deloitte-workshop-$KEY.pid"

if [[ "${2:-}" == "stop" ]]; then
  if [[ -f "$PIDFILE" ]]; then read -r pid port < "$PIDFILE"; kill "$pid" 2>/dev/null && echo "Stopped server $pid"; rm -f "$PIDFILE"; else echo "No server recorded."; fi
  exit 0
fi

CH="${2:-1}"; SL="${3:-1}"
PY="$(command -v python3 || command -v python || true)"
URL="file://$DIR/index.html"
if [[ -n "$PY" ]]; then
  PORT="$("$PY" -c 'import socket; s=socket.socket(); s.bind(("127.0.0.1",0)); print(s.getsockname()[1]); s.close()')"
  "$PY" -m http.server "$PORT" --bind 127.0.0.1 --directory "$DIR" >/dev/null 2>&1 &
  echo "$! $PORT" > "$PIDFILE"
  for _ in $(seq 1 40); do curl -sf "http://127.0.0.1:$PORT/index.html" >/dev/null 2>&1 && break; sleep 0.25; done
  URL="http://127.0.0.1:$PORT/index.html"
  echo "Server running on port $PORT (stop with: $0 \"$DIR\" stop)"
else
  echo "Python not found; opening from file:// (YouTube embeds will not play)." >&2
fi
URL="$URL#/$CH/$SL"
echo "Workshop URL: $URL"

if [[ "$(uname)" == "Darwin" ]]; then
  if [[ -d "/Applications/Google Chrome.app" ]]; then open -na "Google Chrome" --args --app="$URL"; else open "$URL"; fi
else
  (command -v google-chrome >/dev/null && google-chrome --app="$URL") || (command -v chromium >/dev/null && chromium --app="$URL") || xdg-open "$URL" || echo "Open $URL in a browser."
fi
