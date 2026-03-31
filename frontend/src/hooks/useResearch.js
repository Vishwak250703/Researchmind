import { useState, useCallback, useRef } from 'react'
import { startResearch } from '../utils/api'

/**
 * Custom hook managing the full research lifecycle.
 * States: idle → researching → complete → error
 */
export default function useResearch() {
  const [phase, setPhase] = useState('idle') // idle | researching | complete | error
  const [topic, setTopic] = useState('')
  const [events, setEvents] = useState([])
  const [sources, setSources] = useState([])
  const [report, setReport] = useState(null)
  const [error, setError] = useState(null)
  const connectionRef = useRef(null)

  const start = useCallback((researchTopic, depth = 'standard') => {
    setPhase('researching')
    setTopic(researchTopic)
    setEvents([])
    setSources([])
    setReport(null)
    setError(null)

    const connection = startResearch(
      researchTopic,
      depth,
      // onEvent
      (event) => {
        setEvents((prev) => [...prev, event])

        // Collect sources from source_found events
        if (event.type === 'source_found' && event.source) {
          setSources((prev) => {
            const exists = prev.some((s) => s.url === event.source.url)
            if (exists) return prev
            return [...prev, event.source]
          })
        }

        // Extract report from complete event
        if (event.type === 'complete' && event.data?.report) {
          setReport(event.data.report)
          setPhase('complete')
        }
      },
      // onError
      (errMsg) => {
        setError(errMsg)
        setPhase('error')
      },
      // onComplete
      () => {
        // SSE stream ended
        setPhase((prev) => (prev === 'researching' ? 'complete' : prev))
      }
    )

    connectionRef.current = connection
  }, [])

  const cancel = useCallback(() => {
    connectionRef.current?.abort()
    setPhase('idle')
  }, [])

  const reset = useCallback(() => {
    connectionRef.current?.abort()
    setPhase('idle')
    setTopic('')
    setEvents([])
    setSources([])
    setReport(null)
    setError(null)
  }, [])

  const loadDemoData = useCallback((demoData) => {
    setTopic(demoData.report?.topic || 'Demo Research')
    setReport(demoData.report)
    setSources(demoData.report?.sources || [])

    // Simulate events playback
    const demoEvents = demoData.events || []
    setPhase('researching')
    setEvents([])

    let i = 0
    const playNext = () => {
      if (i < demoEvents.length) {
        const evt = demoEvents[i]
        setEvents((prev) => [...prev, evt])

        if (evt.type === 'source_found' && evt.source) {
          setSources((prev) => {
            const exists = prev.some((s) => s.url === evt.source?.url)
            if (exists) return prev
            return [...prev, evt.source]
          })
        }

        i++
        setTimeout(playNext, 600)
      } else {
        setPhase('complete')
      }
    }
    setTimeout(playNext, 400)
  }, [])

  return {
    phase,
    topic,
    events,
    sources,
    report,
    error,
    start,
    cancel,
    reset,
    loadDemoData,
  }
}
