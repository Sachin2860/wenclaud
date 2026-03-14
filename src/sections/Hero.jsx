import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, PlayCircle } from 'lucide-react'
import './Hero.css'

const PARTICLES = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 6 + 4,
  delay: Math.random() * 4,
}))

export default function Hero() {
  const handleNavClick = (href) => {
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      {/* Animated particle background */}
      <div className="hero-particles">
        {PARTICLES.map(p => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Gradient orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      {/* Grid overlay */}
      <div className="hero-grid" />

      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="hero-text"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="hero-badge"
          >
            <span className="badge-dot" />
            Trusted by 100+ Businesses Across India
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="hero-headline"
          >
            We Build Websites That{' '}
            <span className="gradient-text">Grow Your Business</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="hero-subheadline"
          >
            Custom websites for shops, clinics, hotels, schools, real estate, restaurants &amp; more.
            Go live in 7–14 days — guaranteed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="hero-ctas"
          >
            <button className="btn-primary hero-btn" onClick={() => handleNavClick('#contact')}>
              Get a Free Quote <ArrowRight size={18} />
            </button>
            <button className="btn-secondary hero-btn" onClick={() => handleNavClick('#portfolio')}>
              <PlayCircle size={18} /> View Our Work
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.8 }}
            className="hero-stats"
          >
            {[
              { val: '100+', label: 'Projects Delivered' },
              { val: '7-14', label: 'Days Go-Live' },
              { val: '98%', label: 'Client Satisfaction' },
            ].map(stat => (
              <div key={stat.label} className="stat-item">
                <span className="stat-val">{stat.val}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating browser mockup on the right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: 'easeOut' }}
          className="hero-mockup-wrapper"
        >
          <div className="hero-mockup glass-panel animate-float">
            <div className="mockup-dots">
              <span style={{ background: '#ff5f57' }} />
              <span style={{ background: '#febc2e' }} />
              <span style={{ background: '#28c840' }} />
            </div>
            <div className="mockup-body">
              <div className="mockup-bar" />
              <div className="mockup-img-placeholder">
                <div className="mockup-lines">
                  <div style={{ width: '70%' }} className="mockup-line accent" />
                  <div style={{ width: '90%' }} className="mockup-line" />
                  <div style={{ width: '55%' }} className="mockup-line" />
                  <div style={{ width: '80%' }} className="mockup-line" />
                </div>
                <div className="mockup-cards-row">
                  <div className="mockup-card" />
                  <div className="mockup-card" />
                  <div className="mockup-card" />
                </div>
              </div>
            </div>
          </div>

          {/* Floating tag cards */}
          <motion.div
            className="float-tag tag-1"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="tag-icon">🚀</span> Live in 7 Days
          </motion.div>
          <motion.div
            className="float-tag tag-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <span className="tag-icon">📱</span> Mobile-First
          </motion.div>
          <motion.div
            className="float-tag tag-3"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <span className="tag-icon">⭐</span> 5-Star Rated
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="scroll-line" />
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  )
}
