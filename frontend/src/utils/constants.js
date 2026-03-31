export const API_BASE_URL = 'http://localhost:8000'

export const RESEARCH_DEPTHS = [
  { id: 'quick', label: 'Quick', desc: '~30s · 3 sources', icon: '⚡' },
  { id: 'standard', label: 'Standard', desc: '~60s · 6 sources', icon: '🔍' },
  { id: 'deep', label: 'Deep', desc: '~2min · 10 sources', icon: '🔬' },
]

export const EXAMPLE_TOPICS = [
  'Recent advances in multimodal LLMs',
  'Impact of AI on drug discovery',
  'Quantum computing progress in 2025',
  'State of autonomous vehicles',
  'How RAG systems work in production',
  'Climate change mitigation technologies',
]

export const EVENT_TYPE_CONFIG = {
  thinking: { color: '#0071e3', icon: '🧠', label: 'Thinking' },
  searching: { color: '#6e5ce6', icon: '🔍', label: 'Searching' },
  reading: { color: '#30d158', icon: '📖', label: 'Reading' },
  analyzing: { color: '#ff9f0a', icon: '📊', label: 'Analyzing' },
  source_found: { color: '#ff9f0a', icon: '📄', label: 'Source Found' },
  synthesizing: { color: '#0071e3', icon: '✨', label: 'Synthesizing' },
  complete: { color: '#30d158', icon: '✅', label: 'Complete' },
  error: { color: '#ff3b30', icon: '⚠️', label: 'Error' },
}
