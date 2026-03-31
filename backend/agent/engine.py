"""ReAct agent engine — the core research loop."""

import json
import time
import asyncio
from typing import AsyncGenerator, List, Dict, Any

from agent.schemas import (
    ResearchRequest, ResearchEvent, EventType, Source,
    ResearchReport, AgentAction,
)
from agent.prompts import REACT_SYSTEM_PROMPT
from services.llm import LLMService
from services.report_generator import generate_report
from tools.base import BaseTool
from config import Settings


class ResearchAgent:
    """ReAct-style autonomous research agent."""

    def __init__(self, settings: Settings):
        self.settings = settings
        self.llm = LLMService(api_key=settings.groq_api_key)
        self.tools: Dict[str, BaseTool] = {}
        self.sources: List[Source] = []
        self.observations: List[str] = []
        self.events: List[ResearchEvent] = []
        self._setup_tools()

    def _setup_tools(self):
        """Initialize all available tools."""
        from tools.web_search import WebSearchTool
        from tools.web_reader import WebReaderTool
        from tools.arxiv_search import ArxivSearchTool
        from tools.wikipedia import WikipediaTool

        self.tools["web_search"] = WebSearchTool(api_key=self.settings.tavily_api_key)
        self.tools["read_url"] = WebReaderTool()
        self.tools["arxiv_search"] = ArxivSearchTool()
        self.tools["wikipedia"] = WikipediaTool()

    def _get_tools_description(self) -> str:
        """Generate tool descriptions for the system prompt."""
        desc = []
        for tool in self.tools.values():
            desc.append(f"- {tool.name}: {tool.description}\n  Parameters: {tool.parameters_schema}")
        return "\n".join(desc)

    def _emit_event(self, event_type: EventType, title: str, description: str,
                    data: dict = None, source: Source = None) -> ResearchEvent:
        """Create and store a research event."""
        event = ResearchEvent(
            type=event_type,
            title=title,
            description=description,
            data=data,
            source=source,
        )
        self.events.append(event)
        return event

    async def _parse_agent_response(self, response: str) -> AgentAction:
        """Parse the LLM's JSON response into an AgentAction."""
        try:
            # Try to extract JSON from the response
            text = response.strip()

            # Handle cases where LLM wraps JSON in markdown code blocks
            if "```json" in text:
                text = text.split("```json")[1].split("```")[0].strip()
            elif "```" in text:
                text = text.split("```")[1].split("```")[0].strip()

            data = json.loads(text)

            thought = data.get("thought", "Thinking...")
            action = data.get("action", {})
            tool = action.get("tool", "finish")
            params = action.get("params", {})

            return AgentAction(tool=tool, tool_input=params, reasoning=thought)

        except (json.JSONDecodeError, KeyError, TypeError):
            # If parsing fails, try to extract useful info
            if "finish" in response.lower():
                return AgentAction(
                    tool="finish",
                    tool_input={},
                    reasoning="Finishing research based on gathered information.",
                )
            # Default: do a web search with the topic
            return AgentAction(
                tool="finish",
                tool_input={},
                reasoning="Unable to parse response, finishing with collected data.",
            )

    async def run(self, request: ResearchRequest) -> AsyncGenerator[str, None]:
        """
        Execute the full research loop, yielding SSE events.
        
        Yields JSON-encoded ResearchEvent objects.
        """
        start_time = time.time()
        depth_config = self.settings.get_depth_config(request.depth.value)
        max_iterations = depth_config["max_iterations"]

        # Reset state
        self.sources = []
        self.observations = []
        self.events = []

        # Initial planning event
        event = self._emit_event(
            EventType.THINKING,
            "Analyzing Research Topic",
            f'Planning research strategy for: "{request.topic}"',
        )
        yield self._format_sse(event)
        await asyncio.sleep(0.3)

        # Build system prompt
        system_prompt = REACT_SYSTEM_PROMPT.format(
            tools_description=self._get_tools_description(),
            max_iterations=max_iterations,
        )

        # Conversation history for the agent
        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": f'Research this topic thoroughly: "{request.topic}"\n\nRespond with your first thought and action as JSON.'},
        ]

        # ReAct loop
        iteration = 0
        while iteration < max_iterations:
            iteration += 1

            try:
                # Get agent's next action
                response = await self.llm.chat_json(
                    messages=messages,
                    temperature=0.3,
                    max_tokens=1024,
                )

                action = await self._parse_agent_response(response)

                # Emit thinking event
                event = self._emit_event(
                    EventType.THINKING,
                    f"Step {iteration}: Reasoning",
                    action.reasoning[:200],
                )
                yield self._format_sse(event)
                await asyncio.sleep(0.2)

                # Check if agent wants to finish
                if action.tool == "finish":
                    break

                # Execute the tool
                tool = self.tools.get(action.tool)
                if not tool:
                    # Unknown tool, add to messages and continue
                    messages.append({"role": "assistant", "content": response})
                    messages.append({
                        "role": "user",
                        "content": f'Tool "{action.tool}" not found. Available tools: {list(self.tools.keys())}. Try again.',
                    })
                    continue

                # Emit action event
                action_type_map = {
                    "web_search": (EventType.SEARCHING, "Searching the Web"),
                    "read_url": (EventType.READING, "Reading Source"),
                    "arxiv_search": (EventType.SEARCHING, "Searching Academic Papers"),
                    "wikipedia": (EventType.SEARCHING, "Searching Wikipedia"),
                }
                evt_type, evt_title = action_type_map.get(
                    action.tool, (EventType.ANALYZING, "Executing Tool")
                )

                param_desc = action.tool_input.get("query", action.tool_input.get("url", ""))
                event = self._emit_event(evt_type, evt_title, f"{param_desc[:100]}")
                yield self._format_sse(event)

                # Execute tool
                result = await tool.execute(action.tool_input)

                # Process sources
                new_sources = []
                for src_data in result.get("sources", []):
                    source = Source(**src_data) if isinstance(src_data, dict) else src_data
                    # Avoid duplicate URLs
                    if not any(s.url == source.url for s in self.sources):
                        self.sources.append(source)
                        new_sources.append(source)

                        # Emit source found event
                        event = self._emit_event(
                            EventType.SOURCE_FOUND,
                            "Source Discovered",
                            source.title[:100],
                            source=source,
                        )
                        yield self._format_sse(event)
                        await asyncio.sleep(0.15)

                # Store observation
                obs_text = result.get("result", "No result")
                self.observations.append(obs_text)

                # Add to conversation
                messages.append({"role": "assistant", "content": response})

                obs_summary = obs_text[:1500]
                if not result.get("success", False):
                    obs_summary = f"TOOL FAILED: {obs_summary}. Try a different approach."

                messages.append({
                    "role": "user",
                    "content": f"OBSERVATION from {action.tool}:\n{obs_summary}\n\nSources found so far: {len(self.sources)}. Continue researching or finish if you have enough information. Respond with JSON.",
                })

                # Keep message history manageable
                if len(messages) > 16:
                    # Keep system prompt + last 12 messages
                    messages = messages[:1] + messages[-12:]

            except Exception as e:
                event = self._emit_event(
                    EventType.ERROR,
                    "Research Step Error",
                    f"Error in step {iteration}: {str(e)[:100]}. Continuing...",
                )
                yield self._format_sse(event)

                # Try to continue
                if iteration < max_iterations:
                    messages.append({
                        "role": "user",
                        "content": f"An error occurred: {str(e)[:200]}. Please continue with a different approach. Respond with JSON.",
                    })

        # Synthesis phase
        event = self._emit_event(
            EventType.SYNTHESIZING,
            "Synthesizing Research",
            f"Analyzing {len(self.sources)} sources to generate comprehensive report...",
        )
        yield self._format_sse(event)

        duration = time.time() - start_time

        try:
            report = await generate_report(
                topic=request.topic,
                sources=self.sources,
                observations=self.observations,
                llm=self.llm,
                depth=request.depth.value,
                duration=duration,
            )
        except Exception as e:
            # Fallback report
            from services.confidence import calculate_confidence
            conf_score, conf_breakdown = calculate_confidence(self.sources)
            report = ResearchReport(
                topic=request.topic,
                summary=f"Research on '{request.topic}' gathered {len(self.sources)} sources. Report synthesis encountered an error: {str(e)[:100]}",
                sources=self.sources,
                confidence_score=conf_score,
                confidence_breakdown=conf_breakdown,
                total_sources_consulted=len(self.sources),
                research_duration_seconds=duration,
                depth=request.depth.value,
            )

        # Emit completion event with the full report
        event = self._emit_event(
            EventType.COMPLETE,
            "Research Complete",
            f"Generated report with {len(report.citations)} citations from {len(report.sources)} sources.",
            data={"report": report.model_dump()},
        )
        yield self._format_sse(event)

    def _format_sse(self, event: ResearchEvent) -> str:
        """Format event as SSE data line."""
        return json.dumps(event.model_dump())
