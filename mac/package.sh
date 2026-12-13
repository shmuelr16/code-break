#!/bin/bash
# Packs build/Namespace.app into build/Namespace-mac.dmg (app + a shortcut to /Applications).
# Run after: NO_INSTALL=1 ./mac/build.sh
set -euo pipefail
cd "$(dirname "$0")/.."
[ -d build/Namespace.app ] || { echo "build the app first: NO_INSTALL=1 ./mac/build.sh" >&2; exit 1; }
STAGE="build/dmg"
rm -rf "$STAGE" build/Namespace-mac.dmg
mkdir -p "$STAGE"
cp -R build/Namespace.app "$STAGE/"
ln -s /Applications "$STAGE/Applications"
hdiutil create -volname "Namespace" -srcfolder "$STAGE" -ov -format UDZO build/Namespace-mac.dmg >/dev/null
rm -rf "$STAGE"
echo "Wrote build/Namespace-mac.dmg"
