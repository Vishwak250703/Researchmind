"""Wikipedia tool for factual grounding."""

import uuid
from typing import Any, Dict

import httpx

from tools.base import BaseTool


class WikipediaTool(BaseTool):
    """Search Wikipedia for factual, encyclopedic information."""

    @property
    def name(self) -> str:
        return "wikipedia"

    @property
    def description(self) -> str:
        return (
            "Search Wikipedia for factual background information on a topic. "
            "Returns article summaries with key facts. "
            "Use this for establishing factual grounding and background context."
        )

    @property
    def parameters_schema(self) -> str:
        return '{"query": "string - the Wikipedia search query"}'

    async def execute(self, params: Dict[str, Any]) -> Dict[str, Any]:
        query = params.get("query", "")
        if not query:
            return {"success": False, "result": "No query provided", "sources": []}

        try:
            # Search for articles
            search_url = "https://en.wikipedia.org/w/api.php"
            search_params = {
                "action": "query",
                "list": "search",
                "srsearch": query,
                "srlimit": 3,
                "format": "json",
            }

            async with httpx.AsyncClient(timeout=10.0) as client:
                resp = await client.get(search_url, params=search_params)
                resp.raise_for_status()
                data = resp.json()

            results = data.get("query", {}).get("search", [])
            if not results:
                return {"success": True, "result": "No Wikipedia articles found.", "sources": []}

            sources = []
            results_text = []

            for item in results[:3]:
                title = item.get("title", "")
                page_id = item.get("pageid", 0)

                # Get article summary
                summary_params = {
                    "action": "query",
                    "pageids": page_id,
                    "prop": "extracts",
                    "exintro": True,
                    "explaintext": True,
                    "format": "json",
                }

                async with httpx.AsyncClient(timeout=10.0) as client:
                    resp = await client.get(search_url, params=summary_params)
                    resp.raise_for_status()
                    page_data = resp.json()

                pages = page_data.get("query", {}).get("pages", {})
                page = pages.get(str(page_id), {})
                extract = page.get("extract", "No content available.")

                # Truncate long extracts
                if len(extract) > 2000:
                    extract = extract[:2000] + "..."

                url = f"https://en.wikipedia.org/wiki/{title.replace(' ', '_')}"

                source = {
                    "id": str(uuid.uuid4())[:8],
                    "url": url,
                    "title": title,
                    "domain": "en.wikipedia.org",
                    "snippet": extract[:200],
                    "content": extract,
                    "source_type": "wikipedia",
                    "trust_score": 0.75,
                    "relevance_score": 0.7,
                }
                sources.append(source)
                results_text.append(f"📚 {title}\n{extract[:400]}...")

            return {
                "success": True,
                "result": "\n\n".join(results_text),
                "sources": sources,
            }

        except Exception as e:
            return {
                "success": False,
                "result": f"Wikipedia search failed: {str(e)}",
                "sources": [],
            }
