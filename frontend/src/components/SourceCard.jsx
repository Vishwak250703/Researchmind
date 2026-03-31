/**
 * Displays a single source with type badge, title, domain, snippet,
 * trust score, and a link to the original URL.
 * Click on the card triggers onSelect(source) to open the detail panel.
 */
export default function SourceCard({ source, onSelect }) {
  const getTrustLevel = (score) => {
    if (score >= 0.8) return 'high'
    if (score >= 0.6) return 'medium'
    return 'low'
  }

  return (
    <div className="card source-card" onClick={() => onSelect?.(source)}>
      <div className="source-card__header">
        <span className={`source-card__type-badge source-card__type-badge--${source.source_type}`}>
          {source.source_type}
        </span>
        <div>
          <div className="source-card__title">{source.title}</div>
          <div className="source-card__domain">{source.domain}</div>
        </div>
      </div>

      <div className="source-card__snippet">{source.snippet}</div>

      <div className="source-card__footer">
        <span className={`source-mini-card__trust source-mini-card__trust--${getTrustLevel(source.trust_score)}`}>
          Trust: {Math.round((source.trust_score || 0) * 100)}%
        </span>
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          style={{ fontSize: '12px' }}
        >
          Visit Source →
        </a>
      </div>
    </div>
  )
}
