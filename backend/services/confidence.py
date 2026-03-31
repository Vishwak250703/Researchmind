"""Confidence scoring service."""

from typing import List
from agent.schemas import Source, ConfidenceBreakdown


def calculate_confidence(sources: List[Source], report_text: str = "") -> tuple:
    """
    Calculate confidence score based on source quality, consistency, and coverage.
    
    Returns:
        Tuple of (overall_score: float, breakdown: ConfidenceBreakdown)
    """
    if not sources:
        return 0.0, ConfidenceBreakdown()

    # 1. Source Quality (30% weight)
    trust_scores = [s.trust_score for s in sources]
    avg_trust = sum(trust_scores) / len(trust_scores)

    # Bonus for academic sources
    academic_count = sum(1 for s in sources if s.source_type == "academic")
    academic_bonus = min(academic_count * 0.05, 0.15)
    source_quality = min(avg_trust + academic_bonus, 1.0)

    # 2. Consistency (30% weight)
    # More sources generally means more cross-validation opportunity
    unique_domains = len(set(s.domain for s in sources))
    if unique_domains >= 4:
        consistency = 0.9
    elif unique_domains >= 3:
        consistency = 0.75
    elif unique_domains >= 2:
        consistency = 0.6
    else:
        consistency = 0.4

    # 3. Coverage (25% weight)
    total = len(sources)
    if total >= 6:
        coverage = 0.95
    elif total >= 4:
        coverage = 0.8
    elif total >= 2:
        coverage = 0.6
    else:
        coverage = 0.35

    # 4. Recency (15% weight)
    has_dates = [s for s in sources if s.published_date]
    if has_dates:
        recency = 0.8  # If sources have dates, assume reasonably recent
    else:
        recency = 0.5  # Unknown recency

    # Weighted overall
    overall = (
        source_quality * 0.30
        + consistency * 0.30
        + coverage * 0.25
        + recency * 0.15
    )

    # Scale to 0-100 for display, with slight boost to avoid unfairly low scores
    overall_display = min(round(overall * 100), 97)

    breakdown = ConfidenceBreakdown(
        source_quality=round(source_quality, 2),
        consistency=round(consistency, 2),
        coverage=round(coverage, 2),
        recency=round(recency, 2),
    )

    return overall_display / 100.0, breakdown
