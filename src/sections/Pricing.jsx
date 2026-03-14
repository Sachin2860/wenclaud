import { motion } from 'framer-motion'
import { Check, Zap } from 'lucide-react'
import './Pricing.css'

const plans = [
  {
    name: 'Starter',
    price: '₹9,999',
    period: 'one-time',
    desc: 'Perfect for small businesses getting started online.',
    features: [
      '5-Page Website',
      'Mobile Responsive',
      'Contact Form',
      'Basic SEO Setup',
      'WhatsApp Integration',
      '1 Month Support',
      'Free Domain (1 Year)',
    ],
    missing: ['E-commerce Integration', 'Blog / CMS', 'Priority Support'],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Business',
    price: '₹19,999',
    period: 'one-time',
    desc: 'The most popular package for growing businesses.',
    features: [
      '10-Page Website',
      'Mobile Responsive',
      'Contact Form & WhatsApp',
      'Advanced SEO Setup',
      'Google Analytics',
      'Blog / CMS',
      'Social Media Integration',
      '3 Months Support',
      'Free Domain + Hosting (1 Year)',
    ],
    missing: ['E-commerce Integration', 'Priority Support'],
    cta: 'Most Popular',
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '₹34,999',
    period: 'one-time',
    desc: 'Full-featured website for ambitious businesses.',
    features: [
      'Unlimited Pages',
      'Mobile-First Design',
      'E-commerce Integration',
      'Advanced SEO + Schema',
      'Google Analytics',
      'Blog / CMS',
      'Priority Support',
      'Custom Animations',
      '6 Months Support',
      'Free Domain + Hosting (2 Years)',
    ],
    missing: [],
    cta: 'Go Premium',
    highlighted: false,
  },
]

export default function Pricing() {
  const handleQuote = () => {
    const el = document.querySelector('#contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="pricing" className="pricing-section section-padding">
      <div className="pricing-glow" />
      <div className="container">
        <div className="text-center mb-6">
          <span className="section-label">Transparent Pricing</span>
          <h2 className="section-title">Simple Plans, <span className="gradient-text">No Surprises</span></h2>
          <p className="section-subtitle">
            Affordable pricing for every business size. All plans include a free consultation.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.15, duration: 0.55 }}
              className={`pricing-card glass-panel ${plan.highlighted ? 'highlighted' : ''}`}
            >
              {plan.highlighted && (
                <div className="popular-badge">
                  <Zap size={12} /> Most Popular
                </div>
              )}

              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="price-val">{plan.price}</span>
                  <span className="price-period">{plan.period}</span>
                </div>
                <p className="plan-desc">{plan.desc}</p>
              </div>

              <div className="plan-features">
                {plan.features.map(f => (
                  <div key={f} className="feature-item feature-yes">
                    <Check size={15} />
                    <span>{f}</span>
                  </div>
                ))}
                {plan.missing.map(f => (
                  <div key={f} className="feature-item feature-no">
                    <span className="feature-dash">—</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <button className={plan.highlighted ? 'btn-primary plan-cta' : 'btn-secondary plan-cta'} onClick={handleQuote}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        <p className="pricing-note">All prices are one-time. Need something custom? <button className="pricing-link" onClick={handleQuote}>Chat with us</button></p>
      </div>
    </section>
  )
}
