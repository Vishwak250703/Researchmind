import { useState } from 'react'
import { RESEARCH_DEPTHS, EXAMPLE_TOPICS } from '../utils/constants'

export default function ResearchInput({ onSubmit }) {
  const [topic, setTopic] = useState('')
  const [depth, setDepth] = useState('standard')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (topic.trim().length >= 3) {
      onSubmit(topic.trim(), depth)
    }
  }

  const handleChipClick = (suggestion) => {
    setTopic(suggestion)
  }

  return (
    <div className="research-input fade-in">
      <h1 className="research-input__label">
        What would you like to <span className="text-gradient">research</span>?
      </h1>
      <p className="research-input__sublabel">
        Enter any topic and our AI agent will search, analyze, and synthesize findings for you.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="research-input__field-wrapper">
          <input
            id="research-topic-input"
            className="research-input__field"
            type="text"
            placeholder="e.g., Recent advances in multimodal LLMs..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            autoFocus
          />
        </div>

        <div className="research-input__depth">
          {RESEARCH_DEPTHS.map((d) => (
            <button
              key={d.id}
              type="button"
              className={`research-input__depth-btn ${depth === d.id ? 'research-input__depth-btn--active' : ''}`}
              onClick={() => setDepth(d.id)}
            >
              {d.icon} {d.label}
              <span style={{ fontSize: '11px', opacity: 0.7, marginLeft: '4px' }}>{d.desc}</span>
            </button>
          ))}
        </div>

        <button
          id="start-research-btn"
          type="submit"
          className="btn btn--primary btn--large research-input__submit"
          disabled={topic.trim().length < 3}
          style={{ opacity: topic.trim().length < 3 ? 0.5 : 1 }}
        >
          🚀 Start Research
        </button>
      </form>

      <div className="research-input__suggestions">
        <p className="research-input__suggestions-label">Try an example</p>
        <div className="research-input__suggestion-chips">
          {EXAMPLE_TOPICS.map((t) => (
            <button
              key={t}
              className="research-input__chip"
              onClick={() => handleChipClick(t)}
              type="button"
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
