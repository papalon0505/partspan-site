# Revstage Website

Public product site for Revstage:
[partspan.evelyn-ai.com](https://partspan.evelyn-ai.com/).

Revstage is a local-first BOM control workspace for small hardware teams. This draft prepares pricing and purchase guidance for a new one-time purchase offering, without enabling new checkout or claiming a release.

## Public content boundary

This repository contains the static marketing site and public distribution material only. It does not contain or link to the Revstage product source code; the product repository remains private.

The current Mac Direct release is v0.4.0. Existing customers can reinstall this release or restore their existing Mac App Store purchase. The planned new pricing is Pro US$15 and Team Local US$50 (up to 10 seats), both one-time purchases with no trial. The earlier PartSpan v0.1.1 release remains available as a legacy artifact.

## Release gate (do not merge or deploy yet)

This draft deliberately removes the current annual Polar checkout and Mac App Store acquisition links from the proposed new pricing surface. No new checkout link is guessed. Re-enable purchasing only after the paid one-time products and matching released build are confirmed. Before review for publication:

- Verify both new Polar checkout products have the correct one-time amount, no recurring renewal or trial, and working license activation/restoration with the matching build. Replace the placeholder guidance and add only the validated checkout URLs.
- Verify the Mac App Store one-time purchase products, local prices, no trial/renewal, restoration, and matching released build; then restore the acquisition link with verified terms.
- Confirm existing paid entitlements and already-started trials retain their original terms, without involuntary cancellation, forced migration, or double-charge.
- Recheck privacy disclosures and support/activation instructions against actual release behavior, update download artifact links and checksum file when the new artifact is released, and remove pre-launch labels only when the new offering is genuinely available.
- Verify homepage, metadata, support, post-purchase page, and llms.txt agree. The separate private inquiry form work is outside this change.

The team evaluation inquiry form on the homepage runs locally in the browser and composes a private email to `support@evelyn-ai.com` (no public GitHub issue and no third-party tracker).

## Site structure

- `index.html`: English product overview, v0.4.0 highlights, data ownership, Mac downloads, pricing, App Store status, and pilot information.
- `thanks/`: page shown after a Polar checkout.
- `styles.css`: responsive styles; no external UI framework or runtime dependency.
- `distribution.js`: optional campaign attribution for the voluntary pilot request only.
- `llms.txt`: concise, current public product facts for AI crawlers.
- `CNAME`: existing site domain.

GitHub Pages deploys this repository's `main` branch through `.github/workflows/pages.yml`.
