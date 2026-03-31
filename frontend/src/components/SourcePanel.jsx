export default function SourcePanel({ source, onClose }) {
  if (!source) return null

  const getTrustLevel = (score) => {
    if (score >= 0.8) return { label: 'High Trust', cls: 'high' }
    if (score >= 0.6) return { label: 'Medium Trust', cls: 'medium' }
    return { label: 'Low Trust', cls: 'low' }
  }

  const trust = getTrustLevel(source.trust_score || 0)

  return (
    <>
      <div className="source-panel-overlay" onClick={onClose} />
      <div className="source-panel">
        <div className="source-panel__header">
          <h3 style={{ fontSize: '16px', fontWeight: 600 }}>Source Details</h3>
          <button className="source-panel__close" onClick={onClose}>✕</button>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <span className={`source-card__type-badge source-card__type-badge--${source.source_type || 'web'}`}>
            {source.source_type || 'web'}
          </span>
        </div>

        <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px', lineHeight: 1.4 }}>
          {source.title}
        </h2>

        <p style={{ fontSize: '13px', color: 'var(--color-text-tertiary)', marginBottom: '16px' }}>
          {source.domain}
        </p>

        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          <span className={`source-mini-card__trust source-mini-card__trust--${trust.cls}`}>
            {trust.label}: {Math.round((source.trust_score || 0) * 100)}%
          </span>
          <span className={`source-mini-card__trust source-mini-card__trust--${source.relevance_score >= 0.8 ? 'high' : 'medium'}`}>
            Relevance: {Math.round((source.relevance_score || 0) * 100)}%
          </span>
        </div>

        {source.authors?.length > 0 && (
          <div style={{ marginBottom: '16px' }}>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-tertiary)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Authors
            </div>
            <div style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>
              {source.authors.join(', ')}
            </div>
          </div>
        )}

        {source.published_date && (
          <div style={{ marginBottom: '16px' }}>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-tertiary)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Published
            </div>
            <div style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>
              {source.published_date}
            </div>
          </div>
        )}

        <div style={{ marginBottom: '24px' }}>
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-tertiary)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Content Extract
          </div>
          <div style={{
            fontSize: '14px',
            lineHeight: 1.7,
            color: 'var(--color-text-secondary)',
            background: 'var(--color-bg-secondary)',
            padding: '16px',
            borderRadius: '12px',
            maxHeight: '300px',
            overflowY: 'auto',
          }}>
            {source.content || source.snippet || 'No content extracted.'}
          </div>
        </div>

        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary"
          style={{ width: '100%', textAlign: 'center' }}
        >
          Visit Original Source →
        </a>
      </div>
    </>
  )
}
