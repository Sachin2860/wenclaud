import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Phone, Mail, MapPin } from 'lucide-react'
import './Contact.css'

const businessTypes = [
  'Retail Shop / Grocery',
  'Clinic / Pharmacy',
  'Hotel / Resort',
  'Restaurant / Café',
  'School / College',
  'Real Estate Agency',
  'PG Hostel / Rental',
  'Salon / Beauty Studio',
  'Portfolio / Artist',
  'Auto Garage / Dealership',
  'Fitness / Yoga Studio',
  'Law Firm / Consultancy',
  'Other',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', business: '', phone: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="contact-glow" />
      <div className="container">
        <div className="text-center mb-6">
          <span className="section-label">Get in Touch</span>
          <h2 className="section-title">Start Building Your <span className="gradient-text">Dream Website</span></h2>
          <p className="section-subtitle">
            Fill out the form for a free consultation. We'll get back to you within 2 hours.
          </p>
        </div>

        <div className="contact-layout">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="contact-info"
          >
            <h3>Let's have a conversation</h3>
            <p>Ready to take your business online? Our team is available 7 days a week to answer your questions and get you started.</p>

            <div className="contact-details">
              {[
                { icon: <Phone size={18} />, label: 'Phone', val: '+91 9760064505' },
                { icon: <Mail size={18} />, label: 'Email', val: 'bhagelsachin645@gmail.com' },
                { icon: <MapPin size={18} />, label: 'Location', val: 'Serving all across India' },
              ].map(detail => (
                <div key={detail.label} className="contact-detail glass-panel">
                  <div className="detail-icon">{detail.icon}</div>
                  <div>
                    <div className="detail-label">{detail.label}</div>
                    <div className="detail-val">{detail.val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map embed placeholder */}
            <div className="map-embed glass-panel">
              <iframe
                title="WebSnipTech Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.265588856342!2d73.91455997483986!3d18.562461982536663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c147b8b3a3bf%3A0x6fe9c0c6eed8ee3c!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1707500000000!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="contact-form-wrapper glass-panel"
          >
            {!submitted ? (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3>Get a Free Quote</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Rahul Sharma"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="business">Business Type *</label>
                  <select
                    id="business"
                    name="business"
                    value={form.business}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select your business type...</option>
                    {businessTypes.map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Tell us about your project</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Describe your business and what you're looking for..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn-primary submit-btn">
                  Send Message <Send size={17} />
                </button>

                <p className="form-note">
                  🔒 Your information is safe. We never share your data.
                </p>
              </form>
            ) : (
              <div className="form-success">
                <div className="success-icon">🎉</div>
                <h3>Thank you, {form.name}!</h3>
                <p>We've received your request and will get back to you within 2 hours. Check your email for a confirmation.</p>
                <a
                  href={`https://wa.me/919760064505?text=Hi%20WebSnipTech%2C%20I%20just%20submitted%20the%20form.%20My%20name%20is%20${encodeURIComponent(form.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ display: 'inline-flex', marginTop: '16px', textDecoration: 'none' }}
                >
                  Chat on WhatsApp
                </a>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
