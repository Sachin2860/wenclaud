import { motion } from 'framer-motion'
import './Services.css'

const services = [
  { icon: '🛒', title: 'Retail Shops & Grocery', desc: 'Beautiful online storefronts for local shops and grocery businesses.' },
  { icon: '🏥', title: 'Clinics & Pharmacies', desc: 'Professional healthcare websites with appointment booking features.' },
  { icon: '🏨', title: 'Hotels & Restaurants', desc: 'Stunning hospitality websites with menus, rooms, and reservations.' },
  { icon: '🏫', title: 'Schools & Education', desc: 'Modern educational platforms with admissions and course info.' },
  { icon: '🏠', title: 'Real Estate Agencies', desc: 'Property listing websites to attract buyers and renters seamlessly.' },
  { icon: '🏡', title: 'PG Hostels & Rentals', desc: 'Occupation and rental property sites with room gallery & booking.' },
  { icon: '💄', title: 'Salons & Makeup Studios', desc: 'Glamorous portfolio sites for beauty professionals and parlors.' },
  { icon: '🎨', title: 'Artists & Creatives', desc: 'Elegant portfolio websites to showcase artistic work and bookings.' },
  { icon: '☕', title: 'Cafés & Bakeries', desc: 'Delicious-looking websites to attract food lovers to your café.' },
  { icon: '🚗', title: 'Auto Garages & Dealerships', desc: 'Automotive sites with fleet gallery, services, and contact info.' },
  { icon: '🧘', title: 'Fitness & Yoga Studios', desc: 'Energizing wellness websites with class schedules and memberships.' },
  { icon: '⚖️', title: 'Law Firms & Consultancies', desc: 'Authoritative professional websites to attract high-value clients.' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.5, ease: 'easeOut' }
  })
}

export default function Services() {
  return (
    <section id="services" className="services-section section-padding">
      <div className="container">
        <div className="text-center mb-6">
          <span className="section-label">Industries We Serve</span>
          <h2 className="section-title">
            Built for <span className="gradient-text-alt">Every Business</span>
          </h2>
          <p className="section-subtitle">
            Whether you run a small shop or a growing enterprise, we build websites
            tailored specifically to your industry and goals.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={cardVariants}
              className="service-card glass-panel"
            >
              <span className="service-icon">{service.icon}</span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
              <div className="service-hover-line" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
