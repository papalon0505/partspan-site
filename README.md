# Revstage Website

Public product site for Revstage:
[partspan.evelyn-ai.com](https://partspan.evelyn-ai.com/).

Revstage is a local-first BOM control workspace for small hardware teams. Website downloads require a completed one-time purchase. Pro is US$15 and Team Local is US$50 for up to 10 seats. Customers use their order email to sign in to the Polar Customer Portal and get the DMG and license key.

## Public content boundary

This repository contains the static marketing site and public distribution material only. It does not contain or link to the Revstage product source code; the product repository remains private.

Pro US$15 and Team Local US$50 (up to 10 seats) are one-time purchases with no free download or trial. The public website does not serve installer files; customers access the DMG and license key through the authenticated Polar Customer Portal after purchase.

## Before enabling checkout

The website serves no installer files. `purchase-config.js` stays fail-closed in the repository and contains no checkout links. The Pages workflow reads `REVSTAGE_PRO_CHECKOUT_URL` and `REVSTAGE_TEAM_CHECKOUT_URL` from the `github-pages` Environment and fails if either is missing or invalid. The build script only accepts distinct HTTPS `buy.polar.sh` links with one path segment and rejects credentials, query strings, and fragments. These checkout URLs are copied into the public site artifact and must be treated as public. The installer DMG and license key must be attached to paid Polar product benefits. The thanks page never grants access from a return URL. Before review for publication:

- Verify both Polar checkout products have the correct one-time amount, no recurring renewal or trial, and working license activation with the matching build. Keep private staging links outside the repository. Use the authenticated Customer Portal for DMG and license-key delivery.
- Confirm existing paid entitlements and already-started trials retain their original terms, without involuntary cancellation, forced migration, or double-charge.
- Recheck privacy disclosures and support/activation instructions against the released product and Polar benefits.
- Verify homepage, metadata, support, post-purchase page, and llms.txt agree.

The homepage links to email support for purchase questions. It does not offer a free evaluation flow.

## Site structure

- `index.html`: English product overview, paid-only download terms, pricing, and purchase support.
- `thanks/`: page shown after a Polar checkout.
- `purchase-config.js`: public, non-secret catalog settings; checkout links are disabled until verified.
- `purchase.js`: local fail-closed validation for Polar checkout and customer portal links.
- `scripts/build-public-site.sh`: copies only website pages and assets to the Pages artifact, excluding repository documents, tests, and backups.
- `styles.css`: responsive styles; no external UI framework or runtime dependency.
- `llms.txt`: concise, current public product facts for AI crawlers.
- `CNAME`: existing site domain.

GitHub Pages deploys this repository's `main` branch through `.github/workflows/pages.yml`.
