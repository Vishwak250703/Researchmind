import { API_BASE_URL } from './constants'

/**
 * Get API keys from localStorage.
 */
export function getApiKeys() {
  return {
    groqKey: localStorage.getItem('researchmind_groq_key') || '',
    tavilyKey: localStorage.getItem('researchmind_tavily_key') || '',
  }
}

/**
 * Save API keys to localStorage.
 */
export function saveApiKeys(groqKey, tavilyKey) {
  localStorage.setItem('researchmind_groq_key', groqKey)
  localStorage.setItem('researchmind_tavily_key', tavilyKey)
}

/**
 * Check if API keys are configured.
 */
export function hasApiKeys() {
  const { groqKey, tavilyKey } = getApiKeys()
  return Boolean(groqKey) && Boolean(tavilyKey)
}

/**
 * Start a research session via SSE.
 * Returns an object with an EventSource-like interface.
 */
export function startResearch(topic, depth, onEvent, onError, onComplete) {
  const { groqKey, tavilyKey } = getApiKeys()

  const controller = new AbortController()

  fetch(`${API_BASE_URL}/api/research`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Groq-Key': groqKey,
      'X-Tavily-Key': tavilyKey,
    },
    body: JSON.stringify({ topic, depth }),
    signal: controller.signal,
  })
    .then(async (response) => {
      if (!response.ok) {
        const err = await response.json().catch(() => ({ detail: 'Request failed' }))
        throw new Error(err.detail || `HTTP ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          const trimmed = line.trim()
          if (!trimmed) continue

          if (trimmed.startsWith('data: ')) {
            const data = trimmed.slice(6)
            if (data === '[DONE]') {
              onComplete?.()
              return
            }
            try {
              const event = JSON.parse(data)
              onEvent?.(event)
            } catch (e) {
              // Skip malformed events
            }
          }
        }
      }

      onComplete?.()
    })
    .catch((err) => {
      if (err.name !== 'AbortError') {
        onError?.(err.message)
      }
    })

  return {
    abort: () => controller.abort(),
  }
}

/**
 * Fetch demo data for showcasing without API keys.
 */
export async function fetchDemoData() {
  const res = await fetch(`${API_BASE_URL}/api/demo`)
  if (!res.ok) throw new Error('Demo data not available')
  return res.json()
}
