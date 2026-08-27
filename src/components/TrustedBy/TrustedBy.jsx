import { motion } from 'framer-motion'
import './TrustedBy.css'

// Clean SVG wordmark-style logos — no gradients, no circles
const companies = [
  {
    id: 'apollo',
    name: 'Apollo Health',
    logo: (
      <svg width="110" height="28" viewBox="0 0 110 28" fill="none" aria-label="Apollo Health">
        <circle cx="12" cy="14" r="7" stroke="#e53e3e" strokeWidth="2.5" fill="none"/>
        <circle cx="12" cy="14" r="3" fill="#e53e3e"/>
        <text x="26" y="19" fontFamily="Georgia,serif" fontSize="14" fontWeight="700" fill="#1a1a2e">Apollo</text>
        <text x="26" y="19" fontFamily="Georgia,serif" fontSize="14" fontWeight="400" fill="#e53e3e" dx="46">+</text>
      </svg>
    ),
  },
  {
    id: 'mayo',
    name: 'Mayo Clinic',
    logo: (
      <svg width="110" height="28" viewBox="0 0 110 28" fill="none" aria-label="Mayo Clinic">
        <rect x="0" y="6" width="18" height="16" rx="2" fill="#003da5"/>
        <text x="9" y="18" fontFamily="Arial" fontSize="10" fontWeight="900" fill="white" textAnchor="middle">M</text>
        <text x="24" y="19" fontFamily="Arial" fontSize="13" fontWeight="700" fill="#003da5">Mayo</text>
        <text x="24" y="19" fontFamily="Arial" fontSize="13" fontWeight="400" fill="#555" dx="38"> Clinic</text>
      </svg>
    ),
  },
  {
    id: 'pfizer',
    name: 'Pfizer',
    logo: (
      <svg width="80" height="28" viewBox="0 0 80 28" fill="none" aria-label="Pfizer">
        <rect x="0" y="4" width="20" height="20" rx="10" fill="#003087"/>
        <text x="10" y="18" fontFamily="Arial" fontSize="10" fontWeight="900" fill="white" textAnchor="middle">Pf</text>
        <text x="28" y="19" fontFamily="Arial" fontSize="14" fontWeight="800" fill="#003087">Pfizer</text>
      </svg>
    ),
  },
  {
    id: 'johnson',
    name: 'J&J',
    logo: (
      <svg width="90" height="28" viewBox="0 0 90 28" fill="none" aria-label="Johnson and Johnson">
        <text x="0" y="20" fontFamily="Georgia,serif" fontSize="16" fontWeight="900" fill="#cc0000">J&amp;J</text>
        <text x="36" y="20" fontFamily="Arial" fontSize="11" fontWeight="600" fill="#333">Healthcare</text>
      </svg>
    ),
  },
  {
    id: 'medtronic',
    name: 'Medtronic',
    logo: (
      <svg width="110" height="28" viewBox="0 0 110 28" fill="none" aria-label="Medtronic">
        <path d="M0 14 L6 6 L12 14 L18 6 L24 14" stroke="#0073ae" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="30" y="19" fontFamily="Arial" fontSize="13" fontWeight="700" fill="#0073ae">Medtronic</text>
      </svg>
    ),
  },
  {
    id: 'abbvie',
    name: 'AbbVie',
    logo: (
      <svg width="85" height="28" viewBox="0 0 85 28" fill="none" aria-label="AbbVie">
        <rect x="0" y="5" width="22" height="18" rx="3" fill="#071d49"/>
        <text x="11" y="18" fontFamily="Arial" fontSize="9" fontWeight="900" fill="white" textAnchor="middle">Ab</text>
        <text x="28" y="19" fontFamily="Arial" fontSize="14" fontWeight="800" fill="#071d49">AbbVie</text>
      </svg>
    ),
  },
  {
    id: 'novartis',
    name: 'Novartis',
    logo: (
      <svg width="100" height="28" viewBox="0 0 100 28" fill="none" aria-label="Novartis">
        <circle cx="11" cy="14" r="9" fill="#e5002b"/>
        <text x="11" y="18" fontFamily="Arial" fontSize="8" fontWeight="900" fill="white" textAnchor="middle">NVS</text>
        <text x="26" y="19" fontFamily="Arial" fontSize="13" fontWeight="700" fill="#1a1a1a">Novartis</text>
      </svg>
    ),
  },
  {
    id: 'roche',
    name: 'Roche',
    logo: (
      <svg width="80" height="28" viewBox="0 0 80 28" fill="none" aria-label="Roche">
        <rect x="0" y="5" width="18" height="18" rx="2" fill="#0066b3"/>
        <text x="9" y="18" fontFamily="Arial" fontSize="9" fontWeight="900" fill="white" textAnchor="middle">R</text>
        <text x="24" y="19" fontFamily="Arial" fontSize="14" fontWeight="700" fill="#0066b3">Roche</text>
      </svg>
    ),
  },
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
            <div key={`${company.id}-${i}`} className="logo-pill svg-pill" role="listitem" aria-label={company.name}>
              {company.logo}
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
