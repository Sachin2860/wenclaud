import { motion } from 'framer-motion'
import { Rocket, Smartphone, DollarSign, Headphones, Palette } from 'lucide-react'
import './WhyChooseUs.css'

const features = [
  {
    icon: <Rocket size={26} />,
    title: 'Fast Delivery',
    desc: 'Your website goes live in 7–14 business days. We work efficiently without cutting corners.',
    highlight: '7–14 Days',
  },
  {
    icon: <Smartphone size={26} />,
    title: 'Mobile-First & SEO Ready',
    desc: 'Every website is built for mobile devices first and optimized for Google search rankings.',
    highlight: '100% Responsive',
  },
  {
    icon: <DollarSign size={26} />,
    title: 'Affordable Pricing',
    desc: 'Transparent pricing with no hidden costs. Premium quality that fits your budget.',
    highlight: 'No Hidden Fees',
  },
  {
    icon: <Headphones size={26} />,
    title: 'Ongoing Support',
    desc: 'We stay with you after launch — updates, fixes, and support whenever you need us.',
    highlight: '24/7 Support',
  },
  {
    icon: <Palette size={26} />,
    title: 'Custom Design',
    desc: 'Every website is designed from scratch, tailored to your brand — no cookie-cutter templates.',
    highlight: '100% Custom',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="why-section section-padding">
      <div className="why-bg-orb" />
      <div className="container">
        <div className="text-center mb-6">
          <span className="section-label">Why Choose Us</span>
          <h2 className="section-title">The WebSnipTech <span className="gradient-text">Difference</span></h2>
          <p className="section-subtitle">
            We don't just build websites. We build digital growth engines for local businesses.
          </p>
        </div>

        <div className="why-layout">
          <div className="why-features">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="why-card glass-panel"
              >
                <div className="why-icon">{f.icon}</div>
                <div className="why-text">
                  <div className="why-title-row">
                    <h3>{f.title}</h3>
                    <span className="why-badge">{f.highlight}</span>
                  </div>
                  <p>{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="why-visual"
          >
            <div className="why-circle-container">
              <div className="why-circle-outer">
                <div className="why-circle-mid">
                  <div className="why-circle-inner">
                    <div className="why-center-content">
                      <span className="why-center-val">100+</span>
                      <span className="why-center-label">Happy Clients</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Orbiting icons */}
              {['🛒', '🏥', '🏨', '🏫', '🚗', '💄'].map((icon, i) => (
                <div
                  key={i}
                  className="orbit-icon"
                  style={{
                    '--angle': `${i * 60}deg`,
                    animationDelay: `${i * -1}s`,
                  }}
                >
                  <span>{icon}</span>
                </div>
              ))}
            </div>

            <div className="why-metrics">
              {[
                { val: '98%', label: 'Client Satisfaction' },
                { val: '7-14d', label: 'Avg Delivery' },
                { val: '5⭐', label: 'Avg Rating' },
              ].map(m => (
                <div key={m.label} className="metric-chip glass-panel">
                  <span className="metric-val">{m.val}</span>
                  <span className="metric-label">{m.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
