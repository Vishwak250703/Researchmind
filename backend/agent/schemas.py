"""Pydantic models for the research agent."""

from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
from enum import Enum


class ResearchDepth(str, Enum):
    QUICK = "quick"
    STANDARD = "standard"
    DEEP = "deep"


class ResearchRequest(BaseModel):
    """Incoming research request from frontend."""
    topic: str = Field(..., min_length=3, max_length=500, description="Research topic or query")
    depth: ResearchDepth = Field(default=ResearchDepth.STANDARD, description="Research depth level")


class Source(BaseModel):
    """A research source with metadata."""
    id: str = ""
    url: str = ""
    title: str = ""
    domain: str = ""
    snippet: str = ""
    content: str = ""
    source_type: str = "web"  # web, academic, wikipedia
    trust_score: float = 0.5  # 0.0 to 1.0
    relevance_score: float = 0.5
    published_date: Optional[str] = None
    authors: Optional[List[str]] = None


class EventType(str, Enum):
    THINKING = "thinking"
    SEARCHING = "searching"
    READING = "reading"
    ANALYZING = "analyzing"
    SOURCE_FOUND = "source_found"
    SYNTHESIZING = "synthesizing"
    COMPLETE = "complete"
    ERROR = "error"


class ResearchEvent(BaseModel):
    """A single event in the research timeline."""
    type: EventType
    title: str
    description: str
    timestamp: str = Field(default_factory=lambda: datetime.now().isoformat())
    data: Optional[dict] = None
    source: Optional[Source] = None


class ConfidenceBreakdown(BaseModel):
    """Breakdown of the confidence score."""
    source_quality: float = Field(0.0, ge=0.0, le=1.0)
    consistency: float = Field(0.0, ge=0.0, le=1.0)
    coverage: float = Field(0.0, ge=0.0, le=1.0)
    recency: float = Field(0.0, ge=0.0, le=1.0)


class KeyFinding(BaseModel):
    """A single key finding with citations."""
    finding: str
    citation_ids: List[str] = []
    importance: str = "medium"  # high, medium, low


class Citation(BaseModel):
    """A citation reference."""
    id: str
    source_id: str
    text: str
    url: str
    title: str
    domain: str


class ResearchReport(BaseModel):
    """Complete structured research report."""
    topic: str = ""
    summary: str = ""
    key_findings: List[KeyFinding] = []
    supporting_evidence: List[str] = []
    risks_limitations: List[str] = []
    next_steps: List[str] = []
    confidence_score: float = 0.0
    confidence_breakdown: ConfidenceBreakdown = ConfidenceBreakdown()
    citations: List[Citation] = []
    sources: List[Source] = []
    total_sources_consulted: int = 0
    research_duration_seconds: float = 0.0
    depth: str = "standard"


class AgentAction(BaseModel):
    """An action the agent decides to take."""
    tool: str
    tool_input: dict
    reasoning: str


class AgentObservation(BaseModel):
    """Observation from a tool execution."""
    tool: str
    result: str
    success: bool = True
    source: Optional[Source] = None
