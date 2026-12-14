#!/usr/bin/env bash
# Create a new workshop deck from the template (macOS / Linux / Git Bash).
# Usage: ./new-workshop.sh <dest-folder> ["Workshop title"] ["Audience line"]
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEST="${1:?Usage: new-workshop.sh <dest-folder> [title] [audience]}"
TITLE="${2:-Workshop title}"
AUDIENCE="${3:-}"
if [[ -d "$DEST" && -n "$(ls -A "$DEST" 2>/dev/null)" ]]; then echo "$DEST already exists and isn't empty." >&2; exit 1; fi
mkdir -p "$DEST"
cp -R "$HERE/../template/." "$DEST/"
esc() { printf '%s' "$1" | sed -e 's/[\/&|]/\\&/g' -e 's/"/\\\\"/g'; }
sed -i.bak -E "s|^([[:space:]]*title:[[:space:]]*)\"[^\"]*\"|\1\"$(esc "$TITLE")\"|" "$DEST/config.js"
[[ -n "$AUDIENCE" ]] && sed -i.bak -E "s|^([[:space:]]*audience:[[:space:]]*)\"[^\"]*\"|\1\"$(esc "$AUDIENCE")\"|" "$DEST/config.js"
sed -i.bak -E "s|<title>[^<]*</title>|<title>$(esc "$TITLE")</title>|" "$DEST/index.html"
rm -f "$DEST"/*.bak
echo "Created workshop at $DEST"
echo "Next: edit config.js and content/*.js, then run: $HERE/launch.sh \"$DEST\""
