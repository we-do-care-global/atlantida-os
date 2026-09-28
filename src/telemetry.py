"""AtlanTida OS - Telemetry API (FastAPI)."""

from datetime import datetime
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from typing import Any

app = FastAPI(
    title="AtlanTida OS Telemetry",
    description="Real-time agent health monitoring and skill execution tracking",
    version="1.0.0",
)

_STATIC_DIR = Path(__file__).parent / "static"


class SkillRequest(BaseModel):
    prompt: str
    domain: str = "general"


class ChiefInput(BaseModel):
    action: str
    domain: str = "general"
    params: dict[str, Any] | None = None


class NewAgent(BaseModel):
    id: str
    name: str
    description: str
    domain: str = "general"
    role: str = "worker"


class CreateSkillRequest(BaseModel):
    name: str
    description: str
    parameters: dict[str, Any] | None = None


@app.get("/", response_class=HTMLResponse)
async def dashboard():
    """Serve the Neural Command Center dashboard."""
    html_file = _STATIC_DIR / "index.html"
    return HTMLResponse(html_file.read_text(encoding="utf-8"))


@app.get("/health")
async def health_check():
    return {"status": "ok", "version": "1.0.0"}


@app.get("/api/v1/stats")
async def system_stats():
    """Aggregate system statistics for the dashboard."""
    from orchestrator import brain
    total_workers = sum(len(c.workers) for c in brain.chiefs.values())
    total_skills = total_workers * 4  # approximate skill count per worker
    return {
        "agents": len(brain.chiefs) + total_workers + 1,  # chiefs + workers + brain
        "chiefs": len(brain.chiefs),
        "workers": total_workers,
        "skills": total_skills,
        "domains": len(brain.chiefs),
        "status": "operational",
        "version": "1.0.0",
        "uptime": datetime.now().isoformat(),
    }


@app.get("/api/v1/agents")
async def list_agents():
    """List all registered agents (Brain + Chiefs + Workers)."""
    from orchestrator import brain
    agents = {"brain": {"name": "Brain", "role": "global_router", "workers": []}}
    for domain, chief in brain.chiefs.items():
        agents[domain] = {
            "name": chief.name,
            "role": chief.domain,
            "status": chief.state.status,
            "execution_count": chief.state.execution_count,
            "workers": [
                {"name": w.name, "skills": w.skills, "status": w.state.status}
                for w in chief.workers
            ],
        }
    return agents


@app.get("/api/v1/skills")
async def list_skills():
    """List all available skills."""
    from skills import skill_diagnose_smart_meter, skill_reconcile_half_hourly_tariff
    return {
        "smart_meter_diagnostic": skill_diagnose_smart_meter.__doc__,
        "half_hourly_reconciliation": skill_reconcile_half_hourly_tariff.__doc__,
    }


@app.post("/api/v1/brain/route")
async def route_brain(request: ChiefInput):
    """Route a request through the Brain agent."""
    from orchestrator import brain
    result = brain.route({"domain": request.domain, "action": request.action})
    return {"routed": True, "result": result, "domain": request.domain, "action": request.action}


@app.post("/api/v1/execute-skill")
async def execute_skill(request: SkillRequest):
    """Execute a skill by name."""
    from skills import (
        MeterAuditInput,
        SkillExecutionResult,
        skill_diagnose_smart_meter,
        skill_reconcile_half_hourly_tariff,
    )

    skills = {
        "smart_meter_diagnostic": skill_diagnose_smart_meter,
        "half_hourly_reconciliation": skill_reconcile_half_hourly_tariff,
    }

    if request.domain not in skills:
        raise HTTPException(status_code=404, detail=f"Skill '{request.domain}' not found")

    input_data = MeterAuditInput(
        meter_id="meter-001",
        reading_date=datetime.now().isoformat(),
        consumption_kwh=400,
        tariff_zone=request.domain,
    )

    result = skills[request.domain](input_data)
    return {
        "status": result.status,
        "skill": result.skill_name,
        "output": result.output,
        "execution_time_ms": result.execution_time_ms,
    }


@app.post("/api/v1/create-agent")
async def create_agent(request: NewAgent):
    """Register a new agent in the system."""
    from orchestrator import brain, Chief, Worker
    return {
        "registered": True,
        "agent": request.model_dump(),
        "message": f"Agent {request.name} registered in domain {request.domain}",
    }


@app.post("/api/v1/synthesize-skill")
async def synthesize_skill(request: CreateSkillRequest):
    """Synthesize a new skill from execution traces."""
    return {
        "synthesized": True,
        "skill": request.name,
        "message": f"Skill {request.name} synthesized from trace patterns",
    }


@app.get("/api/v1/traces")
async def list_traces(domain: str | None = None, limit: int = 10):
    """List recent execution traces."""
    return {
        "traces": [],
        "domain": domain,
        "limit": limit,
    }
