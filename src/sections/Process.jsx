import { motion } from 'framer-motion'
import './Process.css'

const steps = [
  { num: '01', icon: '🔍', title: 'Research', desc: 'Understanding your business, goals, and target audience.' },
  { num: '02', icon: '🎨', title: 'Design', desc: 'Creating modern wireframes and pixel-perfect mockups.' },
  { num: '03', icon: '⚙️', title: 'Development', desc: 'Building your site with clean, fast, and scalable code.' },
  { num: '04', icon: '✅', title: 'Review', desc: 'Testing and refining with your feedback until perfect.' },
  { num: '05', icon: '🚀', title: 'Deploy', desc: 'Going live with your website and domain configured.' },
  { num: '06', icon: '🛡️', title: 'Support', desc: 'Ongoing maintenance, updates, and dedicated support.' },
]

export default function Process() {
  return (
    <section id="process" className="process-section section-padding">
      <div className="container">
        <div className="text-center mb-6">
          <span className="section-label">How We Work</span>
          <h2 className="section-title">Our <span className="gradient-text">6-Step Process</span></h2>
          <p className="section-subtitle">
            From first call to final launch — a smooth, transparent process built around your success.
          </p>
        </div>

        <div className="process-track">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.12, duration: 0.55 }}
              className="process-step"
            >
              {/* Connector line */}
              {i < steps.length - 1 && <div className="step-connector" />}

              <div className="step-bubble">
                <span className="step-icon">{step.icon}</span>
                <span className="step-num">{step.num}</span>
              </div>

              <div className="step-body glass-panel">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
