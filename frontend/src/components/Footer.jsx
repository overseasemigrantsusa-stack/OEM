import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      {/* Top CTA Strip */}
      <div className="footer-cta-strip">
        <div className="footer-container">
          <div className="footer-cta-row">
            <div className="footer-cta-text">
              <h3>Ready to start your next project?</h3>
              <p>Get in touch with our engineering team today.</p>
            </div>
            <a href="mailto:hr@oregonengineeringmanufacturing.com" className="footer-cta-btn">
              Get a Quote
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Industries Served Marquee */}
      <div className="footer-marquee-section">
        <div className="marquee-line line-right">
          <div className="marquee-content">
            <span>AEROSPACE & DEFENSE</span> <span className="separator">•</span>
            <span>SEMICONDUCTOR EQUIPMENT</span> <span className="separator">•</span>
            <span>INDUSTRIAL AUTOMATION</span> <span className="separator">•</span>
            <span>ENERGY & POWER</span> <span className="separator">•</span>
            <span>HEAVY MACHINERY</span> <span className="separator">•</span>
            <span>AEROSPACE & DEFENSE</span> <span className="separator">•</span>
            <span>SEMICONDUCTOR EQUIPMENT</span> <span className="separator">•</span>
            <span>INDUSTRIAL AUTOMATION</span> <span className="separator">•</span>
            <span>ENERGY & POWER</span> <span className="separator">•</span>
            <span>HEAVY MACHINERY</span>
          </div>
        </div>
        <div className="marquee-line line-left">
          <div className="marquee-content">
            <span>PRECISION ROBOTICS</span> <span className="separator">•</span>
            <span>MEDICAL & BIOPHARMA</span> <span className="separator">•</span>
            <span>AUTOMOTIVE & TRANSPORT</span> <span className="separator">•</span>
            <span>CHEMICAL PROCESSING</span> <span className="separator">•</span>
            <span>MATERIAL HANDLING</span> <span className="separator">•</span>
            <span>PRECISION ROBOTICS</span> <span className="separator">•</span>
            <span>MEDICAL & BIOPHARMA</span> <span className="separator">•</span>
            <span>AUTOMOTIVE & TRANSPORT</span> <span className="separator">•</span>
            <span>CHEMICAL PROCESSING</span> <span className="separator">•</span>
            <span>MATERIAL HANDLING</span>
          </div>
        </div>
        <div className="marquee-line line-right-slow">
          <div className="marquee-content">
            <span>ELECTRONICS MANUFACTURING</span> <span className="separator">•</span>
            <span>STRUCTURAL FABRICATION</span> <span className="separator">•</span>
            <span>CLEANROOM SYSTEMS</span> <span className="separator">•</span>
            <span>COMMERCIAL OEM</span> <span className="separator">•</span>
            <span>MARINE & INFRASTRUCTURE</span> <span className="separator">•</span>
            <span>ELECTRONICS MANUFACTURING</span> <span className="separator">•</span>
            <span>STRUCTURAL FABRICATION</span> <span className="separator">•</span>
            <span>CLEANROOM SYSTEMS</span> <span className="separator">•</span>
            <span>COMMERCIAL OEM</span> <span className="separator">•</span>
            <span>MARINE & INFRASTRUCTURE</span>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-brand-col">
              <Link to="/" className="footer-logo-link">
                <img src="/logo.png" alt="Oregon Engineering & Manufacturing" className="footer-logo-img" />
              </Link>
              <p className="footer-brand-desc">
                Precision engineering and industrial manufacturing solutions.
                Over 25 years of delivering excellence in Oregon and beyond.
              </p>

            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h4 className="footer-col-title">Quick Links</h4>
              <ul className="footer-col-list">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/careers">Careers</Link></li>
                <li><Link to="/offer-verification">Offer Verification</Link></li>
                <li><a href="#services">Services</a></li>
              </ul>
            </div>

            {/* Services */}
            <div className="footer-col">
              <h4 className="footer-col-title">Services</h4>
              <ul className="footer-col-list">
                <li><a href="#">Precision Machining</a></li>
                <li><a href="#">Industrial Fabrication</a></li>
                <li><a href="#">Engineering Design</a></li>
                <li><a href="#">Quality Assurance</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-col">
              <h4 className="footer-col-title">Contact</h4>
              <ul className="footer-col-list footer-contact-list">
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <a href="https://www.google.com/maps/search/?api=1&query=27595+SW+95th+Ave%2C+Wilsonville%2C+OR+97070" target="_blank" rel="noreferrer">
                    27595 SW 95th Ave,<br />Wilsonville, OR 97070
                  </a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <a href="mailto:hr@oregonengineeringmanufacturing.com">hr@oregonengineeringmanufacturing.com</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.37 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <a href="tel:+19713178176">+1-971-3178-176</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="footer-container">
          <div className="footer-disclaimer">
            <p>
              Employment opportunities, offer letters, and candidate records are subject to internal review and verification by Oregon Engineering &amp; Manufacturing. This website does not represent any government agency and does not guarantee employment, visa issuance, immigration approval, onboarding, or placement. For career-related queries, contact <a href="mailto:hr@oregonengineeringmanufacturing.com">hr@oregonengineeringmanufacturing.com</a>.
            </p>
          </div>
          <div className="footer-bottom-inner">
            <p>© {new Date().getFullYear()} Oregon Engineering &amp; Manufacturing. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
