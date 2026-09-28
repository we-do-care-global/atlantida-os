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
- `GET /` — root banner
- `GET /health` — health
- `GET /api/v1/agents` — lists registered agents (only Brain is registered at boot; Chief_* classes are defined but not auto-instantiated)
- `GET /api/v1/skills` — lists skill docstrings
- `POST /api/v1/brain/route` — routes a request through the Brain agent

## Known Quirk
- `telemetry.py` `execute_skill` references `datetime` but never imports it — that endpoint will raise NameError if called. Other endpoints are unaffected.

## No Secrets
The app has no external dependencies; `/run/base44/app.env` is empty.
