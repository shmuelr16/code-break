#!/bin/bash
# Builds Namespace.app (universal: Apple silicon + Intel) and installs it in /Applications.
# The game files (web/) are copied into the app, so run this again after every change to web/.
# Needs only swiftc (Xcode command-line tools). No Xcode project, no npm.
#   NO_INSTALL=1 ./mac/build.sh    build into build/ only (used by CI and mac/package.sh)
set -euo pipefail
cd "$(dirname "$0")/.."
APP="build/Namespace.app"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources" build/obj
for arch in arm64 x86_64; do
  swiftc -O -target "$arch-apple-macos13.0" -o "build/obj/Namespace-$arch" mac/Namespace.swift -framework Cocoa -framework WebKit
done
lipo -create build/obj/Namespace-arm64 build/obj/Namespace-x86_64 -output "$APP/Contents/MacOS/Namespace"
cp mac/Info.plist "$APP/Contents/Info.plist"
cp mac/AppIcon.icns "$APP/Contents/Resources/AppIcon.icns"
cp -R web "$APP/Contents/Resources/web"
find "$APP" -name .DS_Store -delete
codesign --force --deep --sign - "$APP"
echo "Built $APP"
if [ "${NO_INSTALL:-}" = "1" ]; then exit 0; fi
if pgrep -x Namespace >/dev/null; then echo "Namespace is running. Quit it and run this again to install the new build." >&2; exit 1; fi
rm -rf "/Applications/Namespace.app"
cp -R "$APP" "/Applications/Namespace.app"
# let Launchpad and Spotlight notice the new build
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "/Applications/Namespace.app" 2>/dev/null || true
echo "Installed /Applications/Namespace.app"
