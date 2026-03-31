"""Report generation service — turns raw research into a structured report."""

import json
from typing import List
from agent.schemas import Source, ResearchReport, KeyFinding, Citation, ConfidenceBreakdown
from services.llm import LLMService
from services.confidence import calculate_confidence


SYNTHESIS_PROMPT = """You are a senior research analyst. Given the following research data collected from multiple sources, produce a comprehensive, well-structured research report.

RESEARCH TOPIC: {topic}

COLLECTED INFORMATION:
{collected_info}

SOURCES AVAILABLE:
{sources_info}

Generate a JSON object with EXACTLY this structure:
{{
    "summary": "A comprehensive 3-5 sentence executive summary of the research findings",
    "key_findings": [
        {{
            "finding": "Clear, specific finding statement",
            "citation_ids": ["source_id1", "source_id2"],
            "importance": "high|medium|low"
        }}
    ],
    "supporting_evidence": [
        "Specific evidence point with context"
    ],
    "risks_limitations": [
        "Specific risk or limitation of the findings"
    ],
    "next_steps": [
        "Actionable recommendation for further research or action"
    ]
}}

RULES:
1. Include 4-6 key findings, ordered by importance.
2. Every finding MUST reference at least one source_id from the available sources.
3. Include 3-5 supporting evidence points.
4. Include 2-4 risks/limitations.
5. Include 3-5 next steps.
6. Be specific, factual, and cite sources. Do NOT hallucinate or make up information not in the collected data.
7. The summary should synthesize across all findings.
"""


async def generate_report(
    topic: str,
    sources: List[Source],
    observations: List[str],
    llm: LLMService,
    depth: str = "standard",
    duration: float = 0.0,
) -> ResearchReport:
    """Generate a structured research report from collected data."""

    # Build source info for the prompt
    sources_info = ""
    for s in sources:
        sources_info += f"- [{s.id}] {s.title} ({s.domain}, type={s.source_type}, trust={s.trust_score})\n"
        sources_info += f"  URL: {s.url}\n"
        sources_info += f"  Content: {s.content[:500]}\n\n"

    collected_info = "\n\n---\n\n".join(observations[-10:])  # Last 10 observations

    prompt = SYNTHESIS_PROMPT.format(
        topic=topic,
        collected_info=collected_info[:8000],
        sources_info=sources_info[:4000],
    )

    try:
        result = await llm.chat_json(
            messages=[{"role": "user", "content": prompt}],
            temperature=0.2,
            max_tokens=4096,
        )

        data = json.loads(result)

        # Build citations from findings
        citations = []
        seen_source_ids = set()
        for finding in data.get("key_findings", []):
            for sid in finding.get("citation_ids", []):
                if sid not in seen_source_ids:
                    source = next((s for s in sources if s.id == sid), None)
                    if source:
                        citations.append(Citation(
                            id=f"cite-{len(citations)+1}",
                            source_id=sid,
                            text=source.title,
                            url=source.url,
                            title=source.title,
                            domain=source.domain,
                        ))
                        seen_source_ids.add(sid)

        # If no citations were matched, create citations from all sources
        if not citations:
            for i, s in enumerate(sources):
                citations.append(Citation(
                    id=f"cite-{i+1}",
                    source_id=s.id,
                    text=s.title,
                    url=s.url,
                    title=s.title,
                    domain=s.domain,
                ))

        # Calculate confidence
        conf_score, conf_breakdown = calculate_confidence(sources)

        # Build key findings
        key_findings = []
        for f in data.get("key_findings", []):
            # Map source IDs to citation IDs
            cite_ids = []
            for sid in f.get("citation_ids", []):
                cite = next((c for c in citations if c.source_id == sid), None)
                if cite:
                    cite_ids.append(cite.id)
            key_findings.append(KeyFinding(
                finding=f["finding"],
                citation_ids=cite_ids if cite_ids else [citations[0].id] if citations else [],
                importance=f.get("importance", "medium"),
            ))

        report = ResearchReport(
            topic=topic,
            summary=data.get("summary", "Research summary not available."),
            key_findings=key_findings,
            supporting_evidence=data.get("supporting_evidence", []),
            risks_limitations=data.get("risks_limitations", []),
            next_steps=data.get("next_steps", []),
            confidence_score=conf_score,
            confidence_breakdown=conf_breakdown,
            citations=citations,
            sources=sources,
            total_sources_consulted=len(sources),
            research_duration_seconds=duration,
            depth=depth,
        )

        return report

    except json.JSONDecodeError:
        # Fallback report if LLM doesn't return valid JSON
        conf_score, conf_breakdown = calculate_confidence(sources)
        return ResearchReport(
            topic=topic,
            summary=f"Research on '{topic}' gathered {len(sources)} sources but report synthesis encountered an error. Raw findings are available in the source panel.",
            sources=sources,
            confidence_score=conf_score,
            confidence_breakdown=conf_breakdown,
            total_sources_consulted=len(sources),
            research_duration_seconds=duration,
            depth=depth,
        )
