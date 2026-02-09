from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any, Literal
from datetime import datetime, timezone
import uuid

class ChaosState(BaseModel):
    is_active: bool = False
    latency_ms: int = 0
    error_rate: float = 0.0  # 0.0 to 1.0
    broken_components: List[str] = []

class ThoughtSignature(BaseModel):
    cycle_id: str
    step: Literal["plan", "execute", "verify", "learn", "repair"] # Added repair
    thinking_level: int
    belief: str
    action_reasoning: str
    evidence_collected: Dict[str, Any]
    memory_context: List[str] = [] # Added memory context
    confidence_score: float
    is_incorrect: bool = False
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AuditPlan(BaseModel):
    plan_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    scope: List[str]
    frequency_seconds: int
    thinking_level: int
    hypothesis: Optional[str] = None
    justification: str
    should_repair: bool = False # Added decision

class AuditResult(BaseModel):
    success: bool
    status_code: Optional[int]
    response_time_ms: float
    payload_snapshot: Optional[Dict[str, Any]]
    diff_detected: bool
    error_message: Optional[str] = None

class ExecutionCycle(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    thinking_level: int
    plan_id: str
    
    # Steps
    plan_signature: Optional[ThoughtSignature] = None
    execution_signature: Optional[ThoughtSignature] = None
    verification_signature: Optional[ThoughtSignature] = None
    repair_signature: Optional[ThoughtSignature] = None # Added repair signature
    
    results: List[AuditResult] = []
    anomalies_detected: List[str] = []
    
    status: Literal["running", "completed", "failed", "repaired"] = "running"

class MemoryEntry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    entry_type: Literal["failure", "success", "strategy_change", "anomaly", "repair"]
    content: str
    confidence: float
    related_cycle_id: Optional[str] = None
