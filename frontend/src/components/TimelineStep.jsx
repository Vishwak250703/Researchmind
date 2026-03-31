import { motion } from 'framer-motion'
import { EVENT_TYPE_CONFIG } from '../utils/constants'

/**
 * A single step in the research timeline.
 * Renders the event type, title, description, and an inline source
 * mini-card when the event type is `source_found`.
 */
export default function TimelineStep({ event }) {
  const config = EVENT_TYPE_CONFIG[event.type] || EVENT_TYPE_CONFIG.thinking
  const dotClass = `timeline-step__dot timeline-step__dot--${event.type === 'source_found' ? 'source' : event.type}`

  return (
    <motion.div
      className="timeline-step"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
    >
      <div className={dotClass} />
      <div className="timeline-step__content">
        <div className="timeline-step__type" style={{ color: config.color }}>
          {config.icon} {config.label}
        </div>
        <div className="timeline-step__title">{event.title}</div>
        <div className="timeline-step__desc">{event.description}</div>

        {event.type === 'source_found' && event.source && (
          <div className="source-mini-card">
            <div className="source-mini-card__favicon">
              {event.source.source_type === 'academic'
                ? '📄'
                : event.source.source_type === 'wikipedia'
                ? '📚'
                : '🌐'}
            </div>
            <div className="source-mini-card__info">
              <div className="source-mini-card__title">{event.source.title}</div>
              <div className="source-mini-card__domain">{event.source.domain}</div>
            </div>
            <div
              className={`source-mini-card__trust source-mini-card__trust--${
                event.source.trust_score >= 0.8
                  ? 'high'
                  : event.source.trust_score >= 0.6
                  ? 'medium'
                  : 'low'
              }`}
            >
              {Math.round(event.source.trust_score * 100)}%
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
