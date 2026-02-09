import httpx
import logging
import json
from datetime import datetime, timezone
from models import AuditResult

logger = logging.getLogger(__name__)

class Executor:
    async def run_target_check(self, endpoint: str) -> AuditResult:
        """
        Hits the local target app endpoints.
        """
        base_url = "http://localhost:8001/api/target" 
        url = f"{base_url}{endpoint}"
        
        start_time = datetime.now()
        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(url, timeout=5.0)
                duration = (datetime.now() - start_time).total_seconds() * 1000
                
                return AuditResult(
                    success=response.status_code < 400,
                    status_code=response.status_code,
                    response_time_ms=duration,
                    payload_snapshot=response.json() if response.status_code < 400 else {"error": response.text},
                    diff_detected=False
                )
        except Exception as e:
            duration = (datetime.now() - start_time).total_seconds() * 1000
            return AuditResult(
                success=False,
                status_code=None,
                response_time_ms=duration,
                payload_snapshot=None,
                diff_detected=False,
                error_message=str(e)
            )

    async def heal_system(self) -> bool:
        """
        ADVANCED: Self-Healing Tool.
        Resets the chaos configuration of the target app to restore normality.
        """
        url = "http://localhost:8001/api/target/chaos/config"
        payload = {
            "is_active": False,
            "latency_ms": 0,
            "error_rate": 0.0,
            "broken_components": []
        }
        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(url, json=payload, timeout=5.0)
                return response.status_code == 200
        except Exception as e:
            logger.error(f"Heal failed: {e}")
            return False

executor = Executor()
