import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

function RollingLabel({ children }) {
  return (
    <span className="navbar__rolling-label" aria-hidden="true">
      <span>{children}</span>
      <span>{children}</span>
    </span>
  );
}

export default function Navbar({ onAdminClick, isAdminLoggedIn }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [mobileOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleSectionNavigation = (event, destination) => {
    event.preventDefault();
    const [pathname, hash] = destination.split('#');
    const targetPath = pathname || '/';

    const scrollToSection = () => {
      if (hash) {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (location.pathname !== targetPath) {
      navigate(targetPath);
      window.setTimeout(scrollToSection, 0);
    } else {
      scrollToSection();
    }
  };

  const navLinks = [
    { to: '/', label: 'Home', route: true },
    { to: '/about', label: 'About', route: true },
    {
      to: '/services/cnc-plastic-routing',
      label: 'Services',
      route: true,
      dropdown: [
        { to: '/services/cnc-plastic-routing', label: 'CNC Plastic Routing' },
        { to: '/services/cnc-plastic-machining', label: 'CNC Plastic Machining' },
        { to: '/services/acrylic-fabrication', label: 'Acrylic Fabrication' },
        { to: '/services/plastic-welding', label: 'Plastic Welding' },
        { to: '/services/thermoforming', label: 'Thermoforming' },
      ],
    },
    { to: '/materials', label: 'Materials', route: true },
    { to: '/industries', label: 'Industries', route: true },
    { to: '/capabilities', label: 'Capabilities', route: true },
    { to: '/careers', label: 'Careers', route: true },
    { to: '/offer-verification', label: 'Offer Verification', route: true },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo" onClick={() => setMobileOpen(false)}>
            <img src="/logo.png" alt="Oregon Engineering & Manufacturing" />
            <div className="navbar__brand-text">
              <span className="brand-main">Oregon Engineering</span>
              <span className="brand-sub">& Manufacturing</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={`${link.label}-${link.to}`}>
                {link.dropdown ? (
                  <div className="navbar__dropdown">
                    <Link
                      to={link.to}
                      className={`navbar__link navbar__dropdown-trigger ${location.pathname.startsWith('/services') ? 'navbar__link--active' : ''}`}
                    >
                      <RollingLabel>{link.label}</RollingLabel>
                      <span className="navbar__dropdown-arrow" aria-hidden="true">⌄</span>
                    </Link>
                    <div className="navbar__dropdown-menu">
                      {link.dropdown.map((item) => (
                        <Link key={item.to} to={item.to} className="navbar__dropdown-item">
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : link.external ? (
                  <a href={link.to} className="navbar__link"><RollingLabel>{link.label}</RollingLabel></a>
                ) : link.route ? (
                  <Link
                    to={link.to}
                    className={`navbar__link ${location.pathname === link.to ? 'navbar__link--active' : ''}`}
                  >
                    <RollingLabel>{link.label}</RollingLabel>
                  </Link>
                ) : (
                  <a
                    href={link.to}
                    className="navbar__link"
                    onClick={(event) => handleSectionNavigation(event, link.to)}
                  >
                    <RollingLabel>{link.label}</RollingLabel>
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <a href="mailto:hr@oregonengineeringmanufacturing.com" className="navbar__cta">
            Contact Us
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>

          {/* Desktop Admin Button */}
          <button
            type="button"
            className={`navbar__admin-button ${isAdminLoggedIn ? 'navbar__admin-button--active' : ''}`}
            onClick={onAdminClick}
            aria-label={isAdminLoggedIn ? "Open admin dashboard" : "Open admin login"}
            title={isAdminLoggedIn ? "Go to Admin Dashboard" : "Admin Login"}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="navbar__admin-arrow navbar__admin-arrow--secondary" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
            </svg>
            <span className="navbar__admin-text">{isAdminLoggedIn ? 'DASHBOARD' : 'ADMIN'}</span>
            <span className="navbar__admin-circle" aria-hidden="true" />
            <svg xmlns="http://www.w3.org/2000/svg" className="navbar__admin-arrow navbar__admin-arrow--primary" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
            </svg>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className={`navbar__toggle ${mobileOpen ? 'navbar__toggle--open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Dedicated Fullscreen Mobile Navigation Overlay */}
      <div
        className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="navbar__mobile-header">
          <Link to="/" className="navbar__logo" onClick={() => setMobileOpen(false)}>
            <img src="/logo.png" alt="Oregon Engineering & Manufacturing" />
            <div className="navbar__brand-text">
              <span className="brand-main">Oregon Engineering</span>
              <span className="brand-sub">& Manufacturing</span>
            </div>
          </Link>
          <button
            type="button"
            className="navbar__mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="navbar__mobile-scroll">
          <ul className="navbar__mobile-links">
            {navLinks.map((link) => (
              <li key={`mobile-${link.label}-${link.to}`} className="navbar__mobile-item">
                {link.dropdown ? (
                  <div className="navbar__mobile-accordion">
                    <div className="navbar__mobile-accordion-head">
                      <Link
                        to={link.to}
                        className={`navbar__mobile-link ${location.pathname.startsWith('/services') ? 'navbar__mobile-link--active' : ''}`}
                        onClick={() => setMobileOpen(false)}
                      >
                        <span>{link.label}</span>
                      </Link>
                      <button
                        type="button"
                        className={`navbar__mobile-dropdown-btn ${mobileServicesOpen ? 'navbar__mobile-dropdown-btn--open' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setMobileServicesOpen(!mobileServicesOpen);
                        }}
                        aria-label="Toggle services menu"
                      >
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </button>
                    </div>

                    <div className={`navbar__mobile-dropdown-items ${mobileServicesOpen ? 'navbar__mobile-dropdown-items--open' : ''}`}>
                      {link.dropdown.map((item) => (
                        <Link
                          key={`mobile-sub-${item.to}`}
                          to={item.to}
                          className={`navbar__mobile-dropdown-item ${location.pathname === item.to ? 'navbar__mobile-dropdown-item--active' : ''}`}
                          onClick={() => setMobileOpen(false)}
                        >
                          <span className="navbar__mobile-dropdown-bullet">•</span>
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : link.external || !link.route ? (
                  <a
                    href={link.to}
                    className="navbar__mobile-link"
                    onClick={(event) => {
                      setMobileOpen(false);
                      if (!link.external) handleSectionNavigation(event, link.to);
                    }}
                  >
                    <span>{link.label}</span>
                  </a>
                ) : (
                  <Link
                    to={link.to}
                    className={`navbar__mobile-link ${location.pathname === link.to ? 'navbar__mobile-link--active' : ''}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>{link.label}</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="navbar__mobile-actions">
            <a href="mailto:hr@oregonengineeringmanufacturing.com" className="navbar__mobile-cta">
              <span>Contact Us</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <button
              type="button"
              className="navbar__mobile-admin"
              onClick={() => {
                setMobileOpen(false);
                onAdminClick();
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M20 8v6M23 11h-6"></path>
              </svg>
              <span>{isAdminLoggedIn ? 'Admin Dashboard →' : 'Admin Portal Login'}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
