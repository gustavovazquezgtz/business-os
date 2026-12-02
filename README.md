# Business Intelligence & Optimization OS

A prototype "AI Business Operating System" — a digital brain that observes, understands,
simulates, optimizes, recommends, and (eventually) executes on top of the systems a
business owner already uses. Built as a standalone MVP demo, isolated from any other
project on this machine.

Demo company: **Nexus Software Mexico** (B2B SaaS, Tijuana), one of **nine** companies
inside a fictional holding, **Meridian Group**, spanning software, restaurants, real
estate, manufacturing, professional services, sports, and hospitality — all with 5 years
of internally-consistent generated financial history. Four of the nine are modeled after
real Baja California Sur businesses researched for this demo: **Bucaneros de Los Cabos**
(a real Liga Norte de México baseball club) and **London Bistro Café** (a real Cabo San
Lucas café, fictionally expanded here to a 9-branch group), plus two invented BCS
businesses in the same spirit — **Mariscos El Marlin Dorado** (seafood) and **Baja Coffee
Co.** (a coffee-shop franchise).

## Running it

```bash
npm install
npm run dev
```

Open **http://localhost:4100**. Port 4100 was chosen deliberately to avoid colliding with
other local projects (port 3000 was already in use on this machine).

```bash
npm run build && npm run start   # production build, also on port 4100
npm run generate-seed            # regenerate the demo dataset (see below)
npm run lint                     # ESLint
```

No login/credentials — it's a single-tenant local demo. No API keys are required for
anything to work (see "What's mocked" below).

## Architecture

- **Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4.**
- **Data layer** (`src/data/`): deterministic, seeded generators (`src/data/generators/*.ts`)
  produce ~300 months of financials, 480+ employees, customers, vendors, 20 years of
  USD/MXN FX history, tax data, decision history, etc. `npm run generate-seed` writes it
  all to a static `src/data/seed/bundle.json` (via `tsx`, no build step). Generation is
  seeded (`src/lib/prng.ts`, a small mulberry32 PRNG) so the dataset is stable across runs
  until you intentionally regenerate it.
- **Repository** (`src/data/repository.ts`): a `server-only` singleton that loads the seed
  JSON once and builds lookup indices per company. It is never imported by a `'use client'`
  component at runtime — only by Server Components and services, or via `import type` from
  client code. This boundary is what keeps the ~multi-MB dataset out of the browser bundle
  (verified: the production client bundle contains none of the seed data).
- **Services layer** (`src/services/*.ts`): pure functions over the repository —
  `financial.ts` (P&L/EBITDA), `fx.ts` (exposure, scenarios, volatility), `tax.ts`
  (position + 4 planning scenarios), `optimization.ts` (opportunity detection),
  `decisions.ts` (Decision Center ranking), `alerts.ts`, `simulator.ts` (Scenario Lab
  engine), `ai/provider.ts` (the `AIProvider` abstraction — see below).
- **Pages** (`src/app/*/page.tsx`) are Server Components by default — they read the
  `?company=` search param, call services directly, and pass plain serializable data down
  to small Client Components for interactivity (sliders, live ticking, charts, the tour).
  Company switching lives in the URL (`?company=<id>` or `?company=holding`), not in
  client state, so every view is linkable/bookmarkable and there's no client/server data
  round-trip on navigation.
- **Scenario Lab** is the one place that needs live server computation from client
  interaction: `src/app/actions/scenario.ts` is a Next.js Server Action the slider UI
  calls (debounced via `useTransition`) to recompute the full P&L impact.
- **State** (`src/store/ui.ts`, Zustand + localStorage persistence): only for pure UI
  state that has no business-data dependency — onboarding tour progress and the
  automation-policy toggles in Settings.
- Charts (`src/components/charts/*`, Recharts) use literal hex colors, not CSS custom
  properties — Recharts renders stroke/fill as raw SVG attributes, which don't reliably
  resolve `var()`.
