# Bad Apples

Police misconduct public record portal. Live at `bad-apples-cashlessconsumer.zocomputer.io`.

## Adding an officer

1. Add jurisdiction to `public/data/jurisdictions.json` if new
2. Add officer entry to `public/data/officers.json`
3. Each allegation must have `sources` with verifiable URLs
4. Run `bun run build` to verify

## Officer data model

```ts
interface Officer {
  id: string;              // Unique ID
  jurisdiction: string;    // References jurisdiction.id
  name: string;            // Full name
  rank: string;            // Current/last rank
  slug: string;            // URL slug (unique within jurisdiction)
  badge?: string;          // Badge number (if known)
  batch?: number;          // IPS batch year
  cadre?: string;          // IPS cadre
  status: "active" | "suspended" | "retired" | "dismissed";
  service_record: { start_year?, end_year?, postings[] };
  allegations: Allegation[];
  media_coverage?: SourceRef[];
  last_updated: string;    // ISO date
  notes?: string;          // Caveats, uncertainties
}
```

## Allegation types

`custodial_violence`, `illegal_detention`, `abuse_of_authority`, `custodial_torture`, `extrajudicial_action`, `harassment`, `false_implication`, `evidence_tampering`, `assault`, `murder`, `sexual_assault`, `corruption`, `dereliction_of_duty`, `perjury`, `misconduct`

## Status conventions

- `documented` — confirmed via public records
- `pending_investigation` — known allegation, outcome pending
- `dismissed` — officially closed

## Source priorities

1. Court orders / judgments
2. Official RTI responses
3. News reports with named journalists
4. Open letters with named signatories
5. Video/Audio recordings

## Routes

- `/` — Jurisdiction listing with counts
- `/:slug` — Officers in one jurisdiction (searchable)
- `/:slug/:officerSlug` — Full officer dossier
