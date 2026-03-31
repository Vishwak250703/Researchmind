import { useState, useEffect } from 'react'
import { getApiKeys, saveApiKeys } from '../utils/api'

export default function SettingsModal({ onClose }) {
  const [groqKey, setGroqKey] = useState('')
  const [tavilyKey, setTavilyKey] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const keys = getApiKeys()
    setGroqKey(keys.groqKey)
    setTavilyKey(keys.tavilyKey)
  }, [])

  const handleSave = () => {
    saveApiKeys(groqKey, tavilyKey)
    setSaved(true)
    setTimeout(() => onClose(), 800)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal__title">Settings</h2>
        <p className="modal__desc">
          Configure your API keys. They are stored locally in your browser and sent directly to the APIs.
        </p>

        <div className="modal__field">
          <label className="modal__label" htmlFor="groq-key">Groq API Key</label>
          <input
            id="groq-key"
            className="modal__input"
            type="password"
            placeholder="gsk_..."
            value={groqKey}
            onChange={(e) => setGroqKey(e.target.value)}
          />
        </div>

        <div className="modal__field">
          <label className="modal__label" htmlFor="tavily-key">Tavily API Key</label>
          <input
            id="tavily-key"
            className="modal__input"
            type="password"
            placeholder="tvly-..."
            value={tavilyKey}
            onChange={(e) => setTavilyKey(e.target.value)}
          />
        </div>

        <div className="modal__actions">
          <button className="btn btn--secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn--primary" onClick={handleSave}>
            {saved ? '✓ Saved' : 'Save Keys'}
          </button>
        </div>
      </div>
    </div>
  )
}
