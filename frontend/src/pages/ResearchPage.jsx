import { useState } from 'react'
import { motion } from 'framer-motion'
import useResearch from '../hooks/useResearch'
import ResearchInput from '../components/ResearchInput'
import ResearchProgress from '../components/ResearchProgress'
import ResearchReport from '../components/ResearchReport'
import SettingsModal from '../components/SettingsModal'

export default function ResearchPage() {
  const research = useResearch()
  const [showKeyPrompt, setShowKeyPrompt] = useState(false)

  const handleSubmit = (topic, depth) => {
    research.start(topic, depth)
  }

  const handleNewResearch = () => {
    research.reset()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{ minHeight: '100vh' }}
    >
      <div className="container">
        {/* Input Phase */}
        {research.phase === 'idle' && (
          <ResearchInput onSubmit={handleSubmit} />
        )}

        {/* Progress Phase */}
        {research.phase === 'researching' && (
          <ResearchProgress
            topic={research.topic}
            events={research.events}
            sources={research.sources}
          />
        )}

        {/* Report Phase */}
        {research.phase === 'complete' && research.report && (
          <ResearchReport
            report={research.report}
            onNewResearch={handleNewResearch}
          />
        )}

        {/* Error Phase */}
        {research.phase === 'error' && (
          <div className="research-input fade-in" style={{ textAlign: 'center', paddingTop: 'calc(var(--nav-height) + 80px)' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--color-error-bg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              margin: '0 auto 24px',
            }}>
              ⚠️
            </div>
            <h2 className="text-title" style={{ marginBottom: '12px' }}>Research Error</h2>
            <p className="text-body-large" style={{ marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
              {research.error || 'Something went wrong during the research. Please try again.'}
            </p>
            <button className="btn btn--primary btn--large" onClick={handleNewResearch}>
              Try Again
            </button>
          </div>
        )}
      </div>

      {/* API Key Prompt Modal */}
      {showKeyPrompt && (
        <SettingsModal onClose={() => setShowKeyPrompt(false)} />
      )}
    </motion.div>
  )
}
