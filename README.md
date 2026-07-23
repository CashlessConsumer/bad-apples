# Bad Apples

> A searchable, source-anchored public record of police officers with documented misconduct, abuse of authority, and related incidents.

Inspired by [Aaron Swartz's Bad Apples project](http://www.aaronsw.com/weblog/badapples). Every entry cites public records — court orders, news reports, RTI responses, official documents.

**Live site:** https://bad-apples-cashlessconsumer.zocomputer.io

## Philosophy

Public records are useless if buried in PDFs on obscure government sites. This aggregates them in a searchable, verifiable format. No claims are made beyond what the cited sources support. If a source has errors, correct the source.

## Structure

```
public/data/
  jurisdictions.json   — Police jurisdictions (cities, states, forces)
  officers.json        — Individual officer dossiers with allegations
src/
  lib/
    types.ts           — TypeScript interfaces
    data.ts            — Fetch + cache layer from JSON files
  pages/
    HomePage.tsx       — Jurisdiction listing
    JurisdictionPage.tsx — Officers in a jurisdiction with search
    OfficerPage.tsx    — Full dossier with service record + allegations
  components/
    Header.tsx         — App header with theme toggle
    theme-provider.tsx  — Dark/light theme context
```

## Contributing Data

Edit `public/data/officers.json` to add officers. Each officer entry is a self-contained dossier with:

- **Service record** (postings, rank, cadence)
- **Allegations** with typed categories, classification, and source links
- **Media coverage** references

All claims must link to verifiable public sources. To submit corrections, edit the JSON and open a PR on GitHub.

## Tech

- React + Vite + TypeScript
- Tailwind CSS 4 (shadcn theme)
- Hono server (Bun)
- Data from static JSON files (no backend needed)

## Development

```bash
bun run dev     # Start dev server
bun run build   # Production build
bun run prod    # Build + serve production
```