- **Internationalization** (`src/lib/i18n/`): a small EN/ES dictionary (`dictionary.ts`,
  a `Dict` interface implemented once per locale, checked by the compiler) plus a
  `?lang=es` URL param (`locale.ts`, same pattern as `?company=`) — switched via the
  EN/ES pill in the topbar. Translated: navigation, the onboarding tour, every page
  title/subtitle, card headers, stat labels, table headers, buttons, and disclaimers.
  **Not translated** (by design, to keep scope bounded): AI-generated prose (the
  Executive Brief, alert `detail` text, tax-scenario descriptions, decision evidence,
  optimization/sales reasoning), and data-level content (company/employee/customer/
  vendor/deal names, department names). Default locale is English.

## Features implemented

- **Overview** — AI Executive Brief, KPIs, revenue trend, top opportunities, critical
  alerts; a consolidated Holding view when `?company=holding`.
- **Live Operations** — ticking KPI tiles with per-tile "Updated Xs ago" + source labels,
  a data-source health panel (Connected/Delayed/Disconnected, confidence, last sync), and
  a simulated live activity log. All ticking is a client-side cosmetic simulation over the
  server-computed baseline — no polling.
- **Sales Pipeline** — a live sales command center per company: KPIs (active leads,
  weighted probable revenue, response rate, win rate), a value-by-stage funnel bar, a
  5-stage Kanban deal board (New Lead → Contacted → Qualified → Proposal → Negotiation)
  with per-deal attempts/contacts/responses and an inline rep-reassignment dropdown, a
  rep leaderboard (deals won/lost, revenue closed, win rate, response rate — ranked,
  trailing-period, unaffected by live reassignment), a Hot & At-Risk Leads list
  (prioritized by value × probability, flagged hot/warm/stalled), and AI Reassignment
  Suggestions that compare each rep's actual historical win rate on the deal's
  technology/industry tag and propose a swap only when the evidence supports a
  meaningful win-rate lift — click "Apply reassignment" (or the dropdown on any deal
  card) to reassign live; the whole board and leaderboard stay in sync via a small
  Zustand store (`src/store/sales.ts`). Generalizes across all 5 companies (software
  sales reps, restaurant catering sales, real-estate leasing agents, manufacturing BD,
  consulting engagement leads) via one config-driven generator
  (`src/data/generators/sales.ts`) and services layer (`src/services/sales.ts`).
- **Business Blueprint** — revenue streams, cost structure, headcount by department, key
  suppliers, currency/tax jurisdiction summary, assets/liabilities/risks.
- **Optimization Center** — data-derived opportunities (SaaS consolidation, vendor
  renegotiation, customer concentration, excess cash) with impact/confidence/difficulty/
  priority, each backed by concrete evidence lines pulled from the dataset.
- **Tax Intelligence** — current estimated position (simplified Mexico ISR/IVA model) and
  five planning scenarios (equipment capex timing, deductible opex, entity structure,
  new jurisdiction, and a charitable-donation scenario modeling Mexico's real 7%-of-prior-
  year-taxable-profit deductibility cap for donations to a SAT-authorized nonprofit), each
  with tax/cash impact, risk, confidence, and a persistent "requires review by a qualified
  tax professional" disclaimer. A **Charitable Giving** panel lists 5 example sponsorship
  events (gala dinner, golf tournament, charity run, auction, standing donation program)
  with a suggested donation and estimated tax savings scaled to each company's own tax
  position (`src/services/tax.ts`). Includes a Global Location Analyzer comparing 7
  locations on a weighted score (clearly labeled demo data).
- **FX Intelligence** — USD/MXN history at 90D/5Y/10Y/20Y ranges, volatility stats,
  exposure breakdown, quick ±10% scenarios, and what correlates with FX movement. The
  20-year trend is shaped around real USD/MXN regimes (2008-09 GFC, the Jan-2017
  post-election spike, the March-2020 COVID crash, the 2023-24 "super peso"
  appreciation, the mid-2024 post-election selloff) and lands in the 16-17 range as of
  "now" (`src/data/generators/fx.ts`, `FX_KEYFRAMES`) — not real historical data, but
  shaped to feel like it.
