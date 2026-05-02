import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'

const HeroScene = lazy(() => import('../canvas/HeroScene'))

export default function Hero() {
  const handleExplore = () => {
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="section" style={{ position: 'relative', padding: 0 }}>
      {/* 3D Background */}
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      {/* Overlay Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          maxWidth: 800,
          padding: '0 24px',
        }}
      >
        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.85rem',
            color: '#00d4ff',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          Welcome to my universe
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 'clamp(2.5rem, 8vw, 5rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: 16,
            background: 'linear-gradient(135deg, #ffffff 30%, #00d4ff 60%, #a855f7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Bhavya Pandey
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.6 }}
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
            fontWeight: 400,
            color: 'rgba(255,255,255,0.55)',
            marginBottom: 40,
            letterSpacing: '1px',
          }}
        >
          Full Stack Developer{' '}
          <span style={{ color: '#a855f7' }}>|</span>{' '}
          AI Enthusiast
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.6 }}
        >
          <button className="glow-btn" onClick={handleExplore}>
            <span>Explore My Work</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17l9.2-9.2M17 17V8H8" />
            </svg>
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          style={{
            position: 'absolute',
            bottom: -80,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: 24,
              height: 40,
              borderRadius: 12,
              border: '2px solid rgba(255,255,255,0.15)',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: 6,
            }}
          >
            <motion.div
              animate={{ opacity: [1, 0.3, 1], y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: 3,
                height: 8,
                borderRadius: 2,
                background: 'rgba(255,255,255,0.4)',
              }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
