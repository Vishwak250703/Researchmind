"""arXiv academic paper search tool."""

import uuid
from typing import Any, Dict

from tools.base import BaseTool


class ArxivSearchTool(BaseTool):
    """Search arXiv for academic papers and research."""

    @property
    def name(self) -> str:
        return "arxiv_search"

    @property
    def description(self) -> str:
        return (
            "Search arXiv for academic papers on a scientific or technical topic. "
            "Returns paper titles, authors, abstracts, and URLs. "
            "Use this for scientific research, technical topics, and academic sources."
        )

    @property
    def parameters_schema(self) -> str:
        return '{"query": "string - the search query for academic papers"}'

    async def execute(self, params: Dict[str, Any]) -> Dict[str, Any]:
        query = params.get("query", "")
        if not query:
            return {"success": False, "result": "No query provided", "sources": []}

        try:
            import arxiv

            client = arxiv.Client()
            search = arxiv.Search(
                query=query,
                max_results=5,
                sort_by=arxiv.SortCriterion.Relevance,
            )

            sources = []
            results_text = []

            for paper in client.results(search):
                authors = [a.name for a in paper.authors[:3]]
                author_str = ", ".join(authors)
                if len(paper.authors) > 3:
                    author_str += " et al."

                abstract = paper.summary.replace("\n", " ")[:500]
                published = paper.published.strftime("%Y-%m-%d") if paper.published else "Unknown"

                source = {
                    "id": str(uuid.uuid4())[:8],
                    "url": paper.entry_id,
                    "title": paper.title,
                    "domain": "arxiv.org",
                    "snippet": abstract[:200],
                    "content": f"Title: {paper.title}\nAuthors: {author_str}\nPublished: {published}\n\nAbstract:\n{abstract}",
                    "source_type": "academic",
                    "trust_score": 0.9,
                    "relevance_score": 0.8,
                    "published_date": published,
                    "authors": authors,
                }
                sources.append(source)
                results_text.append(
                    f"📄 {paper.title} ({author_str}, {published})\n   {abstract[:200]}..."
                )

            return {
                "success": True,
                "result": "\n\n".join(results_text) if results_text else "No papers found.",
                "sources": sources,
            }

        except Exception as e:
            return {
                "success": False,
                "result": f"arXiv search failed: {str(e)}",
                "sources": [],
            }
