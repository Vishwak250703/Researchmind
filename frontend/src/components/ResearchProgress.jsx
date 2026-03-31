import { useEffect, useRef } from 'react'
import TimelineStep from './TimelineStep'

export default function ResearchProgress({ topic, events, sources }) {
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [events])

  const isComplete = events.some((e) => e.type === 'complete')
  const isSynthesizing = events.some((e) => e.type === 'synthesizing')

  return (
    <div className="research-progress fade-in">
      <div className="research-progress__header">
        <h2 className="research-progress__title">
          {isComplete ? '✅ Research Complete' : isSynthesizing ? '✨ Synthesizing Report' : '🔍 Researching...'}
        </h2>
        <p className="research-progress__topic">"{topic}"</p>

        {!isComplete && (
          <div className="research-progress__loader">
            <div className="research-progress__dot" />
            <div className="research-progress__dot" />
            <div className="research-progress__dot" />
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '12px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-accent)' }}>{sources.length}</div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>Sources Found</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text-primary)' }}>{events.length}</div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>Steps Taken</div>
          </div>
        </div>
      </div>

      <div className="timeline" ref={scrollRef}>
        {events.filter((e) => e.type !== 'complete').map((event, i) => (
          <TimelineStep key={i} event={event} index={i} />
        ))}
      </div>
    </div>
  )
}
