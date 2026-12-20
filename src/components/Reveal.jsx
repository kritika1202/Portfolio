import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({ as = 'div', children, className, delay = 0 }) {
  const reduced = useReducedMotion()
  const Element = motion[as]
  return (
    <Element className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px 40px 0px' }}
      transition={{ duration: .45, delay, ease: 'easeOut' }}>
      {children}
    </Element>
  )
}
