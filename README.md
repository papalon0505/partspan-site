# Revstage Website

Public product site for Revstage:
[partspan.evelyn-ai.com](https://partspan.evelyn-ai.com/).

Revstage is a local-first BOM control workspace for small hardware teams. New website downloads require a completed one-time purchase. There is no free download or trial for the new purchase model. This draft does not open checkout or claim that the matching paid release is available.

## Public content boundary

This repository contains the static marketing site and public distribution material only. It does not contain or link to the Revstage product source code; the product repository remains private.

The proposed new pricing is Pro US$15 and Team Local US$50 (up to 10 seats), both one-time purchases with no trial. The existing GitHub Releases v0.4.0 and v0.1.1 assets remain public at their existing URLs. Removing their links from this website does not restrict direct access to those public artifacts.

## Release gate (do not merge or deploy yet)

This draft removes direct installer links from the website. Checkout is disabled until each one-time product is verified. The local script accepts only HTTPS `buy.polar.sh` links with a single path segment and rejects credentials, query strings, and fragments. The config contains public URLs only, never private credentials. The new installer must be configured as a purchased Polar Customer Portal benefit. The static website does not serve files or infer payment from a URL parameter. Before review for publication:

- Verify both new Polar checkout products have the correct one-time amount, no recurring renewal or trial, and working license activation/restoration with the matching build. Configure the public checkout links and authenticated Customer Portal file benefits only after validation.
- Verify the Mac App Store one-time purchase products, local prices, no trial/renewal, restoration, and matching released build; then restore the acquisition link with verified terms.
- Confirm existing paid entitlements and already-started trials retain their original terms, without involuntary cancellation, forced migration, or double-charge.
- Recheck privacy disclosures and support/activation instructions against actual release behavior, update download artifact links and checksum file when the new artifact is released, and remove pre-launch labels only when the new offering is genuinely available.
- Verify homepage, metadata, support, post-purchase page, and llms.txt agree.

The homepage only links to email support for purchase questions. It does not offer a free evaluation flow.

## Site structure

- `index.html`: English product overview, paid-only download terms, pricing, App Store status, and purchase support.
- `thanks/`: page shown after a Polar checkout.
- `purchase-config.js`: public, non-secret catalog settings; checkout links are disabled until verified.
- `purchase.js`: local fail-closed validation for Polar checkout and customer portal links.
- `styles.css`: responsive styles; no external UI framework or runtime dependency.
- `llms.txt`: concise, current public product facts for AI crawlers.
- `CNAME`: existing site domain.

GitHub Pages deploys this repository's `main` branch through `.github/workflows/pages.yml`.
