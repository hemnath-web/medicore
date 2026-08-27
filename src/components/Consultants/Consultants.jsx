import { motion } from 'framer-motion'
import { Star, ChevronRight, Video } from 'lucide-react'
import './Consultants.css'

const consultants = [
  {
    id: 'miles',
    name: 'Dr. Miles Carter',
    specialty: 'Cardiologist',
    rating: 4.9,
    reviews: 320,
    experience: '12 Years',
    available: true,
    initials: 'MC',
    color: 'linear-gradient(135deg, #6C5CE7, #a29bfe)',
    bgColor: '#f0edff',
  },
  {
    id: 'nguyen',
    name: 'Dr. Nguyen Thi',
    specialty: 'Neurologist',
    rating: 4.8,
    reviews: 218,
    experience: '9 Years',
    available: true,
    initials: 'NT',
    color: 'linear-gradient(135deg, #00cec9, #00b894)',
    bgColor: '#e0fff8',
  },
  {
    id: 'flores',
    name: 'Dr. Elena Flores',
    specialty: 'Pediatrician',
    rating: 5.0,
    reviews: 415,
    experience: '15 Years',
    available: false,
    initials: 'EF',
    color: 'linear-gradient(135deg, #fd79a8, #e84393)',
    bgColor: '#ffe8f5',
  },
]

const Consultants = () => (
  <section className="consultants section" id="consultants" aria-labelledby="consultants-heading">
    <div className="container">
      <motion.div
        className="section-header text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-tag">Our Team</span>
        <h2 className="section-title" id="consultants-heading">
          Collaborate with our best<br />consultant by online
        </h2>
        <p className="section-subtitle">
          Connect with top-rated specialists from the comfort of your home. Video consultations available 24/7.
        </p>
      </motion.div>

      <div className="consultants-grid">
        {consultants.map((doc, i) => (
          <motion.article
            key={doc.id}
            className="consultant-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            whileHover={{ y: -8 }}
            aria-labelledby={`doc-name-${doc.id}`}
          >
            {/* Avatar */}
            <div className="doc-avatar-wrap" style={{ background: doc.bgColor }} aria-hidden="true">
              <div className="doc-avatar" style={{ background: doc.color }}>
                {doc.initials}
              </div>
              <div className={`availability-dot ${doc.available ? 'online' : 'offline'}`}
                aria-label={doc.available ? 'Available online' : 'Currently offline'} />
            </div>

            {/* Info */}
            <h3 className="doc-name" id={`doc-name-${doc.id}`}>{doc.name}</h3>
            <p className="doc-specialty">{doc.specialty}</p>

            {/* Rating */}
            <div className="doc-rating" aria-label={`Rating: ${doc.rating} out of 5`}>
              <div className="stars-fill">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={13} fill={s <= Math.floor(doc.rating) ? '#ffd700' : 'none'} color="#ffd700" />
                ))}
              </div>
              <span className="rating-num">{doc.rating}</span>
              <span className="rating-count">({doc.reviews} reviews)</span>
            </div>

            {/* Meta */}
            <div className="doc-meta">
              <div className="doc-meta-item">
                <span className="meta-label">Experience</span>
                <span className="meta-value">{doc.experience}</span>
              </div>
              <div className="meta-divider" aria-hidden="true" />
              <div className="doc-meta-item">
                <span className="meta-label">Status</span>
                <span className={`meta-value status-${doc.available ? 'on' : 'off'}`}>
                  {doc.available ? '● Online' : '○ Busy'}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="doc-actions">
              <button className="btn-book" id={`book-${doc.id}`} aria-label={`Book appointment with ${doc.name}`}>
                Book Now <ChevronRight size={15} />
              </button>
              <button className="btn-video" id={`video-${doc.id}`} aria-label={`Video call with ${doc.name}`}>
                <Video size={16} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Bottom Message */}
      <motion.div
        className="consultant-notice"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <p>
          Patients can consult with healthcare providers from the comfort of their homes,{' '}
          <strong>eliminating travel time and costs</strong>. Reduced waiting times.
        </p>
        <a href="#features" className="btn-primary" id="view-all-consultants-btn">
          View All Doctors <ChevronRight size={16} />
        </a>
      </motion.div>
    </div>
  </section>
)

export default Consultants
