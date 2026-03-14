import { motion } from 'framer-motion'
import { Target, Heart, Users } from 'lucide-react'
import './About.css'

const team = [
  { name: 'Sachin', role: 'Founder & CEO', initials: 'AV', color: '#00D4FF', bio: '5+ years in web development. Passionate about helping local businesses grow online.' },
  { name: 'Ayush Kumar Gupta', role: 'Lead Designer', initials: 'SK', color: '#a855f7', bio: 'Creative director with a talent for building stunning, user-focused interfaces.' },
  { name: 'Sachin', role: 'Full-Stack Developer', initials: 'RS', color: '#22c55e', bio: 'Expert in React, Node.js, and building scalable, fast web applications.' },
  { name: 'Rishabh', role: 'SEO & Marketing', initials: 'KN', color: '#f97316', bio: 'Drives organic growth and ensures websites rank high on Google.' },
]

export default function About() {
  return (
    <section id="about" className="about-section section-padding">
      <div className="about-orb" />
      <div className="container">
        <div className="about-layout">
          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="about-story"
          >
            <span className="section-label">Our Story</span>
            <h2 className="section-title text-left mt-2">
              Built by Developers Who <span className="gradient-text">Understand Business</span>
            </h2>
            <p className="about-para">
              WebSnipTech was founded with one clear mission: make premium website development accessible to every local business in India. We saw too many talented entrepreneurs losing customers simply because they didn't have a good online presence.
            </p>
            <p className="about-para">
              Today, we've helped over 100 businesses — from corner pharmacies to growing hotel chains — establish a strong digital identity that drives real revenue.
            </p>

            <div className="about-values">
              {[
                { icon: <Target size={20} />, label: 'Mission', text: 'Make quality web presence affordable for every business.' },
                { icon: <Heart size={20} />, label: 'Passion', text: 'We genuinely care about our clients\' success, not just delivery.' },
                { icon: <Users size={20} />, label: 'Community', text: 'Supporting local businesses to compete in the digital world.' },
              ].map(v => (
                <div key={v.label} className="about-value-item">
                  <div className="about-value-icon">{v.icon}</div>
                  <div>
                    <strong>{v.label}:</strong> {v.text}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Stats + Team */}
          <div className="about-right">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="about-stats"
            >
              {[
                { val: '100+', label: 'Websites Built' },
                { val: '3+', label: 'Years Experience' },
                { val: '98%', label: 'Happy Clients' },
                { val: '15+', label: 'Industries Served' },
              ].map(stat => (
                <div key={stat.label} className="about-stat glass-panel">
                  <span className="about-stat-val">{stat.val}</span>
                  <span className="about-stat-label">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Team Section */}
        <div className="team-section">
          <div className="text-center mb-5 mt-5">
            <span className="section-label">Meet the Team</span>
            <h3 className="section-title">The People Behind <span className="gradient-text">Your Website</span></h3>
          </div>

          <div className="team-grid">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="team-card glass-panel"
              >
                <div
                  className="team-avatar"
                  style={{
                    background: `${member.color}18`,
                    border: `2px solid ${member.color}40`,
                  }}
                >
                  <span style={{ color: member.color, fontWeight: 700, fontSize: '1.2rem' }}>{member.initials}</span>
                </div>
                <h4 className="team-name">{member.name}</h4>
                <p className="team-role" style={{ color: member.color }}>{member.role}</p>
                <p className="team-bio">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
