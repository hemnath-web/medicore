import { motion } from 'framer-motion'
import './TrustedBy.css'

const companies = [
  { id: 'apollo', name: 'Apollo Health' },
  { id: 'mayo', name: 'Mayo Clinic' },
  { id: 'pfizer', name: 'Pfizer' },
  { id: 'johnson', name: 'Johnson & Johnson' },
  { id: 'medtronic', name: 'Medtronic' },
  { id: 'abbvie', name: 'AbbVie' },
  { id: 'novartis', name: 'Novartis' },
  { id: 'roche', name: 'Roche' },
]

const TrustedBy = () => (
  <section className="trusted-section section" aria-labelledby="trusted-heading">
    <div className="container">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-tag">Partnerships</span>
        <h2 className="section-title" id="trusted-heading">
          Trusted by 100+ Global top<br />company connect with us
        </h2>
        <p className="section-subtitle">
          Leading healthcare organizations and pharmaceutical companies rely on Medicore to serve their patients better.
        </p>
      </motion.div>

      <motion.div
        className="logos-track-wrapper"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        aria-label="Partner company logos"
      >
        <div className="logos-track" role="list">
          {[...companies, ...companies].map((company, i) => (
            <div key={`${company.id}-${i}`} className="logo-pill" role="listitem" aria-label={company.name}>
              <div className="logo-icon-placeholder" aria-hidden="true">
                {company.name.charAt(0)}
              </div>
              <span className="logo-name">{company.name}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="trust-stats"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        aria-label="Trust statistics"
      >
        {[
          { num: '100+', label: 'Global Partners' },
          { num: '50+', label: 'Countries Served' },
          { num: '1M+', label: 'Consultations Done' },
          { num: '99.9%', label: 'Uptime Guaranteed' },
        ].map((stat, i) => (
          <div key={i} className="trust-stat">
            <div className="trust-num">{stat.num}</div>
            <div className="trust-label">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
)

export default TrustedBy
