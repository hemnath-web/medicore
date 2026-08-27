import { motion } from 'framer-motion'
import { CheckCircle2, MapPin, Clock, Pill, Home, Ambulance, ArrowRight } from 'lucide-react'
import './AdditionalFeatures.css'

const additionalFeatures = [
  { id: 'pharmacy', icon: <Pill size={18} />, text: 'Hospitals with Pharmacy Services', color: '#6C5CE7' },
  { id: 'telemedicine', icon: <Home size={18} />, text: 'Patients with the Pharmacy Services', color: '#00b894' },
  { id: 'support', icon: <Clock size={18} />, text: '24/7 Medical Support', color: '#fd79a8' },
  { id: 'ambulance', icon: <Ambulance size={18} />, text: 'Faster Service', color: '#fdcb6e' },
]

const MapVisual = () => (
  <div className="map-visual" aria-hidden="true">
    <div className="map-grid">
      {/* Map grid */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="map-block" />
      ))}
    </div>
    {/* Map pins */}
    <div className="map-pin pin-1">
      <MapPin size={20} fill="var(--primary)" color="var(--primary)" />
      <div className="pin-popup">
        <strong>City Hospital</strong>
        <span>2.4 km away</span>
      </div>
    </div>
    <div className="map-pin pin-2">
      <MapPin size={20} fill="#fd79a8" color="#fd79a8" />
      <div className="pin-popup pin-popup-pink">
        <strong>Apollo Clinic</strong>
        <span>0.8 km away</span>
      </div>
    </div>
    <div className="map-pin pin-3">
      <MapPin size={20} fill="#00b894" color="#00b894" />
    </div>

    {/* Route overlay */}
    <div className="map-route" />

    {/* Location card */}
    <motion.div
      className="location-card"
      animate={{ y: [0, -4, 0] }}
      transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
    >
      <div className="location-icon">📍</div>
      <div>
        <div className="loc-title">Nearest Clinic</div>
        <div className="loc-sub">Apollo Medical Center</div>
        <div className="loc-dist">⏱ 5 min away</div>
      </div>
    </motion.div>
  </div>
)

const AdditionalFeatures = () => (
  <section className="add-features section" id="additional" aria-labelledby="add-features-heading">
    <div className="container">
      <div className="add-features-layout">
        {/* Map */}
        <motion.div
          className="map-side"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <MapVisual />
        </motion.div>

        {/* Features List */}
        <motion.div
          className="features-side"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="section-tag">More Features</span>
          <h2 className="section-title" id="add-features-heading">
            Additional Medical<br />Features
          </h2>
          <p className="section-subtitle" style={{ margin: '0 0 32px', textAlign: 'left' }}>
            We go beyond basic healthcare. Our platform includes features that make every step of your health journey seamless.
          </p>

          <ul className="add-features-list" role="list">
            {additionalFeatures.map((feat, i) => (
              <motion.li
                key={feat.id}
                className="add-feat-item"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="add-feat-icon" style={{ background: `${feat.color}20`, color: feat.color }} aria-hidden="true">
                  {feat.icon}
                </div>
                <span className="add-feat-text">{feat.text}</span>
                <CheckCircle2 size={18} color="#00cc88" aria-label="Available" />
              </motion.li>
            ))}
          </ul>

          <a href="#contact" className="btn-primary" id="find-out-more-btn" style={{ marginTop: '32px', width: 'fit-content' }}>
            Find Out More <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </div>
  </section>
)

export default AdditionalFeatures
