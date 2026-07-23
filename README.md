# Bad Apples

A searchable, source-anchored public record of police officers with documented misconduct, abuse of authority, and related incidents. Every entry cites public records — court orders, news reports, RTI responses, official documents.

**Inspired by Aaron Swartz's Bad Apples project.** Public records are useless if buried in PDFs on obscure government sites. This aggregates them in a searchable, verifiable format. No claims are made beyond what the cited sources support. If a source has errors, correct the source.

## Data Format

Officers and jurisdictions live in `public/data/` as JSON:

- `jurisdictions.json` — Police departments / regions
- `officers.json` — Individual officer dossiers

Schema is in `src/lib/types.ts`.

## Adding an Officer

1. Add a jurisdiction entry to `public/data/jurisdictions.json` if it doesn't exist
2. Add an officer entry to `public/data/officers.json`
3. Every allegation must cite verifiable sources (URLs)

Fields:
- `sources` — Array of `{ title, url, type, date?, publisher? }`. Types: `court_order`, `news_article`, `official_record`, `open_letter`, `rti_response`, `video`, `other`
- `service_record.postings` — Array of `{ role, unit?, period, notes? }`

## Development

```bash
bun install
bun run dev     # Development server with hot reload
bun run build   # Production build to dist/
```

## Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- react-router-dom
- Data: static JSON in `public/data/`
