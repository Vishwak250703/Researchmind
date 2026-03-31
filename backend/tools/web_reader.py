"""Web reader tool — fetch and extract content from URLs."""

import uuid
from typing import Any, Dict
from urllib.parse import urlparse

import httpx
from bs4 import BeautifulSoup

from tools.base import BaseTool


class WebReaderTool(BaseTool):
    """Read and extract the main content from a web page URL."""

    @property
    def name(self) -> str:
        return "read_url"

    @property
    def description(self) -> str:
        return (
            "Read the full content of a web page given its URL. "
            "Extracts the main text content, removing navigation, ads, and boilerplate. "
            "Use this when you need deeper information from a specific source."
        )

    @property
    def parameters_schema(self) -> str:
        return '{"url": "string - the URL to read"}'

    async def execute(self, params: Dict[str, Any]) -> Dict[str, Any]:
        url = params.get("url", "")
        if not url:
            return {"success": False, "result": "No URL provided", "sources": []}

        try:
            async with httpx.AsyncClient(
                timeout=15.0,
                follow_redirects=True,
                headers={
                    "User-Agent": "Mozilla/5.0 (compatible; ResearchMind/1.0; +https://researchmind.app)"
                },
            ) as client:
                resp = await client.get(url)
                resp.raise_for_status()

            soup = BeautifulSoup(resp.text, "lxml")

            # Remove scripts, styles, nav, footer
            for tag in soup(["script", "style", "nav", "footer", "header", "aside", "iframe"]):
                tag.decompose()

            # Try to find main content
            main = soup.find("main") or soup.find("article") or soup.find("body")
            if main is None:
                main = soup

            # Extract text
            text = main.get_text(separator="\n", strip=True)

            # Clean up excessive whitespace
            lines = [line.strip() for line in text.splitlines() if line.strip()]
            content = "\n".join(lines)

            # Truncate for LLM context
            max_chars = 4000
            if len(content) > max_chars:
                content = content[:max_chars] + "\n... [content truncated]"

            title = soup.title.string if soup.title else "Unknown"
            domain = urlparse(url).netloc

            source = {
                "id": str(uuid.uuid4())[:8],
                "url": url,
                "title": title.strip() if title else domain,
                "domain": domain,
                "snippet": content[:200],
                "content": content,
                "source_type": "web",
                "trust_score": 0.6,
                "relevance_score": 0.7,
            }

            return {
                "success": True,
                "result": f"Content from {domain}:\n\n{content}",
                "sources": [source],
            }

        except httpx.TimeoutException:
            return {"success": False, "result": f"Timeout reading {url}", "sources": []}
        except Exception as e:
            return {"success": False, "result": f"Failed to read {url}: {str(e)}", "sources": []}
