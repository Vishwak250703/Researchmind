"""Application configuration and settings."""

import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    """Application settings loaded from environment or request headers."""

    def __init__(self, groq_key: str = None, tavily_key: str = None):
        self.groq_api_key = groq_key or os.getenv("GROQ_API_KEY", "")
        self.tavily_api_key = tavily_key or os.getenv("TAVILY_API_KEY", "")

        # Research depth configurations
        self.depth_configs = {
            "quick": {"max_iterations": 3, "max_sources": 3, "search_queries": 1},
            "standard": {"max_iterations": 6, "max_sources": 6, "search_queries": 2},
            "deep": {"max_iterations": 10, "max_sources": 10, "search_queries": 3},
        }

    def has_keys(self) -> bool:
        return bool(self.groq_api_key) and bool(self.tavily_api_key)

    def get_depth_config(self, depth: str) -> dict:
        return self.depth_configs.get(depth, self.depth_configs["standard"])


# Default settings instance from env
settings = Settings()