- **Scenario Lab** — 12 sliders (FX rate, revenue, customers, payroll, headcount, rent,
  cloud costs, interest rate, inflation, tax rate, debt, capex) plus one-click presets
  ("USD/MXN reaches 21.50", "Lose largest customer", etc.), live before/after bar charts,
  and a computed risk score.
- **Decision Center** — ranked recommendations, each with why / evidence / impact / risk /
  confidence / next step (never a bare "you should do X").
- **Opportunity Radar** — demo M&A/investment targets with an AI fit score and reasoning.
- **AI Deal Room** — drag-and-drop upload UI (files are never actually stored or
  transmitted) that simulates extraction → a preliminary risk score, red flags, missing
  documents, seller questions, and a valuation range.
- **Alert Center** — up to ~12 alerts per company across all 6 types (Financial,
  Operational, Tax, FX, Risk, Investment), each computed from live company data: FX
  exposure moves, revenue trend, customer concentration, tax filing deadlines and
  unreviewed tax-planning opportunities, cloud/vendor spend thresholds, cash runway or
  excess-cash-to-deploy, receivables aging, debt-to-EBITDA load, stalled Sales Pipeline
  deals, and rep win-rate underperformance. Every alert carries a real calendar date
  (detected date, or a "Due" date for deadlines) and a **suggested owner** — a real
  employee or sales rep from that company's roster, picked by matching the alert to the
  right department (falling back gracefully when a company has no dedicated Finance
  function, e.g. the restaurant) or, for pipeline-related alerts, to the actual rep who
  owns the deal — with a one-line reason for the assignment
  (`src/services/alerts.ts`).
- **Decision Memory** — a log of past decisions with expected vs. actual outcomes.
- **Settings** — companies in the holding, role-based access (Owner/Executive/Finance/
  Advisor/Viewer, demo only), automation policy per action
  (Auto / Approval Required / Manual Only), and the same data-source health panel.
- **AI Guided Tour** — 8-step onboarding modal (Next/Back/Skip/Restart), auto-opens once
  per browser (localStorage), restartable from the topbar.
- **Multi-company / holding structure** — 9 companies (software, restaurant, real estate,
  manufacturing, professional services, sports, café, seafood, coffee franchise) share one
  generic financial engine; every module operates on whichever company is selected in the
  topbar, plus a consolidated Holding view on Overview (`?company=holding`).
- **Branches** (`src/data/generators/branches.ts`) — an optional, hand-authored
  per-location revenue breakdown shown on Business Blueprint for multi-location
  companies. Currently populated for London Bistro Café (9 branches across Los Cabos, La
  Paz, Loreto, and Todos Santos — 8 growing, one declining with an explanatory note).
- **Industry-aware Tax Intelligence** — Scenarios C and D in `taxScenarios()` branch by
  industry group (tech/professional vs. hospitality vs. sports) so the proposals are
  actually relevant to the business: a real-estate/equipment holding-entity split and
  build-out depreciation timing for restaurants/cafés, a nonprofit community-foundation
  structure and deferred-revenue sponsorship treatment for the baseball club, vs. the
  original IP-holding/cross-border scenarios for tech and professional-services
  companies. The Charitable Giving panel's example events are region-aware too (Tijuana
  vs. Los Cabos/BCS nonprofits, picked by the company's own location).
- Light/dark theme (follows OS preference), responsive layout down to mobile width with
  a slide-in nav drawer.
- A custom SVG eye-icon favicon (`src/app/icon.svg`) instead of the default Next.js icon.

## Baja California Sur companies

Four of the nine portfolio companies are based in Los Cabos / BCS, two of them modeled
on real research:

- **Bucaneros de Los Cabos** — a real professional baseball club competing in the Liga
  Norte de México, playing at Estadio Leonardo Gastélum (capacity 3,500) in Cabo San
  Lucas, backed by the Los Cabos municipal government and affiliated with Leones de
  Yucatán. Sales Pipeline here means sponsorship sales (stadium signage, beer pouring
  rights, season suites, broadcast, jersey patches) rather than a traditional B2B deal
  funnel.
