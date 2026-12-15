#!/usr/bin/env bash
set -euo pipefail
temporary_directory=$(mktemp -d)
trap 'rm -rf "$temporary_directory"' EXIT
mkdir -p public/logos
curl --fail --location --retry 3 'https://upload.wikimedia.org/wikipedia/commons/2/22/Chaturbate_logo.svg' -o "$temporary_directory/chaturbate.svg"
curl --fail --location --retry 3 'https://upload.wikimedia.org/wikipedia/commons/f/fd/LiveJasmin_logo.svg' -o "$temporary_directory/livejasmin.svg"
curl --fail --location --retry 3 'https://i.bgicdn.com/downloads/brand_resources/en/BongaCams_Logo.zip' -o "$temporary_directory/bonga.zip"
unzip -q "$temporary_directory/bonga.zip" -d "$temporary_directory/bonga"
node ops/prepare-platform-logos.mjs "$temporary_directory"
