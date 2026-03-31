import { useState } from 'react'
import { motion } from 'framer-motion'
import ConfidenceScore from './ConfidenceScore'
import SourcePanel from './SourcePanel'
import SourceCard from './SourceCard'

export default function ResearchReport({ report, onNewResearch }) {
  const [selectedSource, setSelectedSource] = useState(null)

  if (!report) return null

  const findSourceForCitation = (citeId) => {
    const citation = report.citations?.find((c) => c.id === citeId)
    if (!citation) return null
    return report.sources?.find((s) => s.id === citation.source_id)
  }

  return (
    <>
      <motion.div
        className="report fade-in"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Header */}
        <div className="report__header">
          <div className="report__topic">Research Report</div>
          <h1 className="report__title">{report.topic}</h1>
          <div className="report__meta">
            <span className="report__meta-item">
              📄 {report.total_sources_consulted || report.sources?.length || 0} sources
            </span>
            <span className="report__meta-item">
              ⏱️ {Math.round(report.research_duration_seconds || 0)}s
            </span>
            <span className="report__meta-item">
              🎯 {Math.round((report.confidence_score || 0) * 100)}% confidence
            </span>
            <span className="report__meta-item" style={{ textTransform: 'capitalize' }}>
              📊 {report.depth} depth
            </span>
          </div>
        </div>

        {/* Summary */}
        <div className="report__section">
          <h2 className="report__section-title">
            <span className="report__section-icon">📋</span>
            Executive Summary
          </h2>
          <p className="report__summary">{report.summary}</p>
        </div>

        {/* Key Findings */}
        {report.key_findings?.length > 0 && (
          <div className="report__section">
            <h2 className="report__section-title">
              <span className="report__section-icon">💡</span>
              Key Findings
            </h2>
            {report.key_findings.map((finding, i) => (
              <div key={i} className={`card finding-card finding-card--${finding.importance || 'medium'}`}>
                <div className="finding-card__number">Finding {i + 1} · {(finding.importance || 'medium').toUpperCase()}</div>
                <div className="finding-card__text">{finding.finding}</div>
                {finding.citation_ids?.length > 0 && (
                  <div className="finding-card__citations">
                    {finding.citation_ids.map((citeId) => {
                      const citation = report.citations?.find((c) => c.id === citeId)
                      return citation ? (
                        <span
                          key={citeId}
                          className="citation-badge"
                          onClick={() => {
                            const src = findSourceForCitation(citeId)
                            if (src) setSelectedSource(src)
                          }}
                          title={citation.title}
                        >
                          [{citation.domain}]
                        </span>
                      ) : null
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Supporting Evidence */}
        {report.supporting_evidence?.length > 0 && (
          <div className="report__section">
            <h2 className="report__section-title">
              <span className="report__section-icon">📊</span>
              Supporting Evidence
            </h2>
            <ul className="report__list">
              {report.supporting_evidence.map((item, i) => (
                <li key={i} className="report__list-item">
                  <span className="report__list-icon" style={{ color: 'var(--color-success)' }}>✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Confidence Score */}
        <div className="report__section">
          <h2 className="report__section-title">
            <span className="report__section-icon">🎯</span>
            Confidence Assessment
          </h2>
          <ConfidenceScore
            score={report.confidence_score}
            breakdown={report.confidence_breakdown}
          />
        </div>

        {/* Risks & Limitations */}
        {report.risks_limitations?.length > 0 && (
          <div className="report__section">
            <h2 className="report__section-title">
              <span className="report__section-icon">⚠️</span>
              Risks & Limitations
            </h2>
            <ul className="report__list">
              {report.risks_limitations.map((item, i) => (
                <li key={i} className="report__list-item">
                  <span className="report__list-icon" style={{ color: 'var(--color-warning)' }}>△</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Next Steps */}
        {report.next_steps?.length > 0 && (
          <div className="report__section">
            <h2 className="report__section-title">
              <span className="report__section-icon">🚀</span>
              Recommended Next Steps
            </h2>
            <ul className="report__list">
              {report.next_steps.map((item, i) => (
                <li key={i} className="report__list-item">
                  <span className="report__list-icon" style={{ color: 'var(--color-accent)' }}>→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Sources */}
        <div className="report__section">
          <h2 className="report__section-title">
            <span className="report__section-icon">📚</span>
            Sources ({report.sources?.length || 0})
          </h2>
          <div style={{ display: 'grid', gap: '12px' }}>
            {report.sources?.map((source) => (
              <SourceCard key={source.id} source={source} onSelect={setSelectedSource} />
            ))}
          </div>
        </div>

        {/* Actions */}
        <div style={{ textAlign: 'center', marginTop: '48px', paddingBottom: '40px' }}>
          <button className="btn btn--primary btn--large" onClick={onNewResearch}>
            🔍 Start New Research
          </button>
        </div>
      </motion.div>

      {/* Source Detail Panel */}
      {selectedSource && (
        <SourcePanel source={selectedSource} onClose={() => setSelectedSource(null)} />
      )}
    </>
  )
}
