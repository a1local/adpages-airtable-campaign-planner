# AdPages Campaign Planner for Airtable

Local-only Airtable base-template scaffold for agencies that need a practical campaign URL planner and landing-page QA tracker before paid traffic goes live.

## What It Does

- Defines an Airtable-ready base shape for clients, campaigns, landing pages, campaign URLs, and QA checks.
- Builds UTM-tagged final URLs from a local JSON plan.
- Generates import-ready CSV files for Airtable.
- Generates a base schema JSON and import manifest locally.
- Gives agencies a repeatable checklist for landing-page readiness, tracking handoff, and launch evidence.

It does not call the Airtable API, require Airtable tokens, fetch landing pages, run browser QA, store client data remotely, or assume a hosted backend.

## Folder

```text
integrations/airtable/adpages-campaign-planner/
  bin/adpages-airtable-campaign-planner.mjs
  config/template-metadata.json
  examples/base-schema.json
  examples/campaigns.csv
  examples/clients.csv
  examples/landing-pages.csv
  examples/qa-checklist.csv
  examples/sample-campaign-plan.json
  examples/url-planner.csv
  scripts/check.mjs
  scripts/smoke.mjs
  src/campaign-planner.mjs
  package.json
  PRIVACY.md
  README.md
```

## Local Checks

From the repository root:

```sh
npm --prefix integrations/airtable/adpages-campaign-planner run check
npm --prefix integrations/airtable/adpages-campaign-planner run smoke
```

Generate the sample import bundle:

```sh
npm --prefix integrations/airtable/adpages-campaign-planner run generate:sample
```

Or call the CLI directly:

```sh
node integrations/airtable/adpages-campaign-planner/bin/adpages-airtable-campaign-planner.mjs \
  --input integrations/airtable/adpages-campaign-planner/examples/sample-campaign-plan.json \
  --out-dir .tmp/airtable-campaign-planner
```

## Airtable Import Flow

1. Create a new Airtable base.
2. Create tables using `examples/base-schema.json` as the reference.
3. Import CSVs in this order:
   - `clients.csv`
   - `campaigns.csv`
   - `landing-pages.csv`
   - `url-planner.csv`
   - `qa-checklist.csv`
4. Convert ID columns to linked-record fields if you want relational Airtable behavior:
   - `Campaigns -> Client ID`
   - `Landing Pages -> Client ID`
   - `URL Planner -> Campaign ID`
   - `URL Planner -> Page ID`
   - `QA Checklist -> Page ID`
   - `QA Checklist -> Campaign ID`
5. Create saved views for launch-ready URLs, pages needing QA, tracking blockers, and live campaigns.

## Input Plan Shape

The CLI accepts a JSON file with:

- `clients`: agency clients and default tracking choices.
- `campaigns`: campaign metadata and default UTM source/medium/campaign values.
- `landingPages`: base URLs and page QA metadata.
- `urlPlans`: campaign/page/ad group combinations to turn into final URLs.
- `qaChecks`: optional checklist templates. If omitted, the built-in local-service launch checks are used.

See `examples/sample-campaign-plan.json` for a complete small example.

## Publishing Position

This is a credible Airtable template/gallery or public GitHub resource opportunity. The free artifact is the base schema, import CSV generator, and launch QA tracker. Later paid paths could include hosted page auditing, browser screenshots, automated tracking checks, client-ready reports, Airtable automation packs, and agency campaign QA retainers.

## Publish Blockers

- Final Airtable base must be built manually from the schema and CSVs, then reviewed in Airtable.
- Marketplace/gallery listing copy, screenshots, icon, support URL, and public privacy URL are not included.
- No hosted backend, Airtable OAuth flow, Airtable API integration, or paid-account sync exists.
- Real agency examples should be scrubbed before any public template or repository release.
- Any future URL crawling, analytics checks, or Airtable write-back features need separate opt-in privacy notes and credential handling.

## Publisher

Built by [AdPages from A1 Local](https://a1local.com.au/extensions/) as a free, dependency-light resource for local-service marketers, web designers, and small business site owners.
