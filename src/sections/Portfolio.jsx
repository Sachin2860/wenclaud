import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import './Portfolio.css'

const categories = ['All', 'Clinic', 'Hotel', 'Real Estate', 'Restaurant', 'School', 'Fitness']

const projects = [
  { id: 1, title: 'MedCare Pharmacy', category: 'Clinic', color: '#001a33', accent: '#00c8ff', icon: '🏥', tags: ['Booking', 'SEO', 'Mobile-First'] },
  { id: 2, title: 'Grand Palace Hotel', category: 'Hotel', color: '#1a0033', accent: '#a855f7', icon: '🏨', tags: ['Rooms', 'Gallery', 'Reservations'] },
  { id: 3, title: 'Prime Properties', category: 'Real Estate', color: '#001a0d', accent: '#22c55e', icon: '🏠', tags: ['Listings', 'Maps', 'Lead Gen'] },
  { id: 4, title: 'Spice Garden', category: 'Restaurant', color: '#1a1000', accent: '#f97316', icon: '🍽️', tags: ['Menu', 'Online Order', 'Reviews'] },
  { id: 5, title: 'BrightFuture School', category: 'School', color: '#0a1a00', accent: '#84cc16', icon: '🏫', tags: ['Admissions', 'Events', 'Staff'] },
  { id: 6, title: 'FitZone Studio', category: 'Fitness', color: '#1a0a00', accent: '#ef4444', icon: '🧘', tags: ['Classes', 'Membership', 'Trainers'] },
  { id: 7, title: 'DermaCure Clinic', category: 'Clinic', color: '#001a33', accent: '#38bdf8', icon: '💉', tags: ['Appointments', 'Doctors', 'Treatments'] },
  { id: 8, title: 'The Urban Bistro', category: 'Restaurant', color: '#1a0800', accent: '#f59e0b', icon: '☕', tags: ['Menu', 'Events', 'Reservations'] },
]

export default function Portfolio() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <section id="portfolio" className="portfolio-section section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">Our Work</span>
          <h2 className="section-title">Projects That <span className="gradient-text">Speak for Themselves</span></h2>
          <p className="section-subtitle">
            A growing showcase of websites we've built for businesses across India.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="portfolio-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="portfolio-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.4 }}
                className="portfolio-card"
                style={{ '--accent-glow': project.accent }}
              >
                <div
                  className="portfolio-preview"
                  style={{ background: `linear-gradient(135deg, ${project.color}, #0A0F2C)` }}
                >
                  <div className="preview-mockup">
                    <div className="preview-dot-row">
                      <span /><span /><span />
                    </div>
                    <div className="preview-content">
                      <span className="preview-icon">{project.icon}</span>
                      <div className="preview-lines">
                        <div style={{ background: project.accent, width: '60%', opacity: 0.8 }} className="prev-line" />
                        <div style={{ width: '80%' }} className="prev-line" />
                        <div style={{ width: '50%' }} className="prev-line" />
                      </div>
                      <div className="preview-cards">
                        <div style={{ background: project.accent, opacity: 0.15 }} />
                        <div style={{ background: project.accent, opacity: 0.1 }} />
                      </div>
                    </div>
                  </div>
                  <div className="portfolio-overlay">
                    <button className="view-project-btn">
                      <ExternalLink size={16} /> View Project
                    </button>
                  </div>
                </div>

                <div className="portfolio-info glass-panel">
                  <div className="portfolio-info-top">
                    <h3>{project.title}</h3>
                    <span className="portfolio-cat" style={{ borderColor: project.accent, color: project.accent }}>
                      {project.category}
                    </span>
                  </div>
                  <div className="portfolio-tags">
                    {project.tags.map(tag => (
                      <span key={tag} className="portfolio-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