- **London Bistro Café** — modeled on the real all-day breakfast/lunch café at Av. del
  Pescador, El Médano, Cabo San Lucas (real single-location business — the 9-branch
  group here is a fictional expansion for demo purposes, per the user's request).
- **Mariscos El Marlin Dorado** — an invented seafood restaurant group (Cabo San Lucas
  marina + Puerto Los Cabos) serving the sportfishing/tourism crowd.
- **Baja Coffee Co.** — an invented coffee-shop franchise with locations across Los
  Cabos, La Paz, Loreto, and Todos Santos.

## Demo script

A reasonable walkthrough order: **Overview** (AI brief + KPIs) → **Live Operations**
(let it tick for a few seconds) → **Sales Pipeline** (scroll the deal board, then apply
one of the AI reassignment suggestions and watch its "Applied" state stick) →
**FX Intelligence** (switch the range toggle) → **Scenario Lab** (drag Revenue or click
"Lose largest customer") → **Tax Intelligence** (scroll the four scenarios) →
**Optimization** → **Decision Center** (the evidence behind each recommendation) →
switch the topbar company selector to **Meridian Group (Consolidated)** for the
portfolio view.

## What's mocked (by design, for this MVP)

- **All financial/company/employee/customer/vendor/FX data** is synthetically generated
  (`src/data/generators/`), not connected to any real system. It's internally consistent
  (P&L math ties out, FX exposure math is real arithmetic on the generated numbers) but
  it is demo data.
- **"AI" text** (the Executive Brief, and everywhere else AI-generated prose appears) is
  produced by `MockAIProvider` (`src/services/ai/provider.ts`) — deterministic templates
  filled with real computed numbers from the dataset, not an LLM call. The `AIProvider`
  interface is provider-agnostic by design; swapping in a real model means implementing
  one more class behind that interface and flipping `getAIProvider()` — nothing above
  that layer changes. **No API key is configured or required.**
- **Data source health** (Bank API, FX Provider, Payroll, etc. on Live Operations and
  Settings) is a static demo status list, not live connections.
- **"Live" ticking** is a client-side simulation (small random jitter on an interval)
  layered over the real server-computed baseline value — there's no live feed.
- **AI Deal Room** file upload doesn't store, transmit, or parse the file at all; it's a
  timed UI simulation ending in a fixed demo report.
- **Tax scenarios** are simplified, formulaic estimates (a flat Mexico ISR assumption) —
  explicitly labeled as planning/scenario analysis, not advice, with a disclaimer on
  every card.
- **Opportunity Radar** listings are hand-authored demo entries, not a live market feed.
- **Sales Pipeline** leads/reps are synthetically generated per company, same as the
  financials. Deal reassignment is real client-side interaction (Zustand +
  localStorage), but it's per-browser demo state, not written back to any shared store —
  reload from a different browser and the original seeded assignments come back.

## What should be integrated next

1. Real data ingestion (bank, accounting, payroll, CRM, cloud billing APIs) behind the
   same `Repository`/services interfaces, with the "Data Source Health" panel wired to
   real connection status instead of a static list.
2. A real `AIProvider` implementation (e.g. Anthropic) for the Executive Brief and a
   true natural-language "ask anything" surface — the interface is already in place.
3. Persistent storage (Postgres/etc.) instead of a generated static JSON snapshot, plus
   real authentication and the RBAC roles sketched in Settings.
4. Real document extraction for the AI Deal Room (OCR/parsing + an LLM extraction step).
5. Wiring the automation-policy toggles in Settings to actual downstream actions
   (FX hedge execution, payroll runs, vendor renegotiation workflows) behind real
   approval flows.
6. A real CRM integration (HubSpot/Salesforce/Pipedrive) behind `src/services/sales.ts`
   for Sales Pipeline, with deal reassignment persisted server-side (shared across users,
   not per-browser) and activity/response data ingested instead of generated.

## Port & isolation

This project lives entirely in its own directory (`~/business-os/`) on its own port
(`4100`) and does not read, write, or depend on any other project on this machine.
Nothing running on other ports/projects (e.g. port 3000) was touched.
