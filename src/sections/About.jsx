import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const stats = [
  { label: 'Projects', value: '25+' },
  { label: 'Technologies', value: '15+' },
  { label: 'Certifications', value: '8' },
]

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section id="about" className="section" ref={ref}>
      <div style={{ maxWidth: 900, width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.8rem',
              color: '#00d4ff',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              textAlign: 'center',
              marginBottom: 8,
            }}
          >
            Who I Am
          </p>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-strong"
          style={{
            padding: 'clamp(24px, 4vw, 48px)',
            marginTop: 32,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative gradient blob */}
          <div
            style={{
              position: 'absolute',
              top: -60,
              right: -60,
              width: 200,
              height: 200,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: -40,
              left: -40,
              width: 160,
              height: 160,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              position: 'relative',
            }}
          >
            {/* Avatar / Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 800,
                  fontSize: '1.4rem',
                  color: '#fff',
                  flexShrink: 0,
                }}
              >
                BP
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 700,
                    fontSize: '1.3rem',
                    color: '#fff',
                  }}
                >
                  Bhavya Pandey
                </h3>
                <p
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.75rem',
                    color: '#00d4ff',
                  }}
                >
                  @bhavyapandey
                </p>
              </div>
            </div>

            {/* Bio */}
            <p
              style={{
                fontFamily: "'Inter', 'Outfit', sans-serif",
                fontSize: '1.05rem',
                lineHeight: 1.8,
                color: 'rgba(255,255,255,0.7)',
              }}
            >
              I am a passionate developer focused on building modern web and mobile
              applications using AI and scalable technologies. From crafting intuitive
              user interfaces to designing robust backend architectures, I thrive on
              turning complex problems into elegant, performant solutions. My goal is
              to create technology that feels effortless to use while pushing the
              boundaries of what&apos;s possible.
            </p>

            {/* Stats */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                gap: 16,
                marginTop: 8,
              }}
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  style={{
                    padding: '16px 20px',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    textAlign: 'center',
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: '1.5rem',
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    style={{
                      fontSize: '0.75rem',
                      color: 'rgba(255,255,255,0.4)',
                      marginTop: 4,
                    }}
                  >
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
