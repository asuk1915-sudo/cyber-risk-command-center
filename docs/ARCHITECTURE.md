# Architecture

```mermaid
flowchart LR
  A[Synthetic cyber risk data] --> B[Scoring engine]
  B --> C[Interactive Next.js UI]
  B --> D[Deterministic executive brief]
  C --> E[Vercel hosted public app]
  D --> E
```

## Stack

- Next.js App Router
- React client component for interactive filtering and drilldown
- TypeScript synthetic data model
- Deterministic scoring in local library code
- No backend, database, authentication, or API key in V1
- GitHub Actions for quality checks
- Vercel-ready configuration

## Future options

Later versions can add SQLite/Postgres persistence, evidence import adapters, Jira/ServiceNow export examples, or a controlled AI brief endpoint. V1 remains intentionally self-contained so the public demo is easy to run and verify.
