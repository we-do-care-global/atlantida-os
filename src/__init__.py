"""AtlanTida OS - Autonomous Hierarchical Multi-Agent Cloud Platform."""

__version__ = "1.0.0"
__author__ = "Emir Perla"

from src.orchestrator import (
    Brain,
    Chief_Ops,
    Chief_Infra,
    Chief_General,
    Worker_SmartMeterDiag,
    Worker_CloudflareEdge,
    Worker_DataProcessor,
    AtState,
    run_cyclical_execution,
)
from src.skills import (
    MeterAuditInput,
    SkillExecutionResult,
    skill_diagnose_smart_meter,
    skill_reconcile_half_hourly_tariff,
)
from src.telemetry import app as telemetry_app

__all__ = [
    "Brain",
    "Chief_Ops",
    "Chief_Infra",
    "Chief_General",
    "Worker_SmartMeterDiag",
    "Worker_CloudflareEdge",
    "Worker_DataProcessor",
    "AtState",
    "run_cyclical_execution",
    "MeterAuditInput",
    "SkillExecutionResult",
    "skill_diagnose_smart_meter",
    "skill_reconcile_half_hourly_tariff",
    "telemetry_app",
]
