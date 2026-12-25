# Revstage Website

Public product site for Revstage:
[partspan.evelyn-ai.com](https://partspan.evelyn-ai.com/).

Revstage is a local-first BOM control workspace for small hardware teams. The site offers the Mac Direct download (0.4.0), annual pricing, and the Mac App Store status.

## Public content boundary

This repository contains the static marketing site and public distribution material only. It does not contain or link to the Revstage product source code; the product repository remains private.

The current Mac Direct release is v0.4.0. Direct pricing follows the current live Polar checkout: Pro US$15/year (Holiday / New Year Offer through Jan 15, 2027) and Team Local US$149/year flat for up to 10 seats. The Mac App Store edition (`Revstage: BOM, ECO & NPI`) is also on v0.4.0 (Pro US$14.99/year, Team Local US$149.99/year). The earlier PartSpan v0.1.1 release remains available as a legacy artifact.

The team evaluation inquiry form on the homepage runs locally in the browser and composes a private email to `support@evelyn-ai.com` (no public GitHub issue and no third-party tracker).

## Site structure

- `index.html`: English product overview, v0.4.0 highlights, data ownership, Mac downloads, pricing, App Store status, and pilot information.
- `thanks/`: page shown after a Polar checkout.
- `styles.css`: responsive styles; no external UI framework or runtime dependency.
- `distribution.js`: optional campaign attribution for the voluntary pilot request only.
- `llms.txt`: concise, current public product facts for AI crawlers.
- `CNAME`: existing site domain.

GitHub Pages deploys this repository's `main` branch through `.github/workflows/pages.yml`.
