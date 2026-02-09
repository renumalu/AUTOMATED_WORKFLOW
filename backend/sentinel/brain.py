import os
import json
import logging
import asyncio
from typing import Dict, Any
from emergentintegrations.llm.chat import LlmChat, UserMessage
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

class GeminiBrain:
    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY") or os.getenv("EMERGENT_LLM_KEY")
        self.model = "gemini-3-flash-preview" 
        
        if not self.api_key:
            logger.warning("No API Key found for Gemini! Brain will fail.")

    async def reason(self, system_prompt: str, user_prompt: str, context: Dict[str, Any] = None) -> Dict[str, Any]:
        """
        Generic reasoning method using Gemini with Rate Limit Handling.
        """
        try:
            chat = LlmChat(
                api_key=self.api_key,
                session_id="sentinel-brain",
                system_message=system_prompt
            ).with_model("gemini", self.model)

            full_prompt = user_prompt
            if context:
                full_prompt += f"\n\nCONTEXT:\n{json.dumps(context, default=str)}"
            
            full_prompt += "\n\nReturn your response in strict JSON format."

            # Retry logic for transient errors
            max_retries = 2
            for attempt in range(max_retries):
                try:
                    response = await chat.send_message(UserMessage(text=full_prompt))
                    
                    if hasattr(response, 'text'):
                        text = response.text
                    else:
                        text = str(response)
                    
                    text = text.replace("```json", "").replace("```", "").strip()
                    return json.loads(text)
                
                except Exception as e:
                    if "429" in str(e) or "Resource exhausted" in str(e):
                        logger.warning(f"Gemini Rate Limit Hit (Attempt {attempt+1}). backing off...")
                        await asyncio.sleep(2) # Short sleep before retry
                        if attempt == max_retries - 1:
                            return {"error": "Rate Limit Exceeded", "fallback": True}
                    else:
                        raise e

        except Exception as e:
            logger.error(f"Gemini reasoning failed: {e}")
            return {"error": str(e), "fallback": True}

brain = GeminiBrain()
