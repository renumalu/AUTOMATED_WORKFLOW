import os
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timezone
import logging

logger = logging.getLogger(__name__)

class SentinelMemory:
    def __init__(self):
        self.mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
        self.client = AsyncIOMotorClient(self.mongo_url)
        self.db = self.client[os.environ.get('DB_NAME', 'sentinel_x_db')]
        self.collection = self.db.memory

    async def add_entry(self, entry_type: str, content: str, confidence: float, cycle_id: str = None):
        doc = {
            "entry_type": entry_type,
            "content": content,
            "confidence": confidence,
            "related_cycle_id": cycle_id,
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
        await self.collection.insert_one(doc)
        logger.info(f"Memory stored: {entry_type}")

    async def get_recent_memories(self, limit=10):
        cursor = self.collection.find().sort("timestamp", -1).limit(limit)
        return await cursor.to_list(length=limit)

    async def get_relevant_memories(self, context_keywords: list):
        # Simple simulation of retrieval (in a real app, use vector search)
        # Here we just fetch recent failures or anomalies
        cursor = self.collection.find({
            "entry_type": {"$in": ["failure", "anomaly", "strategy_change"]}
        }).sort("timestamp", -1).limit(5)
        return await cursor.to_list(length=5)

memory = SentinelMemory()
