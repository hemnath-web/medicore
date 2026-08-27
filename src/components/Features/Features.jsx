import { motion } from 'framer-motion'
import { Smartphone, MessageSquare, BarChart2, Calendar } from 'lucide-react'
import './Features.css'

const features = [
  {
    id: 'mobile-health',
    icon: <Smartphone size={24} />,
    iconBg: '#e8f0ff',
    iconColor: '#6C5CE7',
    title: 'Mobile Health Apps',
    subtitle: 'Tools for patients to track symptoms, medications',
    description: 'Our intuitive mobile app empowers patients to monitor vitals, set medication reminders, and track health progress — all in one place.',
    visual: 'mobile',
    tag: 'iOS & Android',
  },
  {
    id: 'messaging',
    icon: <MessageSquare size={24} />,
    iconBg: '#e8fff0',
    iconColor: '#00b894',
    title: 'Secure Messaging Systems',
    subtitle: 'HIPAA-compliant platforms',
    description: 'Communicate with healthcare providers securely. Our end-to-end encrypted messaging ensures your medical data stays private.',
    visual: 'chat',
    tag: 'HIPAA Compliant',
  },
  {
    id: 'dashboard',
    icon: <BarChart2 size={24} />,
    iconBg: '#fff8e8',
    iconColor: '#fdcb6e',
    title: 'Personal Health Dashboard',
    subtitle: 'Track all your health metrics',
    description: 'A comprehensive dashboard that visualizes your health journey — from lab results to fitness milestones and medical history.',
    visual: 'chart',
    tag: 'Real-time',
  },
  {
    id: 'booking',
    icon: <Calendar size={24} />,
    iconBg: '#ffe8f5',
    iconColor: '#fd79a8',
    title: 'Appointment Booking System',
    subtitle: 'Schedule visits in seconds',
    description: 'Book in-person or virtual appointments instantly. Smart scheduling matches you with the right doctor at the best available time.',
    visual: 'calendar',
    tag: 'Instant Booking',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12, ease: 'easeOut' }
  })
}

const MobileVisual = () => (
  <div className="feature-visual mobile-visual" aria-hidden="true">
    <div className="phone-frame">
      <div className="phone-screen">
        <div className="app-header-mini">
          <div className="avatar-mini" />
          <div>
            <div className="bar short" />
            <div className="bar shorter" />
          </div>
        </div>
        {[80, 60, 90, 45].map((w, i) => (
          <div key={i} className="health-bar-item">
            <div className="bar shorter" style={{ width: `${w * 0.4}px` }} />
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${w}%`, background: i === 0 ? '#6C5CE7' : i === 1 ? '#00cec9' : i === 2 ? '#fd79a8' : '#fdcb6e' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)

const ChatVisual = () => (
  <div className="feature-visual chat-visual" aria-hidden="true">
    {['Doctor Sarah', 'You', 'Doctor Sarah'].map((sender, i) => (
      <div key={i} className={`chat-bubble ${sender === 'You' ? 'right' : 'left'}`}>
        <div className="bubble-content">
          <div className="bar" style={{ width: i === 1 ? '80px' : '120px' }} />
          {i === 0 && <div className="bar shorter" />}
        </div>
      </div>
    ))}
    <div className="typing-indicator">
      <span /><span /><span />
    </div>
  </div>
)

const ChartVisual = () => (
  <div className="feature-visual chart-visual" aria-hidden="true">
    <div className="chart-bars">
      {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
        <div key={i} className="chart-bar-wrap">
          <div className="chart-bar" style={{ height: `${h}%`, background: i === 5 ? 'var(--primary)' : 'var(--light-purple)' }} />
        </div>
      ))}
    </div>
    <div className="chart-line" aria-hidden="true" />
    <div className="chart-labels">
      {['M','T','W','T','F','S','S'].map((d,i) => <span key={i}>{d}</span>)}
    </div>
  </div>
)

const CalendarVisual = () => (
  <div className="feature-visual calendar-visual" aria-hidden="true">
    <div className="cal-header">
      <div className="bar shorter" />
      <div className="dot-nav">
        <div className="dot active-dot" />
        {[1,2,3].map(i => <div key={i} className="dot" />)}
      </div>
    </div>
    <div className="cal-grid">
      {Array.from({length: 21}, (_, i) => (
        <div key={i} className={`cal-cell ${i === 9 ? 'highlighted' : i === 14 ? 'today' : ''}`}>
          {i + 1}
        </div>
      ))}
    </div>
    <div className="cal-event">
      <div className="event-dot" />
      <div>
        <div className="bar short" />
        <div className="bar shorter" />
      </div>
    </div>
  </div>
)

const visuals = {
  mobile: <MobileVisual />,
  chat: <ChatVisual />,
  chart: <ChartVisual />,
  calendar: <CalendarVisual />,
}

const Features = () => (
  <section className="features section" id="features" aria-labelledby="features-heading">
    <div className="container">
      <motion.div
        className="section-header text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-tag">Our Features</span>
        <h2 className="section-title" id="features-heading">
          Discover Our Benefits &<br />Features
        </h2>
        <p className="section-subtitle">
          Everything you need to manage your health digitally, from tracking symptoms to booking specialist appointments.
        </p>
      </motion.div>

      <div className="features-grid">
        {features.map((feat, i) => (
          <motion.article
            key={feat.id}
            className="feature-card"
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(108,92,231,0.15)' }}
            aria-labelledby={`feat-title-${feat.id}`}
          >
            <div className="feat-card-top">
              <div className="feat-icon" style={{ background: feat.iconBg, color: feat.iconColor }} aria-hidden="true">
                {feat.icon}
              </div>
              <span className="feat-tag">{feat.tag}</span>
            </div>
            <h3 className="feat-title" id={`feat-title-${feat.id}`}>{feat.title}</h3>
            <p className="feat-subtitle">{feat.subtitle}</p>
            <p className="feat-desc">{feat.description}</p>
            {visuals[feat.visual]}
          </motion.article>
        ))}
      </div>
    </div>
  </section>
)

export default Features
