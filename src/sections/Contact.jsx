import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="section" ref={ref} style={{ flexDirection: 'column' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', marginBottom: 16 }}
      >
        <p style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem',
          color: '#22d3ee', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 8,
        }}>Get In Touch</p>
        <h2 className="section-title">Contact Me</h2>
        <p className="section-subtitle">
          Have a project in mind or want to collaborate? Drop me a message and I will get back to you.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="glass-strong"
        style={{
          padding: 'clamp(24px, 4vw, 48px)', width: '100%', maxWidth: 560,
          position: 'relative', overflow: 'hidden',
        }}
      >
        {/* Decorative glows */}
        <div style={{
          position: 'absolute', top: -80, right: -80, width: 200, height: 200,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: -60, left: -60, width: 160, height: 160,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)', pointerEvents: 'none',
        }} />

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: 'center', padding: '40px 0', position: 'relative' }}
          >
            <div style={{
              width: 64, height: 64, borderRadius: '50%', margin: '0 auto 20px',
              background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(168,85,247,0.2))',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem',
            }}>✓</div>
            <h3 style={{
              fontFamily: "'Outfit', sans-serif", fontSize: '1.3rem', fontWeight: 700,
              color: '#fff', marginBottom: 8,
            }}>Message Sent!</h3>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
              Thank you for reaching out. I will respond shortly.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'relative' }}>
            <div>
              <label style={{
                display: 'block', marginBottom: 8, fontSize: '0.8rem', fontWeight: 500,
                color: 'rgba(255,255,255,0.5)', fontFamily: "'JetBrains Mono', monospace",
              }}>Name</label>
              <input
                className="neon-input" type="text" placeholder="Your full name"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label style={{
                display: 'block', marginBottom: 8, fontSize: '0.8rem', fontWeight: 500,
                color: 'rgba(255,255,255,0.5)', fontFamily: "'JetBrains Mono', monospace",
              }}>Email</label>
              <input
                className="neon-input" type="email" placeholder="your@email.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label style={{
                display: 'block', marginBottom: 8, fontSize: '0.8rem', fontWeight: 500,
                color: 'rgba(255,255,255,0.5)', fontFamily: "'JetBrains Mono', monospace",
              }}>Message</label>
              <textarea
                className="neon-input" placeholder="Tell me about your project..."
                rows={5} style={{ resize: 'vertical' }}
                value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="glow-btn" style={{ width: '100%', justifyContent: 'center' }}>
              Send Message
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        )}
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.6, duration: 0.6 }}
        style={{ marginTop: 60, textAlign: 'center' }}
      >
        <p style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem',
          color: 'rgba(255,255,255,0.2)', letterSpacing: '2px',
        }}>
          © 2026 Bhavya Pandey • Built with React, Three.js & Passion
        </p>
      </motion.div>
    </section>
  )
}
