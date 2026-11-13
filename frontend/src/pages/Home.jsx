import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, animate } from 'framer-motion';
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
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    const match = String(number).match(/^([\d.]+)(.*)$/);
    const targetValue = match ? parseFloat(match[1]) : 0;
    const suffix = match ? match[2] : '';
    const isFloat = String(number).includes('.');

    if (isInView && nodeRef.current) {
      const controls = animate(0, targetValue, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (value) => {
          if (nodeRef.current) {
            nodeRef.current.textContent = (isFloat ? value.toFixed(1) : Math.round(value)) + suffix;
          }
        }
      });
      return () => controls.stop();
    }
  }, [isInView, number]);

  return (
    <motion.div
      className="stat-block"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <span className="stat-num" ref={nodeRef}>0</span>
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
   TESTIMONIALS — SCATTERED IMAGES LAYOUT
   ───────────────────────────────────────────────────────────────── */

const TESTIMONIALS = [
  { quote: "Oregon Engineering delivered 1,200 PEEK bracket assemblies with zero rejects.", author: "Marcus Vance", company: "AeroTech Defense", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" },
  { quote: "Polymer machining and extrusion welding expertise that is unmatched.", author: "Dr. Elena Rostova", company: "Pacific Semi", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=400&q=80" },
  { quote: "Emergency shutdown — OEM had parts on our floor in 36 hours. Extremely rare.", author: "David Chen", company: "Cascade Food", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=400&q=80" },
  { quote: "Their DFM feedback cut 18% from our tooling costs. Arrived ready with zero rework.", author: "Sarah Jenkins", company: "Apex Robotics", image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=400&q=80" },
  { quote: "7 years, 15,000+ units, zero delivery failures. A true extension of our team.", author: "Robert Keller", company: "NW Precision", image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=400&q=80" },
  { quote: "Museum-grade optical clarity — full helium leak-test verification passed first time.", author: "Michael Thorne", company: "BioPharm Labs", image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=400&q=80" },
];

const BASE_POSITIONS = [
  { left: "10%", top: "10%", rotate: -12, zIndex: 1 },
  { left: "75%", top: "12%", rotate: 15, zIndex: 2 },
  { left: "5%",  top: "65%", rotate: 8, zIndex: 3 },
  { left: "75%", top: "65%", rotate: -10, zIndex: 1 },
  { left: "30%", top: "80%", rotate: -5, zIndex: 2 },
  { left: "60%", top: "15%", rotate: 5, zIndex: 3 },
];

function Testimonials() {
  const [positions, setPositions] = useState(BASE_POSITIONS);

  useEffect(() => {
    const id = setInterval(() => {
      setPositions((prev) => {
        const newPos = [...prev];
        // Fisher-Yates shuffle for positions
        for (let i = newPos.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [newPos[i], newPos[j]] = [newPos[j], newPos[i]];
        }
        return newPos;
      });
    }, 3500); // Shuffles every 3.5 seconds
    return () => clearInterval(id);
  }, []);

  return (
    <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="scatter-section" id="testimonials">
      <div className="scatter-container">
        
        {/* Central Text */}
        <div className="scatter-center-text">
          <h2>Precision<br />shuffles through<br /><span className="red-text">every project</span><br />in an endless deck.</h2>
          <p>Real results from the teams that depend on us.</p>
        </div>

        {/* Scattered Cards */}
        {TESTIMONIALS.map((t, idx) => {
          const pos = positions[idx];
          return (
            <motion.div
              key={idx}
              className="scatter-card"
              initial={false}
              animate={{
                left: pos.left,
                top: pos.top,
                rotate: pos.rotate,
                zIndex: pos.zIndex
              }}
              transition={{
                duration: 1.4,
                ease: [0.16, 1, 0.3, 1] // Custom snappy spring-like ease
              }}
            >
              <div className="scatter-img-wrap">
                <img src={t.image} alt={t.company} />
              </div>
              <div className="scatter-content">
                <p>"{t.quote}"</p>
                <strong>- {t.author}</strong>
              </div>
            </motion.div>
          );
        })}

      </div>
    </motion.section>
  );
}

/* ─────────────────────────────────────────────────────────────────
   MAIN HOME PAGE COMPONENT
   ───────────────────────────────────────────────────────────────── */

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();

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
        <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="stats-bar">
          <div className="stats-inner">
            <StatItem number="25+" label="Years of Experience" />
            <div className="stats-divider" />
            <StatItem number="500+" label="Projects Delivered" />
            <div className="stats-divider" />
            <StatItem number="200+" label="Team Members" />
            <div className="stats-divider" />
            <StatItem number="99.7%" label="Quality Rate" />
          </div>
        </motion.section>

        {/* ── REDESIGNED ABOUT ────────────────────────────────────────── */}
        <motion.section
          className="home-section about-section"
          id="about"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-container">
            {/* Background Accent */}
            <div className="about-bg-accent" aria-hidden="true">1998</div>

            {/* Left Image Side */}
            <motion.div 
              className="about-visual"
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="about-visual-inner">
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" 
                  alt="Oregon Engineering Facility" 
                />
                <div className="about-visual-overlay"></div>
              </div>
            </motion.div>

            {/* Right Content Side */}
            <motion.div 
              className="about-text-card"
              initial={{ opacity: 0, x: 60, y: 30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="about-kicker">Who We Are</span>
              <h2 className="about-title">
                Engineering <br/> Excellence <span className="red-text">Since 1998</span>
              </h2>
              <div className="about-divider"></div>
              <p className="about-desc">
                Oregon Engineering & Manufacturing is a full-service industrial engineering
                and precision manufacturing company. From custom CNC machining to large-scale
                structural fabrication, we deliver solutions that meet the most demanding specifications.
              </p>
              <p className="about-desc">
                Our state-of-the-art facility houses advanced multi-axis CNC centers,
                robotic welding stations, and a dedicated quality lab — all operated by a team
                of highly skilled engineers and tradespeople committed to precision.
              </p>
              
              <div className="about-action">
                <Link to="/careers" className="cta-button cta-primary">
                  Learn More
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* ── FEATURED WORK ─────────────────────────────────── */}
        <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="featured-section">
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
        </motion.section>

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

        <Testimonials />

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
              <a href="mailto:hr@oregonengineeringmanufacturing.com" className="cta-button cta-secondary">
                Contact Us
              </a>
            </div>
          </motion.div>
        </motion.section>

        {/* ── CAREERS & OFFER VERIFICATION ───────────────────── */}
        <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="home-careers-section" id="offer-verification">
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
              <a href="mailto:hr@oregonengineeringmanufacturing.com?subject=Client%20Finance%20Portal" className="client-finance-button">
                Client Finance Portal
              </a>
            </div>
          </div>
        </motion.section>

      </div>
    </div>
  );
}
