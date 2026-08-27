import { motion } from 'framer-motion'
import { FileText, Globe, Sparkles, ArrowRight } from 'lucide-react'
import './Services.css'

const services = [
  {
    id: 'prescriptions',
    icon: <FileText size={28} />,
    iconBg: 'linear-gradient(135deg, #6C5CE7, #a29bfe)',
    title: 'Online Prescription for meds',
    description: 'Get digital prescriptions from licensed doctors. Send directly to your local pharmacy or get home delivery.',
    cta: 'Learn More',
    visual: 'purple',
  },
  {
    id: 'global',
    icon: <Globe size={28} />,
    iconBg: 'linear-gradient(135deg, #00cec9, #00b894)',
    title: 'Online global service we provide from any country',
    description: 'Access top specialists across the globe. No matter where you are, quality healthcare is just a click away.',
    cta: 'Get Started',
    visual: 'teal',
  },
  {
    id: 'amazing',
    icon: <Sparkles size={28} />,
    iconBg: 'linear-gradient(135deg, #fd79a8, #e84393)',
    title: 'Explore our most amazing services',
    description: 'From mental health support to chronic disease management — discover a full spectrum of healthcare solutions.',
    cta: 'Explore Now',
    visual: 'pink',
  },
]

const Services = () => (
  <section className="services section" id="services" aria-labelledby="services-heading">
    <div className="container">
      <motion.div
        className="section-header text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-tag">Our Services</span>
        <h2 className="section-title" id="services-heading">What We Offer</h2>
        <p className="section-subtitle">
          Comprehensive healthcare solutions designed to make your life healthier and simpler.
        </p>
      </motion.div>

      <div className="services-grid">
        {services.map((svc, i) => (
          <motion.article
            key={svc.id}
            className={`service-card svc-${svc.visual}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            whileHover={{ y: -6 }}
            aria-labelledby={`svc-title-${svc.id}`}
          >
            <div className="svc-icon-wrap" style={{ background: svc.iconBg }} aria-hidden="true">
              {svc.icon}
            </div>
            <h3 className="svc-title" id={`svc-title-${svc.id}`}>{svc.title}</h3>
            <p className="svc-desc">{svc.description}</p>
            <a href="#contact" className="svc-cta" aria-label={`${svc.cta} - ${svc.title}`}>
              {svc.cta} <ArrowRight size={16} />
            </a>
            <div className="svc-bg-shape" aria-hidden="true" />
          </motion.article>
        ))}
      </div>
    </div>
  </section>
)

export default Services
