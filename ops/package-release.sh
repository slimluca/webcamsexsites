#!/usr/bin/env bash
set -euo pipefail

target=${1:?Provide a new release directory}
if [[ -e "$target" ]]; then
  echo "Release directory already exists" >&2
  exit 1
fi

npm ci
npm run lint
npm run build
mkdir -p "$target/.next"
cp -a .next/standalone/. "$target/"
cp -a .next/static "$target/.next/"
if [[ -d public ]]; then
  cp -a public "$target/"
fi
