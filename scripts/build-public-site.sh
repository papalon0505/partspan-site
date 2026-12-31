#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
destination="${1:?usage: bash scripts/build-public-site.sh EMPTY_DESTINATION}"

if [[ -e "$destination" ]] && [[ -n "$(find "$destination" -mindepth 1 -print -quit)" ]]; then
  printf 'Destination must be empty: %s\n' "$destination" >&2
  exit 1
fi

mkdir -p "$destination/privacy" "$destination/support" "$destination/thanks"
cp "$root/CNAME" "$root/_headers" "$root/robots.txt" "$root/sitemap.xml" "$root/google8dfe106aafa3c8e6.html" "$destination/"
cp "$root/index.html" "$root/llms.txt" "$root/styles.css" "$root/purchase-config.js" "$root/purchase.js" "$destination/"
cp "$root/privacy/index.html" "$destination/privacy/"
cp "$root/support/index.html" "$destination/support/"
cp "$root/thanks/index.html" "$destination/thanks/"
touch "$destination/.nojekyll"
