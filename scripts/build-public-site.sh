#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
destination="${1:?usage: bash scripts/build-public-site.sh EMPTY_DESTINATION}"
require_checkout="${2:-}"

if [[ "$require_checkout" != "" && "$require_checkout" != "--require-checkout" ]]; then
  printf 'Unknown option.\n' >&2
  exit 2
fi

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

node - "$destination/purchase-config.js" "$require_checkout" <<'NODE'
const fs = require("node:fs");
const output = process.argv[2];
const requireCheckout = process.argv[3] === "--require-checkout";
const proUrl = process.env.REVSTAGE_PRO_CHECKOUT_URL || "";
const teamUrl = process.env.REVSTAGE_TEAM_CHECKOUT_URL || "";

if (!proUrl && !teamUrl) {
  if (requireCheckout) {
    console.error("Both verified checkout URLs are required for a Pages deployment.");
    process.exit(1);
  }
  process.exit(0);
}

function validCheckout(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "buy.polar.sh" && !url.port && !url.username && !url.password && !url.search && !url.hash && /^\/[^/]+\/?$/.test(url.pathname);
  } catch {
    return false;
  }
}

if (!proUrl || !teamUrl || !validCheckout(proUrl) || !validCheckout(teamUrl) || proUrl === teamUrl) {
  console.error("Checkout configuration is incomplete or invalid.");
  process.exit(1);
}

const config = `window.REVSTAGE_PURCHASES = Object.freeze({\n  pro: Object.freeze({ verified: true, priceUsd: 15, purchaseType: "one_time", delivery: "polar_customer_portal", checkoutUrl: ${JSON.stringify(proUrl)} }),\n  team: Object.freeze({ verified: true, priceUsd: 50, purchaseType: "one_time", delivery: "polar_customer_portal", checkoutUrl: ${JSON.stringify(teamUrl)} }),\n  portal: Object.freeze({ verified: true, url: "https://polar.sh/claimforge/portal" })\n});\n`;
fs.writeFileSync(output, config, { mode: 0o644 });
NODE
