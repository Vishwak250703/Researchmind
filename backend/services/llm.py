"""Groq LLM client wrapper."""

from groq import AsyncGroq
from typing import List, Dict, Optional


class LLMService:
    """Wrapper around Groq API for LLM inference."""

    def __init__(self, api_key: str, model: str = "llama-3.3-70b-versatile"):
        self.client = AsyncGroq(api_key=api_key)
        self.model = model
        self.total_tokens_used = 0

    async def chat(
        self,
        messages: List[Dict[str, str]],
        temperature: float = 0.3,
        max_tokens: int = 4096,
        response_format: Optional[dict] = None,
    ) -> str:
        """Send a chat completion request to Groq."""
        try:
            kwargs = {
                "model": self.model,
                "messages": messages,
                "temperature": temperature,
                "max_tokens": max_tokens,
            }
            if response_format:
                kwargs["response_format"] = response_format

            response = await self.client.chat.completions.create(**kwargs)

            if response.usage:
                self.total_tokens_used += response.usage.total_tokens

            return response.choices[0].message.content or ""

        except Exception as e:
            raise RuntimeError(f"LLM request failed: {str(e)}")

    async def chat_json(
        self,
        messages: List[Dict[str, str]],
        temperature: float = 0.2,
        max_tokens: int = 4096,
    ) -> str:
        """Send a chat completion request expecting JSON output."""
        return await self.chat(
            messages=messages,
            temperature=temperature,
            max_tokens=max_tokens,
            response_format={"type": "json_object"},
        )
