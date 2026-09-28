# AGENTS.md — Base44 Dev Notes

## Project Overview
Atlantida OS — a Next.js + Firebase autonomous AI operating system dashboard with 200 micro-agents, subscription commerce, auth, and paywall.

## Stack
- Next.js 13.4 (App Router, `output: 'export'` for static builds), React 18, Tailwind CSS
- Firebase (auth + Firestore) — config is hardcoded in `apps/web/app/lib/firebase.js` with dev fallbacks
- lucide-react, framer-motion for UI
- Agent data: 200 agents across 5 JSON files at repo root (`atlas_os_supreme_agents_*.json`)
- Legacy Python FastAPI API still in `src/` (not currently served)

## Running
- `docker compose -f docker-compose.base44.yml up -d` — runs `next dev` from `apps/web/`, host port 3000
- Health check: `GET /` returns 200
- Live reload via Next.js dev server

## Key Structure
- `apps/web/app/page.jsx` — main dashboard with tabbed UI
- `apps/web/app/components/` — 25+ React components (Commerce, Auth, Paywall, Agents, Terminal, etc.)
- `apps/web/app/lib/atlasData.js` — aggregates 200 agents from JSON slices at repo root
- `apps/web/app/lib/firebase.js` — Firebase init with hardcoded config + dev fallbacks
- `apps/web/app/context/AutonomousAiCompanyContext.jsx` — global state for 20 AI workers

## Commerce & Profit
- 3 subscription tiers: Osnovni (€19/mo), Srednji (€49/mo), Premium (€149/mo)
- Paywall gates access for non-subscribed visitors
- Stripe/PayPal multi-gateway UI (simulated — no real payment processing backend)
- Auth via Firebase (Google/GitHub OAuth + email/password) with dev fallbacks

## No Secrets Required
The app runs in standalone/dev mode with full functionality. Firebase config is hardcoded.
For real Stripe payments, a backend + Stripe keys would be needed.
