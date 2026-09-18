import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useMotionValue, animate } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Home.css';

/* ─────────────────────────────────────────────────────────────────
   ANIMATED TEXT COMPONENTS
   ───────────────────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  }),
};

/* ─────────────────────────────────────────────────────────────────
   SERVICE CARD
   ───────────────────────────────────────────────────────────────── */

function ServiceCard({ icon, title, description, index }) {
  return (
    <motion.div
      className="service-card"
      variants={scaleIn}
      custom={index * 0.1}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
    >
      <div className="service-icon">{icon}</div>
      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{description}</p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   STAT COUNTER
   ───────────────────────────────────────────────────────────────── */

function StatItem({ number, label }) {
  return (
    <motion.div
      className="stat-block"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <span className="stat-num">{number}</span>
      <span className="stat-lbl">{label}</span>
    </motion.div>
  );
}

function FeaturedProjectCard({ project, index }) {
  return (
    <motion.article
      className={`featured-card featured-card-${index + 1}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay: index * 0.1 }}
    >
      <div className="featured-card-art">
        <img src={project.image} alt={project.title} />
        <span className="featured-card-type">{project.type}</span>
      </div>
      <div className="featured-card-content">
        <div>
          <span className="featured-card-kicker">{project.kicker}</span>
          <h3>{project.title}</h3>
        </div>
        <span className="featured-card-arrow" aria-hidden="true">+</span>
      </div>
    </motion.article>
  );
}

/* ─────────────────────────────────────────────────────────────────
   TESTIMONIALS — HORIZONTAL DRAG-TO-SNAP CAROUSEL
   ───────────────────────────────────────────────────────────────── */

const testimonials = [
  { quote: "Oregon Engineering delivered 1,200 PEEK bracket assemblies with zero dimensional rejects. Their CMM documentation satisfied our AS9100 audit without a single finding.", author: "Marcus Vance", role: "VP of Manufacturing Operations", company: "AeroTech Defense Systems", industry: "Aerospace & Defense", tag: "5-Axis PEEK Machining", metric: "100% Quality Yield", initials: "MV", color: "#e02020", accentBg: "rgba(224,32,32,0.08)" },
  { quote: "Their polymer machining and extrusion welding expertise is unmatched in the Pacific Northwest. Custom manifold assemblies held tolerances to ±0.0008\" under aggressive acid testing.", author: "Dr. Elena Rostova", role: "Lead Equipment Architect", company: "Pacific Semi Instruments", industry: "Semiconductor OEM", tag: "Fluoropolymer Wet Benches", metric: "±0.0008\" Tolerances", initials: "ER", color: "#7c3aed", accentBg: "rgba(124,58,237,0.08)" },
  { quote: "Emergency line shutdown—we needed UHMW star wheels fast. OEM completed CAD review, routed the parts, and had them on our facility floor in just 36 hours. Remarkable.", author: "David Chen", role: "Plant Maintenance Director", company: "Cascade Food & Dairy", industry: "Food Processing", tag: "FDA UHMW Wear Rails", metric: "36-Hr Emergency Delivery", initials: "DC", color: "#059669", accentBg: "rgba(5,150,105,0.08)" },
  { quote: "Their DFM feedback shaved 18% off our tooling costs. The thermoformed ABS robot cowlings arrived flawlessly trimmed and ready for direct chassis integration with zero rework.", author: "Sarah Jenkins", role: "Principal Mechanical Engineer", company: "Apex Robotics & Automation", industry: "Robotics & Automation", tag: "Thermoformed ABS Housings", metric: "-18% Tooling Cost", initials: "SJ", color: "#d97706", accentBg: "rgba(217,119,6,0.08)" },
  { quote: "7 years, 15,000+ units, zero delivery failures. Oregon Engineering has become an extension of our own production team—that level of trust is genuinely rare to find.", author: "Robert Keller", role: "Senior Procurement Manager", company: "NW Precision Systems", industry: "Industrial OEM", tag: "Delrin Gears & Bushings", metric: "7+ Year Partnership", initials: "RK", color: "#0ea5e9", accentBg: "rgba(14,165,233,0.08)" },
  { quote: "The optical clarity on our acrylic glove boxes was museum-grade—bubble-free solvent joints, diamond-polished edges, and complete helium leak-test verification. Exceptional.", author: "Michael Thorne", role: "Director of Facilities & Safety", company: "BioPharm Analytical Labs", industry: "Life Sciences", tag: "Cleanroom Acrylic Enclosures", metric: "Zero Helium Leakage", initials: "MT", color: "#e02020", accentBg: "rgba(224,32,32,0.08)" },
];

const CARD_WIDTH  = 420;
const CARD_GAP    = 24;
const CARD_STRIDE = CARD_WIDTH + CARD_GAP;

function TestimonialHCard({ item, isActive }) {
  return (
    <motion.div
      className={`tsl-hcard ${isActive ? 'tsl-hcard-active' : ''}`}
      animate={{ scale: isActive ? 1 : 0.91, opacity: isActive ? 1 : 0.45 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ background: isActive ? item.accentBg : 'transparent' }}
    >
      {/* Top accent bar */}
      <div className="tsl-hcard-bar" style={{ background: item.color }} />

      {/* Quote icon */}
      <svg className="tsl-hcard-qicon" viewBox="0 0 40 30" fill={item.color} opacity="0.18">
        <path d="M0 30V18C0 8 6 2 18 0l2 4C12 6 9 10 9 16h7v14H0zm22 0V18c0-10 6-16 18-18l2 4c-8 2-11 6-11 12h7v14H22z"/>
      </svg>

      {/* Stars */}
      <div className="tsl-hcard-stars">
        {[...Array(5)].map((_, i) => (
          <svg key={i} viewBox="0 0 24 24" fill={item.color} width="16" height="16">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <p className="tsl-hcard-quote">&ldquo;{item.quote}&rdquo;</p>

      {/* Divider */}
      <div className="tsl-hcard-divider" />

      {/* Author */}
      <div className="tsl-hcard-author">
        <div className="tsl-hcard-avatar" style={{ background: item.color }}>{item.initials}</div>
        <div className="tsl-hcard-info">
          <strong>{item.author}</strong>
          <span>{item.role}</span>
          <em>{item.company}</em>
        </div>
      </div>

      {/* Footer tags */}
      <div className="tsl-hcard-footer">
        <span className="tsl-hcard-tag" style={{ color: item.color, borderColor: `${item.color}55` }}>{item.tag}</span>
        <span className="tsl-hcard-metric">{item.metric}</span>
      </div>
    </motion.div>
  );
}

function AnimatedTestimonials() {
  const trackRef   = useRef(null);
  const x          = useMotionValue(0);
  const [active, setActive]   = useState(0);
  const [dragging, setDragging] = useState(false);
  const total = testimonials.length;

  /* ── Snap to a specific index ─────────────────────────── */
  const snapTo = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(idx, total - 1));
    setActive(clamped);
    const trackW   = trackRef.current?.offsetWidth || 0;
    const offset   = -(clamped * CARD_STRIDE - trackW / 2 + CARD_WIDTH / 2);
    animate(x, offset, { type: 'spring', stiffness: 260, damping: 32 });
  }, [total, x]);

  /* ── Initialise position ──────────────────────────────── */
  useEffect(() => { snapTo(0); }, []);

  /* ── Auto-advance every 4 s ───────────────────────────── */
  useEffect(() => {
    const id = setInterval(() => {
      setActive((p) => {
        const next = (p + 1) % total;
        const trackW = trackRef.current?.offsetWidth || 0;
        const offset = -(next * CARD_STRIDE - trackW / 2 + CARD_WIDTH / 2);
        animate(x, offset, { type: 'spring', stiffness: 260, damping: 32 });
        return next;
      });
    }, 4500);
    return () => clearInterval(id);
  }, [total, x]);

  /* ── After drag ends, snap to nearest card ────────────── */
  const handleDragEnd = () => {
    setDragging(false);
    const trackW = trackRef.current?.offsetWidth || 0;
    const cur    = x.get();
    const idx    = Math.round(-(cur - trackW / 2 + CARD_WIDTH / 2) / CARD_STRIDE);
    snapTo(Math.max(0, Math.min(idx, total - 1)));
  };

  const current = testimonials[active];

  return (
    <section className="tsl-section" id="testimonials">
      {/* Soft ambient glow */}
      <div className="tsl-bg-glow" style={{ background: current.color }} />

      {/* Header */}
      <motion.div
        className="tsl-header"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="panel-tag">CLIENT VALIDATION</span>
        <h2 className="panel-title" style={{ textAlign: 'center' }}>
          Trusted by <span className="red-text">Industry Leaders.</span>
        </h2>
        <p className="tsl-sub">Mission-critical results, verified by the teams that depend on them.</p>
      </motion.div>

      {/* ── Drag rail ───────────────────────────────────────── */}
      <div className="tsl-rail-wrap" ref={trackRef}>
        <motion.div
          className="tsl-rail"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -(CARD_STRIDE * (total - 1)), right: CARD_WIDTH }}
          dragElastic={0.1}
          onDragStart={() => setDragging(true)}
          onDragEnd={handleDragEnd}
          whileTap={{ cursor: 'grabbing' }}
        >
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              style={{ width: CARD_WIDTH, flexShrink: 0 }}
              onClick={() => { if (!dragging) snapTo(idx); }}
            >
              <TestimonialHCard item={item} isActive={idx === active} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Controls row ────────────────────────────────────── */}
      <div className="tsl-controls">
        {/* Prev */}
        <button
          type="button"
          className="tsl-ctrl-btn"
          onClick={() => snapTo(active - 1)}
          disabled={active === 0}
          aria-label="Previous"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        {/* Dot indicators */}
        <div className="tsl-dots">
          {testimonials.map((t, idx) => (
            <button
              key={idx}
              type="button"
              className={`tsl-dot ${idx === active ? 'tsl-dot-active' : ''}`}
              onClick={() => snapTo(idx)}
              aria-label={`Jump to ${t.author}`}
              style={idx === active ? { background: current.color, width: 24, borderColor: current.color } : {}}
            />
          ))}
        </div>

        {/* Next */}
        <button
          type="button"
          className="tsl-ctrl-btn"
          onClick={() => snapTo(active + 1)}
          disabled={active === total - 1}
          aria-label="Next"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────
   MAIN HOME PAGE COMPONENT
   ───────────────────────────────────────────────────────────────── */

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  // Parallax transforms
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Spring smoothing
  const smoothHeroY = useSpring(heroY, { stiffness: 100, damping: 30 });

  const services = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
      title: 'Precision Machining',
      description: 'State-of-the-art CNC machining with tolerances down to ±0.001". Multi-axis capability for complex geometries.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <path d="M12 12h.01" />
          <path d="M17 12h.01" />
          <path d="M7 12h.01" />
        </svg>
      ),
      title: 'Industrial Fabrication',
      description: 'Heavy structural steel fabrication, welding, and assembly for industrial infrastructure projects of any scale.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
      title: 'Engineering Design',
      description: 'Full-service mechanical and structural engineering design using advanced CAD/CAM and FEA analysis tools.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      title: 'Quality Assurance',
      description: 'ISO 9001 certified inspection processes, CMM verification, and comprehensive documentation for every project.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      ),
      title: 'Custom Solutions',
      description: 'Turnkey engineering solutions tailored to your specifications. From concept to delivery, we handle it all.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      ),
      title: 'Project Management',
      description: 'End-to-end project coordination with transparent timelines, budget tracking, and dedicated account managers.',
    },
  ];

  const featuredProjects = [
    {
      type: 'CNC / 5-AXIS',
      kicker: 'Precision Systems',
      title: 'Complex Parts, Exact Results',
      image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=85',
    },
    {
      type: 'STRUCTURAL STEEL',
      kicker: 'Fabrication',
      title: 'Built for Real-World Scale',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85',
    },
    {
      type: 'CAD / FEA',
      kicker: 'Engineering Design',
      title: 'Ideas Into Working Hardware',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85',
    },
    {
      type: 'INSPECTION LAB',
      kicker: 'Quality Assurance',
      title: 'Confidence at Every Stage',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85',
    },
    {
      type: 'TURNKEY DELIVERY',
      kicker: 'From Concept to Completion',
      title: 'One Team. One Standard.',
      image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85',
    },
  ];

  return (
    <div className="home-page" ref={containerRef}>
      {/* Scrollable Content */}
      <div className="content-layer">

        {/* ── HERO ─────────────────────────────────────────── */}
        <motion.section
          className="home-section hero-section"
          style={{ y: smoothHeroY, opacity: heroOpacity }}
        >
          <div className="hero-split">
            <motion.div
              className="hero-copy"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.span className="hero-kicker" variants={fadeUp}>OREGON ENGINEERING &amp; MANUFACTURING</motion.span>
              <motion.h1 className="hero-title-main" variants={fadeUp}>
                Engineering<br />
                <span className="hero-title-accent">That performs.</span>
              </motion.h1>

              <motion.p className="hero-subtitle-main" variants={fadeUp}>
                Over 25 years of excellence in industrial manufacturing, precision machining,
                and structural fabrication. We turn complex engineering challenges into reliable solutions.
              </motion.p>

              <motion.div className="hero-buttons" variants={fadeUp}>
                <a href="#services" className="cta-button cta-primary">
                  Our Services
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                <Link to="/careers" className="cta-button cta-secondary">
                  Join Our Team
                </Link>
              </motion.div>

              <motion.div className="hero-proof" variants={fadeUp}>
                <div><strong>25+</strong><span>Years of<br />experience</span></div>
                <div><strong>500+</strong><span>Projects<br />delivered</span></div>
                <div><strong>99.7%</strong><span>Quality<br />rate</span></div>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-visual-panel"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: 'easeOut' }}
            >
              <div className="hero-visual-frame">
                <video autoPlay muted loop playsInline poster="/hero_bg.png">
                  <source src="/hero_video.mp4" type="video/mp4" />
                </video>
                <div className="hero-visual-shade" />
                <div className="hero-visual-topline">
                  <span>OE / 01</span>
                  <span>PRECISION IN MOTION</span>
                </div>
                <div className="hero-visual-caption">
                  <span>01</span>
                  <p>Built to<br /><strong>perform.</strong></p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div className="scroll-hint" variants={fadeUp} custom={0.8}>
            <div className="scroll-mouse">
              <div className="scroll-wheel" />
            </div>
            <span>Scroll to explore</span>
          </motion.div>
        </motion.section>

        {/* ── STATS BAR ───────────────────────────────────── */}
        <section className="stats-bar">
          <div className="stats-inner">
            <StatItem number="25+" label="Years of Experience" />
            <div className="stats-divider" />
            <StatItem number="500+" label="Projects Delivered" />
            <div className="stats-divider" />
            <StatItem number="200+" label="Team Members" />
            <div className="stats-divider" />
            <StatItem number="99.7%" label="Quality Rate" />
          </div>
        </section>

        {/* ── ABOUT ────────────────────────────────────────── */}
        <motion.section
          className="home-section about-section"
          id="about"
          initial={{ opacity: 0, y: 56 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <div className="about-content">
            <motion.div
              className="glass-panel left-align"
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="panel-tag">Who We Are</span>
              <h2 className="panel-title">
                Engineering Excellence Since <span className="red-text">1998</span>
              </h2>
              <p className="panel-text">
                Oregon Engineering & Manufacturing is a full-service industrial engineering
                and precision manufacturing company. From custom CNC machining to large-scale
                structural fabrication, we deliver solutions that meet the most demanding specifications.
              </p>
              <p className="panel-text">
                Our state-of-the-art facility houses advanced multi-axis CNC centers,
                robotic welding stations, and a dedicated quality lab — all operated by a team
                of highly skilled engineers and tradespeople committed to precision.
              </p>
              <Link to="/careers" className="cta-button">Learn More →</Link>
            </motion.div>
          </div>
        </motion.section>

        {/* ── FEATURED WORK ─────────────────────────────────── */}
        <section className="featured-section">
          <div className="featured-content">
            <motion.div
              className="featured-header"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div>
                <span className="featured-eyebrow">Oregon Engineering & Manufacturing</span>
                <h2>Precision work.<br /><span>Presented beautifully.</span></h2>
              </div>
              <p>Explore the work, systems, and people behind every reliable result.</p>
            </motion.div>

            <div className="featured-grid">
              {featuredProjects.map((project, index) => (
                <FeaturedProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>

            <div className="featured-actions">
              <a href="#services" className="featured-action-primary">Explore our capabilities <span>↗</span></a>
              <Link to="/careers" className="featured-action-secondary">Meet the team</Link>
            </div>
          </div>
        </section>

        {/* ── SERVICES ─────────────────────────────────────── */}
        <motion.section
          className="home-section services-section"
          id="services"
          initial={{ opacity: 0, y: 56 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <div className="services-content">
            <motion.div
              className="services-header"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="panel-tag">What We Do</span>
              <h2 className="panel-title" style={{ textAlign: 'center' }}>
                Our <span className="red-text">Capabilities</span>
              </h2>
              <p className="services-sub">
                From precision components to complete industrial systems, we offer a comprehensive
                range of engineering and manufacturing services.
              </p>
            </motion.div>

            <div className="services-grid">
              {services.map((svc, i) => (
                <ServiceCard key={i} index={i} {...svc} />
              ))}
            </div>
          </div>
        </motion.section>

        <AnimatedTestimonials />

        {/* ── CTA ──────────────────────────────────────────── */}
        <motion.section
          className="home-section cta-section"
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="cta-glow" />
            <img src="/logo.png" alt="Oregon Engineering" className="cta-logo" />
            <h2 className="cta-title">
              Ready to Build Something <span className="red-text">Extraordinary?</span>
            </h2>
            <p className="cta-text">
              Whether you need precision parts, structural fabrication, or a full-scale engineering solution —
              our team is ready to deliver excellence.
            </p>
            <div className="cta-buttons">
              <Link to="/careers" className="cta-button cta-primary">
                View Open Positions
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <a href="mailto:info@oregonem.com" className="cta-button cta-secondary">
                Contact Us
              </a>
            </div>
          </motion.div>
        </motion.section>

        {/* ── CAREERS & OFFER VERIFICATION ───────────────────── */}
        <section className="home-careers-section" id="offer-verification">
          <div className="home-hiring-banner">
            <div>
              <h2>We Are Hiring <span>— Skilled &amp; General Opportunities</span></h2>
              <p>Join our growing team in Oregon. Explore technical roles and industrial support positions.</p>
            </div>
            <Link to="/careers" className="home-hiring-button">View Careers</Link>
          </div>

          <div className="offer-verification-section">
            <div className="offer-verification-copy">
              <span className="offer-eyebrow">Offer Letter Verification</span>
              <h2>Verify Your Employment Offer</h2>
              <p>
                Candidates can verify whether an offer letter is on file using their authorized
                registration number. For privacy and security, documents are only accessible through verified lookup.
              </p>

              <div className="offer-steps">
                <div className="offer-step">
                  <span>1</span>
                  <strong>Enter Registration Number</strong>
                  <small>Provide your assigned registration number</small>
                </div>
                <div className="offer-step">
                  <span>2</span>
                  <strong>Match Record</strong>
                  <small>System matches authorized records</small>
                </div>
                <div className="offer-step">
                  <span>3</span>
                  <strong>View Status</strong>
                  <small>See offer status and details</small>
                </div>
                <div className="offer-step">
                  <span>4</span>
                  <strong>Download Letter</strong>
                  <small>Access authorized PDF securely</small>
                </div>
              </div>
            </div>

            <div className="offer-verification-action">
              <div className="offer-document-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="13" y="7" width="22" height="34" rx="2" />
                  <path d="M19 13h10M19 18h10M19 30l4 4 7-8" />
                </svg>
              </div>
              <Link to="/offer-verification" className="offer-verify-button">
                Verify Offer Letter
              </Link>
              <p>Need to pay fees or view an invoice?</p>
              <a href="mailto:info@oregonem.com?subject=Client%20Finance%20Portal" className="client-finance-button">
                Client Finance Portal
              </a>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
