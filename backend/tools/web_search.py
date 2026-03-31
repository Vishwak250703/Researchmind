"""Web search tool using Tavily API."""

import uuid
from typing import Any, Dict
from urllib.parse import urlparse

from tools.base import BaseTool


class WebSearchTool(BaseTool):
    """Search the web using Tavily API for relevant, up-to-date information."""

    def __init__(self, api_key: str):
        self.api_key = api_key

    @property
    def name(self) -> str:
        return "web_search"

    @property
    def description(self) -> str:
        return (
            "Search the web for current information on a topic. "
            "Returns relevant web pages with titles, URLs, and content snippets. "
            "Use this for general research, news, and current information."
        )

    @property
    def parameters_schema(self) -> str:
        return '{"query": "string - the search query"}'

    async def execute(self, params: Dict[str, Any]) -> Dict[str, Any]:
        query = params.get("query", "")
        if not query:
            return {"success": False, "result": "No query provided", "sources": []}

        try:
            from tavily import TavilyClient

            client = TavilyClient(api_key=self.api_key)
            response = client.search(
                query=query,
                max_results=5,
                include_raw_content=False,
                search_depth="advanced",
            )

            sources = []
            results_text = []

            for item in response.get("results", []):
                url = item.get("url", "")
                domain = urlparse(url).netloc if url else "unknown"
                trust = self._calculate_trust(domain)

                source = {
                    "id": str(uuid.uuid4())[:8],
                    "url": url,
                    "title": item.get("title", "Untitled"),
                    "domain": domain,
                    "snippet": item.get("content", "")[:300],
                    "content": item.get("content", ""),
                    "source_type": "web",
                    "trust_score": trust,
                    "relevance_score": item.get("score", 0.5),
                }
                sources.append(source)
                results_text.append(
                    f"[{source['title']}] ({source['domain']}): {source['snippet']}"
                )

            return {
                "success": True,
                "result": "\n\n".join(results_text) if results_text else "No results found.",
                "sources": sources,
            }

        except Exception as e:
            return {
                "success": False,
                "result": f"Web search failed: {str(e)}",
                "sources": [],
            }

    def _calculate_trust(self, domain: str) -> float:
        """Estimate trust score based on domain."""
        high_trust = [
            "nature.com", "science.org", "ieee.org", "acm.org",
            "arxiv.org", "nih.gov", "gov", "edu",
            "reuters.com", "bbc.com", "nytimes.com", "theguardian.com",
            "techcrunch.com", "wired.com", "arstechnica.com",
        ]
        medium_trust = [
            "medium.com", "dev.to", "towardsdatascience.com",
            "stackoverflow.com", "github.com", "wikipedia.org",
            "huggingface.co",
        ]

        domain_lower = domain.lower()
        for d in high_trust:
            if d in domain_lower:
                return 0.9
        for d in medium_trust:
            if d in domain_lower:
                return 0.7
        return 0.5
