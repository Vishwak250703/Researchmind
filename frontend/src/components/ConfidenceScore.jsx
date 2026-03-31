import { useEffect, useState } from 'react'

export default function ConfidenceScore({ score = 0, breakdown = {} }) {
  const [animatedScore, setAnimatedScore] = useState(0)
  const displayScore = Math.round((score || 0) * 100)

  useEffect(() => {
    let start = 0
    const end = displayScore
    const duration = 1200
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3)
      setAnimatedScore(Math.round(start + (end - start) * eased))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    requestAnimationFrame(animate)
  }, [displayScore])

  const radius = 48
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference

  const getColor = (val) => {
    if (val >= 0.75) return 'high'
    if (val >= 0.5) return 'medium'
    return 'low'
  }

  const getStrokeColor = () => {
    if (animatedScore >= 75) return '#30d158'
    if (animatedScore >= 50) return '#ff9f0a'
    return '#ff3b30'
  }

  const factors = [
    { key: 'source_quality', label: 'Source Quality' },
    { key: 'consistency', label: 'Consistency' },
    { key: 'coverage', label: 'Coverage' },
    { key: 'recency', label: 'Recency' },
  ]

  return (
    <div className="confidence">
      <div className="confidence__gauge">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle
            cx="60" cy="60" r={radius}
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="8"
          />
          <circle
            cx="60" cy="60" r={radius}
            fill="none"
            stroke={getStrokeColor()}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)' }}
          />
        </svg>
        <div className="confidence__gauge-value">
          <span className="confidence__score">{animatedScore}</span>
          <span className="confidence__label-small">out of 100</span>
        </div>
      </div>

      <div className="confidence__details">
        <h3 className="confidence__title">Confidence Breakdown</h3>
        <div className="confidence__breakdown">
          {factors.map(({ key, label }) => {
            const value = breakdown?.[key] || 0
            return (
              <div key={key} className="confidence__factor">
                <div className="confidence__factor-label">
                  {label}: {Math.round(value * 100)}%
                </div>
                <div className="confidence__factor-bar">
                  <div
                    className={`confidence__factor-fill confidence__factor-fill--${getColor(value)}`}
                    style={{ width: `${Math.round(value * 100)}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
