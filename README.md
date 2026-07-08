# Startup Signal Radar

Signal in. Vercel motion out.

Internal GTM motion builder for Vercel Startups. A BDR enters a startup URL and a founder signal, and the app generates a complete Vercel account motion: account thesis, first wedge, discovery questions, outreach drafts, cold call script, objection handling, and a clean AE handoff.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No API keys, auth, or database required — all data is deterministic local mocks.

## Routes

- `/` — dashboard: signal input, animated generation, recent motions
- `/account/cardboard` — primary demo account workspace (Cardboard)
- `/account/[slug]` — dynamic account workspace with fallback mock data
- `/import` — bulk import: paste or upload account lists, enrich, and prioritize
- `/stack` — Vercel stack architecture page
- `/handoff` — printable / copyable AE handoff view

## Structure

- `lib/accounts.ts` — account data model, Cardboard seed data, fallback generator
- `lib/motion.ts` — `analyzeCompany`, `generateMotion`, `generateEmail`, `generateColdCall`, `generateAEHandoff`
- `lib/scoring.ts` — `scoreAccount` and score breakdowns
- `lib/enrichment.ts` — bulk import parsing and deterministic mock enrichment
- `lib/stack.ts` — Vercel stack inventory with prototype status
- `components/` — hand-coded internal-console UI (no UI generator)

## Stack

Next.js App Router, TypeScript, Tailwind CSS, lucide-react. Server components where useful, client components for interactivity.
