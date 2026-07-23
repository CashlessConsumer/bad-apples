# Bad Apples — Project Guide

## Purpose

Source-anchored public record of police misconduct officers. Generic by design — add any jurisdiction and officers via JSON data files.

## Architecture

- **Data-first**: All officer/jurisdiction data lives in `public/data/` as static JSON (no database, no API). Edits to JSON are live on next page load (development) or rebuild (production).
- **React SPA**: Simple 3-page app — Home (jurisdictions list) → Jurisdiction (officer list with search) → Officer (full dossier with service record, allegations, sources).
- **No auth, no backend**: Files are fetched from `/data/*.json` at runtime. Data integrity is maintained via source citations.

## Key Files

| File | Purpose |
|------|---------|
| `public/data/jurisdictions.json` | Police departments / regions |
| `public/data/officers.json` | Officer dossiers with allegations and sources |
| `src/lib/types.ts` | TypeScript interfaces for all data shapes |
| `src/lib/data.ts` | Data fetching with in-memory cache |
| `src/pages/HomePage.tsx` | Jurisdiction grid with counts |
| `src/pages/JurisdictionPage.tsx` | Filterable officer list for one jurisdiction |
| `src/pages/OfficerPage.tsx` | Full officer dossier page |
| `src/components/Header.tsx` | App header with theme toggle |

## Adding Content

1. Add jurisdiction to `jurisdictions.json` (use an existing entry as template)
2. Add officer(s) to `officers.json` — each officer has `jurisdiction` field matching `id` in jurisdictions
3. Every `allegation` must have `sources` array with verifiable URLs
4. Run `bun run build` to verify

## Source Quality Standards

- `court_order`: Direct link to judgment PDF or court site
- `news_article`: Link to original publication (not aggregators)
- `official_record`: Link to government document or RTI response
- `open_letter`: Link to published open letter
- `rti_response`: Link to published RTI response
- `video`: Link to verifiable video evidence

Do NOT include sources that:
- Require login/paywall to verify
- Are from anonymous/untraceable social media posts
- Cite other secondary sources without linking to the primary
