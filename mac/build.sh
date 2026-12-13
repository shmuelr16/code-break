#!/bin/bash
# Builds Code Break.app (universal: Apple silicon + Intel) and installs it in /Applications.
# The game files (web/) are copied into the app, so run this again after every change to web/.
# Needs only swiftc (Xcode command-line tools). No Xcode project, no npm.
#   NO_INSTALL=1 ./mac/build.sh    build into build/ only (used by CI and mac/package.sh)
set -euo pipefail
cd "$(dirname "$0")/.."
APP="build/Code Break.app"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources" build/obj
for arch in arm64 x86_64; do
  swiftc -O -target "$arch-apple-macos13.0" -o "build/obj/CodeBreak-$arch" mac/CodeBreak.swift -framework Cocoa -framework WebKit
done
lipo -create build/obj/CodeBreak-arm64 build/obj/CodeBreak-x86_64 -output "$APP/Contents/MacOS/CodeBreak"
cp mac/Info.plist "$APP/Contents/Info.plist"
cp mac/AppIcon.icns "$APP/Contents/Resources/AppIcon.icns"
cp -R web "$APP/Contents/Resources/web"
find "$APP" -name .DS_Store -delete
codesign --force --deep --sign - "$APP"
echo "Built $APP"
if [ "${NO_INSTALL:-}" = "1" ]; then exit 0; fi
if pgrep -x CodeBreak >/dev/null; then echo "Code Break is running. Quit it and run this again to install the new build." >&2; exit 1; fi
rm -rf "/Applications/Code Break.app"
cp -R "$APP" "/Applications/Code Break.app"
# let Launchpad and Spotlight notice the new build
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "/Applications/Code Break.app" 2>/dev/null || true
echo "Installed /Applications/Code Break.app"
