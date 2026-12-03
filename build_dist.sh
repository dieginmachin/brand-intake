#!/bin/sh
# Builds one zip per skill in dist/ for the Claude app (Settings › Capabilities › Skills).
set -e
cd "$(dirname "$0")"
mkdir -p dist
for s in plugins/brand-intake/skills/*/; do
  n=$(basename "$s")
  rm -f "dist/$n.zip"
  (cd plugins/brand-intake/skills && zip -qr "../../../dist/$n.zip" "$n" -x '*/__pycache__/*' '*.DS_Store')
  echo "dist/$n.zip $(du -h "dist/$n.zip" | cut -f1)"
done
