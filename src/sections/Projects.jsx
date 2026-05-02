import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const ProjectCarousel = lazy(() => import('../canvas/ProjectCarousel'))

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="projects" className="section" ref={ref} style={{ flexDirection: 'column' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: 'center', marginBottom: 16 }}
      >
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.8rem',
            color: '#a855f7',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          What I&apos;ve Built
        </p>
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          A selection of projects that showcase my passion for building innovative,
          AI-powered applications with modern technologies.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.8 }}
        style={{
          width: '100%',
          height: 500,
          maxWidth: 1000,
          position: 'relative',
        }}
      >
        <Suspense
          fallback={
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'rgba(255,255,255,0.3)',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.85rem',
              }}
            >
              Loading 3D scene...
            </div>
          }
        >
          <ProjectCarousel />
        </Suspense>
      </motion.div>

      {/* Instruction hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1, duration: 0.5 }}
        style={{
          marginTop: 16,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.7rem',
          color: 'rgba(255,255,255,0.25)',
          textAlign: 'center',
        }}
      >
        ← Click cards to expand • Auto-rotating →
      </motion.p>
    </section>
  )
}
