import { Mail, Phone, MapPin, Globe, Send, Rss, Link, AtSign } from 'lucide-react'
import './Footer.css'

const footerLinks = {
  Services: [
    { id: 'prescription', label: 'Online Prescription', href: '#' },
    { id: 'consultation', label: 'Video Consultation', href: '#' },
    { id: 'tracking', label: 'Health Tracking', href: '#' },
    { id: 'pharmacy', label: 'Pharmacy', href: '#' },
  ],
  Product: [
    { id: 'features', label: 'Features', href: '#features' },
    { id: 'pricing', label: 'Pricing', href: '#' },
    { id: 'security', label: 'Security', href: '#' },
    { id: 'enterprise', label: 'Enterprise', href: '#' },
  ],
  Solutions: [
    { id: 'hospitals', label: 'For Hospitals', href: '#' },
    { id: 'clinics', label: 'For Clinics', href: '#' },
    { id: 'patients', label: 'For Patients', href: '#' },
    { id: 'insurers', label: 'For Insurers', href: '#' },
  ],
  'My Account': [
    { id: 'login', label: 'Sign In', href: '#' },
    { id: 'register', label: 'Register', href: '#' },
    { id: 'dashboard', label: 'Dashboard', href: '#' },
    { id: 'support', label: 'Support', href: '#' },
  ],
}

const socialLinks = [
  { id: 'twitter', icon: <AtSign size={18} />, href: '#', label: 'Twitter / X' },
  { id: 'linkedin', icon: <Link size={18} />, href: '#', label: 'LinkedIn' },
  { id: 'instagram', icon: <Globe size={18} />, href: '#', label: 'Instagram' },
  { id: 'newsletter', icon: <Send size={18} />, href: '#', label: 'Newsletter' },
  { id: 'rss', icon: <Rss size={18} />, href: '#', label: 'RSS Feed' },
]

const Footer = () => (
  <footer className="footer" id="contact" role="contentinfo">
    {/* Top section */}
    <div className="footer-top">
      <div className="container">
        <h2 className="footer-connect-title">Let's Connect with us</h2>
        <div className="footer-subscribe-row">
          <p>Subscribe to our newsletter for updates on health tips and new features.</p>
          <form className="subscribe-form" onSubmit={(e) => e.preventDefault()} role="form" aria-label="Newsletter subscription">
            <input
              type="email"
              placeholder="Enter your email"
              className="subscribe-input"
              aria-label="Email for newsletter"
              id="newsletter-email-input"
            />
            <button type="submit" className="btn-primary subscribe-btn" id="subscribe-btn">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>

    {/* Main footer content */}
    <div className="footer-main">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo" aria-label="Medicore">
              <div className="footer-logo-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M12 8v8" />
                  <path d="M9 12h6" />
                </svg>
              </div>
              <span>Medicore</span>
            </a>
            <p className="footer-tagline">
              Premium healthcare services at your fingertips. Connect with top doctors and manage your health online.
            </p>

            {/* Contact info */}
            <div className="footer-contact">
              <a href="mailto:hemnath@medicore.com" className="contact-item" id="footer-email-link">
                <Mail size={15} aria-hidden="true" />
                hemnath@medicore.com
              </a>
              <a href="tel:+917305630749" className="contact-item" id="footer-phone-link">
                <Phone size={15} aria-hidden="true" />
                7305630749
              </a>
              <div className="contact-item">
                <MapPin size={15} aria-hidden="true" />
                Chennai, Tamil Nadu, India
              </div>
            </div>

            {/* App badges */}
            <div className="app-badges">
              <a href="#" className="app-badge" id="appstore-badge" aria-label="Download on App Store">
                <div>
                  <div className="badge-sub">Download on the</div>
                  <div className="badge-title">App Store</div>
                </div>
              </a>
              <a href="#" className="app-badge" id="playstore-badge" aria-label="Get it on Google Play">
                <span className="badge-icon" aria-hidden="true">▶</span>
                <div>
                  <div className="badge-sub">Get it on</div>
                  <div className="badge-title">Google Play</div>
                </div>
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="footer-links-col">
              <h3 className="footer-col-title">{title}</h3>
              <ul role="list">
                {links.map(link => (
                  <li key={link.id}>
                    <a href={link.href} className="footer-link" id={`footer-${link.id}`}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Footer bottom */}
    <div className="footer-bottom">
      <div className="container">
        <div className="footer-bottom-inner">
          <p className="copyright">
            © {new Date().getFullYear()} Medicore. All rights reserved. Built with ❤️ for better health.
          </p>
          <nav className="footer-social" aria-label="Social media links">
            {socialLinks.map(social => (
              <a
                key={social.id}
                href={social.href}
                className="social-link"
                id={`social-${social.id}`}
                aria-label={social.label}
                rel="noopener noreferrer"
              >
                {social.icon}
              </a>
            ))}
          </nav>
          <div className="footer-legal">
            <a href="#" id="footer-privacy">Privacy Policy</a>
            <a href="#" id="footer-terms">Terms of Service</a>
            <a href="#" id="footer-cookies">Cookies</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer
