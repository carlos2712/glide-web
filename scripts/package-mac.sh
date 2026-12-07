#!/usr/bin/env bash
# Packages the notarized Glidepad Host.app into a DMG served by the website.
#
# Usage:
#   1. Export the notarized app from Xcode into releases/mac/Glidepad Host.app
#   2. Run: scripts/package-mac.sh
#   3. Commit public/downloads/ and src/lib/site.ts
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
APP="$ROOT/releases/mac/Glidepad Host.app"
OUT_DIR="$ROOT/public/downloads"

[[ -d "$APP" ]] || { echo "Missing $APP" >&2; exit 1; }

# Refuse to ship an app Gatekeeper would block.
spctl -a -vv "$APP"
xcrun stapler validate "$APP"

VERSION="$(/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' "$APP/Contents/Info.plist")"
DMG="$OUT_DIR/Glidepad-Host-$VERSION.dmg"

STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT
ditto "$APP" "$STAGE/Glidepad Host.app"
ln -s /Applications "$STAGE/Applications"

mkdir -p "$OUT_DIR"
rm -f "$DMG"
hdiutil create -volname "Glidepad Host" -srcfolder "$STAGE" -fs HFS+ -format UDZO -ov "$DMG"

# Sign the DMG too if a Developer ID identity is available.
IDENTITY="$(security find-identity -v -p codesigning | sed -n 's/.*"\(Developer ID Application:[^"]*\)".*/\1/p' | head -1)"
if [[ -n "$IDENTITY" ]]; then
  codesign --sign "$IDENTITY" --timestamp "$DMG"
fi

echo
echo "Created $DMG"
echo "Set macDownloadUrl to \"/downloads/$(basename "$DMG")\" and macVersion to \"$VERSION\" in src/lib/site.ts"
