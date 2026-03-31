import { motion } from 'framer-motion'

/**
 * Wraps text in an animated reveal motion element.
 * @param {string} text - Text content to animate
 * @param {string} className - Optional CSS class
 * @param {number} delay - Animation delay in seconds
 * @param {string} as - HTML tag to render ('span', 'p', 'h1', etc.)
 */
export default function AnimatedText({ text, className, delay = 0, as: Tag = 'span' }) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {text}
    </motion.span>
  )
}
