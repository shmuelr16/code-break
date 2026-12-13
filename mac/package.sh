#!/bin/bash
# Packs build/Code Break.app into build/CodeBreak-mac.dmg (app + a shortcut to /Applications).
# Run after: NO_INSTALL=1 ./mac/build.sh
set -euo pipefail
cd "$(dirname "$0")/.."
[ -d "build/Code Break.app" ] || { echo "build the app first: NO_INSTALL=1 ./mac/build.sh" >&2; exit 1; }
STAGE="build/dmg"
rm -rf "$STAGE" build/CodeBreak-mac.dmg
mkdir -p "$STAGE"
cp -R "build/Code Break.app" "$STAGE/"
ln -s /Applications "$STAGE/Applications"
hdiutil create -volname "Code Break" -srcfolder "$STAGE" -ov -format UDZO build/CodeBreak-mac.dmg >/dev/null
rm -rf "$STAGE"
echo "Wrote build/CodeBreak-mac.dmg"
