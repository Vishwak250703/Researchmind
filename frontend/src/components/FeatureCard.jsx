import { motion } from 'framer-motion'

/**
 * Feature card used on the Landing page.
 * Accepts Framer Motion `variants` for stagger animation from parent.
 */
export default function FeatureCard({ icon, title, desc, variants }) {
  return (
    <motion.div className="card feature-card" variants={variants}>
      <div className="feature-card__icon">{icon}</div>
      <div className="feature-card__title">{title}</div>
      <div className="feature-card__desc">{desc}</div>
    </motion.div>
  )
}
