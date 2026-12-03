#!/bin/sh
# Builds dist/brand-intake.zip for the Claude app (Settings › Capabilities › Skills).
set -e
cd "$(dirname "$0")"
mkdir -p dist
rm -f dist/brand-intake.zip
(cd plugins/brand-intake/skills && zip -qr ../../../dist/brand-intake.zip brand-intake -x '*/__pycache__/*' '*.DS_Store')
echo "dist/brand-intake.zip $(du -h dist/brand-intake.zip | cut -f1)"
