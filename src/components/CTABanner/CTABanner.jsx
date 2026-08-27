import { motion } from 'framer-motion'
import { ChevronRight, Sparkles } from 'lucide-react'
import './CTABanner.css'

const CTABanner = () => (
  <section className="cta-banner" aria-labelledby="cta-heading">
    {/* Background shapes */}
    <div className="cta-shapes" aria-hidden="true">
      <div className="cta-circle cta-circle-1" />
      <div className="cta-circle cta-circle-2" />
      <div className="cta-circle cta-circle-3" />
      <div className="cta-blob" />
    </div>

    <div className="container">
      <motion.div
        className="cta-content"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="cta-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Sparkles size={14} />
          Premium Healthcare Platform
        </motion.div>

        <h2 className="cta-title" id="cta-heading">
          Bring your customer services the next
          <br />
          <span className="cta-highlight">level of excellence.</span>
        </h2>

        <p className="cta-desc">
          Join thousands of healthcare providers and patients who trust Medicore 
          for world-class medical services, delivered digitally.
        </p>

        <div className="cta-actions">
          <a href="#features" className="btn-white cta-btn" id="cta-get-started-btn">
            Get Started Today <ChevronRight size={16} />
          </a>
          <a href="#consultants" className="cta-link" id="cta-learn-more-btn">
            Learn More →
          </a>
        </div>

        {/* Trust indicators */}
        <div className="cta-trust" aria-label="Trust indicators">
          {['No credit card required', '14-day free trial', 'Cancel anytime'].map((text, i) => (
            <div key={i} className="trust-item">
              <span className="trust-check" aria-hidden="true">✓</span>
              {text}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
)

export default CTABanner
