import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const SkillsOrbit = lazy(() => import('../canvas/SkillsOrbit'))

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" className="section" ref={ref} style={{ flexDirection: 'column' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', marginBottom: 16 }}
      >
        <p style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.8rem', color: '#ec4899',
          letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 8,
        }}>My Toolkit</p>
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-subtitle">
          Technologies I work with daily to build scalable, performant, and intelligent applications.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.8 }}
        style={{ width: '100%', height: 450, maxWidth: 700, position: 'relative' }}
      >
        <Suspense fallback={
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center',
            justifyContent: 'center', color: 'rgba(255,255,255,0.3)',
            fontFamily: "'JetBrains Mono', monospace", fontSize: '0.85rem' }}>
            Loading orbit...
          </div>
        }>
          <SkillsOrbit />
        </Suspense>
      </motion.div>
    </section>
  )
}
