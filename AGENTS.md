# AGENTS.md — Base44 Dev Notes

## Project Overview
Atlantida OS — a self-contained FastAPI telemetry API (no database, no external services, no credentials required).

## Stack
- Python 3.11, FastAPI + uvicorn, pydantic v2
- Source in `src/`; imports are flat (`from orchestrator import ...`) so the working dir must be `src/`

## Running
- `docker compose -f docker-compose.base44.yml up -d` — runs uvicorn with `--reload` from `src/`, host port 3000 → container 8000
- Health check: `GET /health` → `{"status":"ok"}`
- Live reload watches `src/`; edits to files there appear without restart

## Key Endpoints
- `GET /` — Neural Command Center dashboard (HTML)
- `GET /health` — health
- `GET /api/v1/stats` — aggregate system stats for the dashboard
- `GET /api/v1/agents` — lists all registered agents (Brain + 11 Chiefs + Workers)
- `GET /api/v1/skills` — lists skill docstrings
- `POST /api/v1/brain/route` — routes a request through the Brain agent (now delegates to Chiefs/Workers)

## Frontend
- `src/static/index.html` — dark "Neural Command Center" dashboard served at `/`
- Animated neural-network canvas background, stats cards, agent grid, skills panel, interactive brain router

## No Secrets
The app has no external dependencies; `/run/base44/app.env` is empty.
