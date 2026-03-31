import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import FeatureCard from '../components/FeatureCard'
import { fadeIn, stagger } from '../hooks/useAnimations'

const features = [
  {
    icon: '🔍',
    title: 'Multi-Source Research',
    desc: 'Searches the web, academic papers, and encyclopedias simultaneously to gather comprehensive information from diverse, reliable sources.',
  },
  {
    icon: '🧠',
    title: 'Intelligent Reasoning',
    desc: 'Uses a ReAct-style agent that thinks, plans, acts, and observes — just like a human researcher would approach a complex topic.',
  },
  {
    icon: '📊',
    title: 'Structured Reports',
    desc: 'Generates polished reports with key findings, supporting evidence, confidence scores, and actionable next steps — all backed by citations.',
  },
  {
    icon: '🔗',
    title: 'Source Citations',
    desc: 'Every claim is linked to its source. Click any citation to see the original content, trust score, and relevance assessment.',
  },
  {
    icon: '⚡',
    title: 'Real-Time Progress',
    desc: 'Watch the agent think and work in real-time. See sources discovered, analyses performed, and the research trail unfold live.',
  },
  {
    icon: '🎯',
    title: 'Confidence Scoring',
    desc: 'Multi-factor confidence assessment evaluating source quality, cross-source consistency, topic coverage, and information recency.',
  },
]

const steps = [
  { number: '1', title: 'Enter Your Topic', desc: 'Type any research question or topic. Choose quick, standard, or deep analysis.' },
  { number: '2', title: 'Agent Researches', desc: 'Our AI agent searches, reads, and analyzes multiple sources autonomously.' },
  { number: '3', title: 'Get Your Report', desc: 'Receive a structured brief with findings, citations, and confidence scores.' },
]

export default function LandingPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <section className="section section--hero">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="hero">
            <div className="hero__glow" />

            <motion.div {...fadeIn} transition={{ ...fadeIn.transition, delay: 0.1 }}>
              <div className="hero__badge">
                ⚡ AI-Powered Research Agent
              </div>
            </motion.div>

            <motion.h1
              className="text-hero hero__title"
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.2 }}
            >
              Research any topic.{' '}
              <span className="text-gradient">Instantly.</span>
            </motion.h1>

            <motion.p
              className="hero__subtitle"
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.35 }}
            >
              ResearchMind is an autonomous AI agent that searches the web,
              reads academic papers, and delivers structured research briefs
              with citations — in under a minute.
            </motion.p>

            <motion.div
              className="hero__actions"
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.5 }}
            >
              <Link to="/research" className="btn btn--primary btn--large" id="cta-start-research">
                Start Researching →
              </Link>
              <Link to="/about" className="btn btn--secondary btn--large">
                How It Works
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '48px',
                marginTop: '16px',
              }}
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.6 }}
            >
              {[
                { value: '4', label: 'Research Tools' },
                { value: '<60s', label: 'Average Time' },
                { value: '100%', label: 'Citation-Backed' },
              ].map((stat) => (
                <div key={stat.label} style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '28px',
                    fontWeight: 700,
                    color: 'var(--color-text-primary)',
                    letterSpacing: '-0.02em',
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--color-text-tertiary)',
                    fontWeight: 500,
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section" style={{ background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <motion.div
            style={{ textAlign: 'center', marginBottom: '16px' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-label" style={{ marginBottom: '12px' }}>Capabilities</div>
            <h2 className="text-headline">Everything you need for<br />deep research</h2>
          </motion.div>

          <motion.div
            className="features"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {features.map((f, i) => (
              <FeatureCard key={i} icon={f.icon} title={f.title} desc={f.desc} variants={fadeIn} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <motion.div
            style={{ textAlign: 'center' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-label" style={{ marginBottom: '12px' }}>How It Works</div>
            <h2 className="text-headline">Three simple steps</h2>
          </motion.div>

          <motion.div
            className="steps"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {steps.map((s, i) => (
              <motion.div key={i} className="step" variants={fadeIn}>
                <div className="step__number">{s.number}</div>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__desc">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--color-bg-secondary)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-headline" style={{ marginBottom: '16px' }}>
              Ready to start researching?
            </h2>
            <p className="text-subtitle" style={{ maxWidth: '500px', margin: '0 auto 32px' }}>
              Enter any topic and get a comprehensive, citation-backed research
              brief in under a minute.
            </p>
            <Link to="/research" className="btn btn--primary btn--large">
              Launch ResearchMind →
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
