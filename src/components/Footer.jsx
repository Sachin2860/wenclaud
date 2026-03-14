import { Code2, Instagram, Linkedin, Facebook, MessageCircle, ArrowRight } from 'lucide-react'
import './Footer.css'

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const services = [
  'Retail & E-commerce',
  'Clinics & Healthcare',
  'Hotels & Restaurants',
  'Schools & Education',
  'Real Estate',
  'Fitness & Wellness',
]

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container footer-content">
        <div className="footer-brand">
          <a href="#home" className="footer-logo" onClick={(e) => handleNavClick(e, '#home')}>
            <span className="logo-icon"><Code2 size={18} /></span>
            <span className="logo-text">WebSnip<span className="logo-accent">Tech</span></span>
          </a>
          <p className="footer-tagline">
            We craft digital experiences that elevate local businesses to global standards.
          </p>
          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="https://wa.me/917000000000" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map(link => (
              <li key={link.label}>
                <a href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
                  <ArrowRight size={14} /> {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Industries We Serve</h4>
          <ul>
            {services.map(s => (
              <li key={s}><span className="bullet" /> {s}</li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Get in Touch</h4>
          <p className="footer-contact-text">Ready to build your website?</p>
          <a href="#contact" className="btn-primary footer-cta" onClick={(e) => handleNavClick(e, '#contact')}>
            Get a Free Quote
          </a>
          <p className="footer-email">hello@websniptech.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2024 WebSnipTech. All rights reserved.</p>
          <p>Built with ❤️ by <strong>WebSnipTech</strong></p>
        </div>
      </div>
    </footer>
  )
}
