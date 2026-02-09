import random
import time
from fastapi import APIRouter, HTTPException, Response
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

router = APIRouter(prefix="/target")

# In-memory chaos state
class ChaosConfig:
    active = False
    latency_ms = 0
    error_rate = 0.0
    broken_components = []

chaos_config = ChaosConfig()

class Product(BaseModel):
    id: int
    name: str
    price: float
    stock: int

@router.post("/chaos/config")
async def update_chaos(config: dict):
    chaos_config.active = config.get("is_active", False)
    chaos_config.latency_ms = config.get("latency_ms", 0)
    chaos_config.error_rate = config.get("error_rate", 0.0)
    chaos_config.broken_components = config.get("broken_components", [])
    return {"status": "updated", "config": config}

@router.get("/chaos/config")
async def get_chaos():
    return {
        "is_active": chaos_config.active,
        "latency_ms": chaos_config.latency_ms,
        "error_rate": chaos_config.error_rate,
        "broken_components": chaos_config.broken_components
    }

def simulate_chaos(component_name: str):
    if not chaos_config.active:
        return

    # Latency
    if chaos_config.latency_ms > 0:
        time.sleep(chaos_config.latency_ms / 1000.0)

    # Broken Component
    if component_name in chaos_config.broken_components:
        raise HTTPException(status_code=500, detail=f"CRITICAL: {component_name} failure detected")

    # Random Errors
    if chaos_config.error_rate > 0 and random.random() < chaos_config.error_rate:
        raise HTTPException(status_code=503, detail="Service Unavailable (Chaos Simulation)")

@router.get("/products", response_model=List[Product])
async def get_products():
    simulate_chaos("products_api")
    
    return [
        {"id": 1, "name": "Neural Link Interface", "price": 2999.99, "stock": 42},
        {"id": 2, "name": "Quantum Processor Unit", "price": 15000.00, "stock": 5},
        {"id": 3, "name": "Holographic Projector", "price": 499.50, "stock": 100},
    ]

@router.get("/users/me")
async def get_user_profile():
    simulate_chaos("auth_service")
    return {
        "id": "u_9921",
        "role": "admin",
        "last_login": datetime.now().isoformat()
    }

@router.post("/checkout")
async def checkout(cart_ids: List[int]):
    simulate_chaos("payment_gateway")
    return {"status": "success", "order_id": f"ord_{random.randint(1000, 9999)}"}
