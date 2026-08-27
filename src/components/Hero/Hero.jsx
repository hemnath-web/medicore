import { motion } from 'framer-motion'
import { Search, Phone, ChevronRight } from 'lucide-react'
import './Hero.css'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: 'easeOut' }
  })
}

const Hero = () => {
  return (
    <section className="hero" id="home" aria-label="Hero Section">
      <div className="hero-bg-shapes">
        <div className="shape shape-1" aria-hidden="true" />
        <div className="shape shape-2" aria-hidden="true" />
        <div className="shape shape-3" aria-hidden="true" />
      </div>

      <div className="hero-container container">
        {/* Left Content */}
        <div className="hero-content">
          <motion.div
            className="hero-badge"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <span className="badge-dot" aria-hidden="true" />
            We provide quality care since 2015
          </motion.div>

          <motion.h1
            className="hero-title"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            Get <span className="gradient-text">Premium</span>
            <br />medical care
            <br />for your best
            <br />health
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            Our platform provides easy access to qualified doctors, appointment booking, 
            prescription management, and health tracking — all from the comfort of your home.
          </motion.p>

          <motion.div
            className="hero-ctas"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            <a href="#features" className="btn-primary hero-btn" id="hero-get-started-btn">
              Get Started <ChevronRight size={16} />
            </a>
            <a href="#consultants" className="hero-learn" id="hero-learn-more-btn">
              <span className="play-btn" aria-hidden="true">▶</span>
              Learn More
            </a>
          </motion.div>


        </div>

        {/* Right: Hero Visual */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          {/* Floating Cards Container */}
          <div className="float-cards-stage" aria-label="Statistics cards">

            <motion.div
              className="float-card card-appointment"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              aria-label="Appointment booking card"
            >
              <div className="card-icon-sm green" aria-hidden="true">📅</div>
              <div>
                <div className="card-title-sm">Book Appointment</div>
                <div className="card-sub-sm">Dr. Sarah Wilson</div>
              </div>
            </motion.div>

            <motion.div
              className="float-card card-patients"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
              aria-label="Patient count card"
            >
              <div className="card-icon-sm blue" aria-hidden="true">❤️</div>
              <div>
                <div className="card-title-sm">10,245</div>
                <div className="card-sub-sm">Patients Helped</div>
              </div>
            </motion.div>

            <motion.div
              className="float-card card-rating"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
              aria-label="Rating card"
            >
              <div className="stars-row" aria-label="5 star rating">
                {[1,2,3,4,5].map(s => <span key={s} aria-hidden="true">⭐</span>)}
              </div>
              <div className="card-sub-sm">Excellent Service</div>
            </motion.div>

          </div>

          {/* Search Widget */}
          <motion.div
            className="hero-search-widget"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            aria-label="Quick appointment search"
          >
            <div className="search-row">
              <div className="search-input-group">
                <Search size={16} color="var(--text-light)" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Search doctors, specialties..."
                  className="search-input"
                  aria-label="Search doctors or specialties"
                  id="hero-search-input"
                />
              </div>
              <button className="search-btn" id="hero-search-btn" aria-label="Search">
                <Search size={16} />
                Search
              </button>
            </div>
            <div className="search-tags" aria-label="Popular searches">
              <span>Popular:</span>
              {['Cardiology', 'Dermatology', 'General'].map(tag => (
                <button key={tag} className="search-tag" aria-label={`Search ${tag}`}>{tag}</button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-hidden="true"
      >
        <motion.div
          className="scroll-dot"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      </motion.div>
    </section>
  )
}

export default Hero
