# Startup Signal Radar

Signal in. Vercel motion out.

Internal GTM motion builder for Vercel Startups. A BDR enters a startup URL and a founder signal, and the app generates a complete Vercel account motion: account thesis, first wedge, discovery questions, outreach drafts, cold call script, objection handling, and a clean AE handoff.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app runs with **zero configuration** — every integration degrades gracefully to deterministic mock data. Add env vars (see `.env.example`) to unlock the real integrations.

## Vercel stack

| Layer | Product | What it does here |
|---|---|---|
| Frontend | Next.js App Router + Tailwind | Internal console UI, RSC + client components |
| Backend | Vercel Functions + Fluid Compute | `/api/motion/generate`, `/api/import/enrich` (`maxDuration` extended) |
| AI | AI Gateway + AI SDK | Structured motion generation and bulk enrichment (`generateText` + `Output.object`) |
| Long-running research | Workflows (WDK) | `researchAccountWorkflow`: tech check → generate → store → persist, durable steps |
| Safe technical checks | Sandbox | `curl -sI` of the target site inside a Firecracker microVM to detect Vercel hosting |
| Storage | Neon Postgres | `motions` table persists accounts + generated motions |
| Storage | Blob | Exported AE briefs (`briefs/<slug>.txt`) |
| Storage | Edge Config | `scoringRules`: fit weights, thresholds, AI-enrichment flag |
| Security | BotID + WAF | `initBotId` + `checkBotId` on generation endpoints; enable Deep Analysis + WAF in dashboard |
| Measurement | Web Analytics, Speed Insights | Mounted in the root layout |
| Measurement | Observability, Runtime Logs | Structured `console.log` in routes and workflow steps |
| Deployment | Preview Deployments | Every push gets a preview; production on Vercel |

### Enabling the real integrations

1. Deploy to Vercel and link locally: `vercel link`
2. AI Gateway: automatic via OIDC on Vercel; for local dev create an API key and set `AI_GATEWAY_API_KEY`
3. Neon: `vercel integration add neon` (auto-provisions `DATABASE_URL`; schema is created on first write)
4. Blob: create a Blob store in the dashboard (provisions `BLOB_READ_WRITE_TOKEN`)
5. Edge Config: create a store, add a `scoringRules` item (see `lib/rules.ts` for the shape), connect it to the project
6. BotID Deep Analysis + WAF: Project → Firewall tab in the dashboard
7. Pull env vars locally: `vercel env pull .env.local`

## Routes

- `/` — dashboard: signal input, generation, recent motions (from Neon when connected)
- `/account/cardboard` — seeded demo account workspace (always deterministic)
- `/account/[slug]` — dynamic account workspace (AI-generated when available, mock fallback)
- `/import` — bulk import: paste/upload account lists, AI enrichment, prioritization
- `/stack` — Vercel stack architecture page
- `/handoff` — printable / copyable AE handoff view
- `/api/motion/generate` — POST, BotID-protected; Workflow → AI Gateway → Blob → Neon
- `/api/import/enrich` — POST, BotID-protected; AI enrichment with Edge Config scoring rules
- `/api/health` — GET, reports which integrations are active

## Structure

- `lib/accounts.ts` — account model, Cardboard seed data, fallback generator
- `lib/ai.ts` — AI Gateway generation (AI SDK `generateText` + `Output.object`)
- `lib/motion.ts` — deterministic mock generation (`generateMotion`, `generateEmail`, ...)
- `lib/db.ts` — Neon persistence · `lib/artifacts.ts` — Blob · `lib/rules.ts` — Edge Config
- `lib/techcheck.ts` — Sandbox-based site check · `lib/capabilities.ts` — env detection
- `workflows/research.ts` — durable research workflow (`"use workflow"` / `"use step"`)
- `components/` — hand-coded internal-console UI (no UI generator)
