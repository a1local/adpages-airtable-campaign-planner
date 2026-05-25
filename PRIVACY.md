# Privacy Notes

AdPages Campaign Planner for Airtable is designed as a local template and CSV generation scaffold.

## What It Reads

- A local JSON campaign plan supplied by the user.
- Local example schema and CSV files included in this folder.

The campaign plan may include client names, landing-page URLs, campaign names, ad group labels, keyword themes, owner names, and notes.

## What It Writes

- Local CSV files for Airtable import.
- A local base schema JSON file.
- A local import manifest JSON file.

Generated files may contain client and campaign context. Treat them as working campaign artifacts.

## What It Does Not Do

- It does not make network calls.
- It does not call the Airtable API.
- It does not require Airtable API keys, personal access tokens, OAuth tokens, cookies, or secrets.
- It does not fetch landing pages.
- It does not call Google Ads, Meta, analytics, CRM, AI, or enrichment APIs.
- It does not create accounts, databases, hosted dashboards, webhooks, pixels, redirects, or backlinks.
- It does not transmit, sell, rent, share, or store data outside the user's local files.

If a fork adds remote URL crawling, Airtable API writes, analytics validation, screenshots, hosted reports, or account sync, update this privacy note before publishing.
