from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from apscheduler.schedulers.asyncio import AsyncIOScheduler
import os
import logging
from pathlib import Path

from target_app import router as target_router
from sentinel.manager import manager

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

api_router.include_router(target_router)

scheduler = AsyncIOScheduler()

@app.on_event("startup")
async def start_scheduler():
    # OPTIMIZED: Increased interval to 25s to avoid hitting Gemini Free Tier Rate Limits (15 req/min)
    scheduler.add_job(manager.run_cycle, 'interval', seconds=25)
    scheduler.start()
    logging.info("Sentinel-X Autonomous Scheduler Started (Interval: 25s)")

@api_router.get("/sentinel/status")
async def get_sentinel_status():
    latest_cycle = await db.cycles.find_one(sort=[("timestamp", -1)])
    if latest_cycle:
        latest_cycle.pop("_id")
    
    return {
        "active": scheduler.running,
        "thinking_level": manager.thinking_level,
        "latest_cycle": latest_cycle
    }

@api_router.get("/sentinel/cycles")
async def get_cycles():
    cycles = await db.cycles.find({}, {"_id": 0}).sort("timestamp", -1).limit(50).to_list(50)
    return cycles

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO)
