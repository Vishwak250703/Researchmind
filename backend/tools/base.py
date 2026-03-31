"""Base tool class for the research agent."""

from abc import ABC, abstractmethod
from typing import Any, Dict


class BaseTool(ABC):
    """Abstract base class for all agent tools."""

    @property
    @abstractmethod
    def name(self) -> str:
        """Unique name for the tool."""
        pass

    @property
    @abstractmethod
    def description(self) -> str:
        """Description of what the tool does, used by the agent to decide when to use it."""
        pass

    @property
    def parameters_schema(self) -> str:
        """JSON schema description of expected parameters."""
        return "{}"

    @abstractmethod
    async def execute(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """
        Execute the tool with given parameters.
        
        Returns:
            Dict with at least 'success' (bool) and 'result' (str) keys,
            plus optional 'sources' list.
        """
        pass

    def get_tool_spec(self) -> Dict[str, str]:
        """Return tool specification for the LLM prompt."""
        return {
            "name": self.name,
            "description": self.description,
            "parameters": self.parameters_schema,
        }
