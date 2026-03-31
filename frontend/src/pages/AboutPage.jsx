import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
}

const tools = [
  {
    icon: '🌐',
    name: 'Web Search',
    desc: 'Powered by Tavily API. Searches the web for current, relevant information with advanced search depth.',
    tech: 'Tavily API',
  },
  {
    icon: '📄',
    name: 'Academic Papers',
    desc: 'Searches arXiv for peer-reviewed research papers, returning titles, abstracts, and author information.',
    tech: 'arXiv API',
  },
  {
    icon: '📚',
    name: 'Wikipedia',
    desc: 'Queries Wikipedia for factual background information and encyclopedic grounding on any topic.',
    tech: 'Wikipedia API',
  },
  {
    icon: '📖',
    name: 'Web Reader',
    desc: 'Extracts and parses full article content from URLs, removing boilerplate to focus on main text.',
    tech: 'BeautifulSoup + httpx',
  },
]

const techStack = [
  { name: 'React', role: 'Frontend UI' },
  { name: 'FastAPI', role: 'Backend API' },
  { name: 'Groq', role: 'LLM Inference' },
  { name: 'Tavily', role: 'Web Search' },
  { name: 'arXiv', role: 'Academic Search' },
  { name: 'SSE', role: 'Real-time Streaming' },
]

export default function AboutPage() {
  return (
    <motion.div
      className="about"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="container container--narrow">
        {/* Hero */}
        <motion.div className="about__hero" {...fadeIn}>
          <div className="text-label" style={{ marginBottom: '16px' }}>About</div>
          <h1 className="text-headline" style={{ marginBottom: '16px' }}>
            How ResearchMind <span className="text-gradient">Works</span>
          </h1>
          <p className="text-subtitle" style={{ maxWidth: '560px', margin: '0 auto' }}>
            An autonomous AI agent that uses the ReAct framework to reason about
            your research question, select the right tools, and synthesize
            findings into a structured report.
          </p>
        </motion.div>

        {/* ReAct Loop */}
        <motion.div
          className="about__section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-title" style={{ marginBottom: '8px' }}>The ReAct Agent Loop</h2>
          <p className="text-body-large" style={{ marginBottom: '32px' }}>
            ResearchMind follows the Reasoning + Acting pattern, iteratively
            thinking about what information is needed and taking action to gather it.
          </p>

          <div className="about__architecture">
            <div className="about__arch-diagram">
              <div className="about__arch-box about__arch-box--agent">🧠 Think</div>
              <div className="about__arch-arrow">→</div>
              <div className="about__arch-box about__arch-box--tool">🔧 Act</div>
              <div className="about__arch-arrow">→</div>
              <div className="about__arch-box about__arch-box--tool">👁️ Observe</div>
              <div className="about__arch-arrow">→</div>
              <div className="about__arch-box about__arch-box--agent">🔄 Repeat</div>
            </div>
            <p style={{
              marginTop: '24px',
              fontSize: '14px',
              color: 'var(--color-text-secondary)',
              maxWidth: '500px',
              margin: '24px auto 0',
            }}>
              The agent plans its research strategy, selects tools to gather
              information, observes the results, and repeats until sufficient
              data is collected. Then it synthesizes everything into a structured report.
            </p>
          </div>
        </motion.div>

        {/* Tools */}
        <motion.div
          className="about__section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-title" style={{ marginBottom: '8px' }}>Research Tools</h2>
          <p className="text-body-large" style={{ marginBottom: '12px' }}>
            The agent has access to four specialized tools for gathering diverse information.
          </p>

          <div className="about__grid">
            {tools.map((tool, i) => (
              <div key={i} className="card about__tool-card">
                <div className="about__tool-icon">{tool.icon}</div>
                <div className="about__tool-name">{tool.name}</div>
                <div className="about__tool-desc">{tool.desc}</div>
                <div style={{
                  marginTop: '12px',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--color-accent)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  {tool.tech}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          className="about__section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-title" style={{ marginBottom: '8px' }}>Technology Stack</h2>
          <p className="text-body-large" style={{ marginBottom: '24px' }}>
            Built with modern, production-quality technologies.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
          }}>
            {techStack.map((tech, i) => (
              <div
                key={i}
                className="card card--flat"
                style={{ padding: '20px', textAlign: 'center' }}
              >
                <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>
                  {tech.name}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>
                  {tech.role}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Confidence Scoring */}
        <motion.div
          className="about__section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-title" style={{ marginBottom: '8px' }}>Confidence Scoring</h2>
          <p className="text-body-large" style={{ marginBottom: '24px' }}>
            Every report includes a multi-factor confidence assessment.
          </p>

          <div className="card" style={{ padding: '32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              {[
                { name: 'Source Quality', desc: 'Domain authority, academic vs. blog, publisher reputation', weight: '30%' },
                { name: 'Consistency', desc: 'Agreement across multiple independent sources', weight: '30%' },
                { name: 'Coverage', desc: 'Number of sources and topic breadth coverage', weight: '25%' },
                { name: 'Recency', desc: 'How current the information is', weight: '15%' },
              ].map((factor, i) => (
                <div key={i}>
                  <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>
                    {factor.name}
                    <span style={{ fontSize: '11px', color: 'var(--color-accent)', marginLeft: '8px' }}>
                      {factor.weight}
                    </span>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>
                    {factor.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          style={{ textAlign: 'center', padding: '64px 0' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-title" style={{ marginBottom: '16px' }}>
            Try it now
          </h2>
          <Link to="/research" className="btn btn--primary btn--large">
            Start Researching →
          </Link>
        </motion.div>
      </div>
    </motion.div>
  )
}
