import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Priya Sharma',
    business: 'MedCare Pharmacy, Pune',
    rating: 5,
    text: 'WebSnipTech transformed our pharmacy\'s online presence. Within a week of launch, we started getting appointment requests through the website. Absolutely professional team!',
    initials: 'PS',
    color: '#00D4FF',
  },
  {
    name: 'Rajesh Kumar',
    business: 'Grand Palace Hotel, Jaipur',
    rating: 5,
    text: 'Our hotel bookings increased by 40% after the new website. The design is stunning and works perfectly on all devices. WebSnipTech delivered before the promised date!',
    initials: 'RK',
    color: '#a855f7',
  },
  {
    name: 'Anita Mehta',
    business: 'BrightFuture School, Mumbai',
    rating: 5,
    text: 'The school website looks incredibly professional. Parents love the admission section. The WhatsApp integration made communication so much easier for everyone.',
    initials: 'AM',
    color: '#22c55e',
  },
  {
    name: 'Saurabh Patel',
    business: 'Prime Properties, Ahmedabad',
    rating: 5,
    text: 'Our real estate website now generates quality leads every day. The property listing feature is exactly what we needed. Best investment in business development!',
    initials: 'SP',
    color: '#f97316',
  },
  {
    name: 'Deepa Nair',
    business: 'Glow Salon & Beauty, Kochi',
    rating: 5,
    text: 'My salon\'s online bookings went from zero to 15 per week after the website was built. The portfolio section showcases my work beautifully. Highly recommend!',
    initials: 'DN',
    color: '#ec4899',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent(c => (c + 1) % testimonials.length)
  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)

  const getVisible = () => {
    const len = testimonials.length
    return [
      testimonials[(current - 1 + len) % len],
      testimonials[current],
      testimonials[(current + 1) % len],
    ]
  }

  return (
    <section id="testimonials" className="testimonials-section section-padding">
      <div className="t-glow" />
      <div className="container">
        <div className="text-center mb-6">
          <span className="section-label">Client Stories</span>
          <h2 className="section-title">What Our <span className="gradient-text">Clients Say</span></h2>
          <p className="section-subtitle">
            Real results from real businesses — see how we've helped businesses thrive online.
          </p>
        </div>

        <div className="testimonial-slider">
          <div className="testimonial-cards">
            <AnimatePresence mode="popLayout">
              {getVisible().map((t, i) => (
                <motion.div
                  key={t.name + i}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{
                    opacity: i === 1 ? 1 : 0.55,
                    scale: i === 1 ? 1 : 0.9,
                    y: i === 1 ? 0 : 20,
                  }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.4 }}
                  className={`testimonial-card glass-panel ${i === 1 ? 'active-card' : ''}`}
                  onClick={() => { if (i === 0) prev(); if (i === 2) next(); }}
                >
                  <div className="t-stars">
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <Star key={si} size={14} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                  <p className="t-text">"{t.text}"</p>
                  <div className="t-author">
                    <div className="t-avatar" style={{ background: `${t.color}22`, border: `2px solid ${t.color}44` }}>
                      <span style={{ color: t.color }}>{t.initials}</span>
                    </div>
                    <div>
                      <div className="t-name">{t.name}</div>
                      <div className="t-business">{t.business}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="t-nav">
            <button className="t-nav-btn" onClick={prev} aria-label="Previous">
              <ChevronLeft size={20} />
            </button>
            <div className="t-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`t-dot ${i === current ? 'active' : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button className="t-nav-btn" onClick={next} aria-label="Next">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
