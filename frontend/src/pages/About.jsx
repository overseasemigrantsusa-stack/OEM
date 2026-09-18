import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import './About.css';

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: custom, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (custom = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, delay: custom, ease: 'easeOut' },
  }),
};

// Capabilities showcase data with copyright-free industrial images
const capabilityTabs = [
  {
    id: 'cnc-machining',
    title: 'CNC Machining & Routing',
    subtitle: 'High-speed 3-axis and 5-axis precision machining',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1000&q=85',
    description:
      'Our multi-axis CNC routing and milling centers are calibrated specifically for engineering plastics and non-ferrous metals, holding tolerances down to ±0.001" without thermal deformation.',
    features: [
      'High-speed vacuum bed routing for large sheets up to 60" x 144"',
      'Complex 3D contouring, pocketing, threading & countersinking',
      'Specialized tooling geometries for burr-free chip evacuation in polymers',
      'First-article verification with digital CMM & optical comparators',
    ],
    materials: 'Delrin (Acetal), UHMW, HDPE, Nylon, PEEK, PTFE, PVC',
  },
  {
    id: 'acrylic-fabrication',
    title: 'Acrylic Fabrication',
    subtitle: 'Museum-grade optical clarity & precision bonding',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=85',
    description:
      'We craft architectural displays, machine safety enclosures, laboratory glove boxes, and optical covers using precision diamond-edge polishing, flame polishing, and capillary solvent bonding.',
    features: [
      'Optically clear, bubble-free solvent and UV-cured cement joints',
      'CNC diamond edge polishing for pristine glass-like finish',
      'Heat strip bending up to 1/2" acrylic sheet thickness',
      'Custom laser engraving, beveling, and cleanroom-ready finishes',
    ],
    materials: 'Cast Acrylic (Plexiglas), Extruded Acrylic, Polycarbonate, PETG',
  },
  {
    id: 'plastic-welding',
    title: 'Plastic Welding & Assembly',
    subtitle: 'Certified structural plastic tank & duct fabrication',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=85',
    description:
      'Our certified plastic fabricators utilize hot gas, extrusion, and butt-fusion welding to manufacture heavy-duty chemical containment tanks, ventilation ductwork, and fluid handling systems.',
    features: [
      'DVS-standard compliant hot-gas and extrusion welding procedures',
      'Spark testing and hydrostatic leak testing on containment vessels',
      'Structural gusset reinforcement and flange machining',
      'Full compatibility with highly corrosive acids and aggressive solvents',
    ],
    materials: 'Polypropylene (PP), PVC, CPVC, HDPE, PVDF, Fluoropolymers',
  },
  {
    id: 'thermoforming',
    title: 'Thermoforming & Drape Forming',
    subtitle: 'Custom formed equipment enclosures and protective covers',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85',
    description:
      'Heavy-gauge vacuum forming and drape forming of industrial plastic covers, machine guards, vehicle panels, and aerospace interior components with rapid aluminum and tooling-board tooling.',
    features: [
      'Deep-draw capabilities with precise temperature-zone control',
      'Cost-effective tooling options for prototypes and mid-volume production',
      'Integrated 5-axis CNC perimeter trimming and hole cutting',
      'Textures, UV-resistant finishes, and custom color matching',
    ],
    materials: 'ABS, Kydex, Polycarbonate, High-Impact Polystyrene (HIPS), PETG',
  },
];

// Core Pillars
const pillars = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: 'Sub-Micron Precision',
    description:
      'We treat plastic as an engineered structural material. Specialized thermal management and razor-sharp tooling deliver ±0.001" tolerances on critical dimensions.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    title: 'Rigorous Quality Assurance',
    description:
      'Every production batch is backed by documented first-article inspections, calibrated CMM dimensional verification, and complete material traceability.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5M12 2L2 7l10 5 10-5-10-5z" />
      </svg>
    ),
    title: 'Deep Material Science',
    description:
      'Decades of polymer expertise allow us to advise on coefficient of thermal expansion, chemical resistance, wear ratings, and FDA compliance before cutting begins.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Rapid DFM & Lead Times',
    description:
      'Our engineers provide complimentary Design for Manufacturability (DFM) reviews within 24 hours to streamline machining time and eliminate avoidable tooling costs.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Single-Point Accountability',
    description:
      'From CAD model analysis to raw material procurement, machining, solvent bonding, finishing, and packaging—you work with a dedicated technical project manager.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M4.5 16.5c-1.5 1.26-2 3-2 4.5 2 0 3.5-.5 4.5-2 1-1.5 2-4.5 2-6.5-2 0-3.5.5-4.5 4z" />
        <path d="M12 15l-3-3m0 0l3-3m-3 3h12" />
        <circle cx="18" cy="6" r="3" />
      </svg>
    ),
    title: 'Sustainable Manufacturing',
    description:
      'We run a closed-loop swarf and scrap recovery program, recycling 100% of clean polymer cutoffs back into secondary industrial sheet extrusions.',
  },
];

// Production Workflow
const workflowSteps = [
  {
    num: '01',
    title: 'CAD Analysis & DFM Review',
    desc: 'We review your 3D CAD models (STEP, IGES, DXF) and engineering drawings to assess wall thicknesses, internal radiuses, and tool access, recommending optimizations that reduce unit costs.',
  },
  {
    num: '02',
    title: 'Material Sourcing & CAM Simulation',
    desc: 'Prime, certified industrial-grade sheet or rod stock is staged with lot certs. Advanced CAM programmers simulate 5-axis toolpaths with thermal compensation algorithms.',
  },
  {
    num: '03',
    title: 'Precision CNC Machining & Fabrication',
    desc: 'High-speed multi-axis routing, laser trimming, hot gas extrusion welding, or drape forming are executed by certified machinists under climate-controlled conditions.',
  },
  {
    num: '04',
    title: 'Metrology QA & Secure Dispatch',
    desc: 'Digital CMM dimensional checks, optical verification, surface finish validation, and custom protective foam packaging ensure your parts arrive defect-free and ready for service.',
  },
];

// Frequently Asked Questions
const faqs = [
  {
    q: 'What types of materials does Oregon Engineering & Manufacturing specialize in?',
    a: 'We specialize in all high-performance engineering plastics including Delrin (Acetal), UHMW-PE, HDPE, Nylon, PEEK, PTFE (Teflon), Polycarbonate (Lexan), Cast & Extruded Acrylic (Plexiglas), PVC, CPVC, Polypropylene, and PETG, alongside complementary non-ferrous aluminum fittings.',
  },
  {
    q: 'What machining tolerances can you consistently achieve?',
    a: 'Depending on the thermal characteristics and mechanical stability of the chosen material, we routinely hold tolerances of ±0.001" to ±0.002" on precision CNC machined components, and ±0.005" to ±0.010" on large-format vacuum-routed sheets.',
  },
  {
    q: 'Do you provide Design for Manufacturability (DFM) advice?',
    a: 'Yes. Our senior engineering team conducts a thorough DFM review with every quote. We help you choose the most cost-effective material, optimize pocket depths to minimize tooling wear, and refine corner radii to ensure fast, burr-free cycle times.',
  },
  {
    q: 'Can you handle both single-piece prototypes and high-volume production?',
    a: 'Absolutely. We regularly produce single-unit engineering prototypes, pilot production runs of 50–500 units, and repetitive OEM inventory runs of tens of thousands of components with scheduled blanket order releases.',
  },
  {
    q: 'What quality certifications and documentation do you provide?',
    a: 'We operate under ISO 9001:2015 aligned quality management principles. On request, we provide Certificate of Conformance (C of C), raw material mill test reports, First Article Inspection (FAI) reports, and dimensional inspection sheets.',
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState(capabilityTabs[0].id);
  const [openFaq, setOpenFaq] = useState(0);

  const currentTab = capabilityTabs.find((t) => t.id === activeTab) || capabilityTabs[0];

  return (
    <div className="about-page">
      {/* ── 1. HERO SECTION ────────────────────────────────────────────── */}
      <section 
        className="unified-hero" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1920&q=80')" }}
      >
        <div className="unified-hero-overlay" />
        <h1>About Us</h1>
      </section>
      <section className="about-hero">
        <div className="about-hero-bg-glow" />
        <div className="about-hero-grid-pattern" />

        <div className="about-container about-hero-container">
          <motion.div
            className="about-hero-content"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div className="about-status-badge" variants={fadeUp}>
              <span className="about-status-dot" />
              <span>PRECISION ENGINEERING &amp; MANUFACTURING</span>
            </motion.div>

            <motion.h1 className="about-hero-title" variants={fadeUp} custom={0.1}>
              Built on Precision. <br />
              <span className="text-gradient">Engineered for Scale.</span>
            </motion.h1>

            <motion.p className="about-hero-description" variants={fadeUp} custom={0.2}>
              Oregon Engineering &amp; Manufacturing delivers high-tolerance CNC machining, custom
              engineering plastics fabrication, and complex industrial assemblies for the most demanding
              industrial, aerospace, semiconductor, and food-processing applications.
            </motion.p>

            <motion.div className="about-hero-actions" variants={fadeUp} custom={0.3}>
              <Link to="/#contact" className="about-btn-primary">
                <span>Request an Engineering Quote</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <a href="#capabilities-section" className="about-btn-secondary">
                <span>Explore Capabilities</span>
              </a>
            </motion.div>

            <motion.div className="about-trust-badges" variants={fadeUp} custom={0.4}>
              <div className="about-trust-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 12 2 2 4-4" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span>ISO 9001:2015 Compliant</span>
              </div>
              <div className="about-trust-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 12 2 2 4-4" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span>±0.001" Tolerance Standard</span>
              </div>
              <div className="about-trust-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 12 2 2 4-4" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span>100% Traceable US Stock</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Visual Card with floating telemetry */}
          <motion.div
            className="about-hero-visual"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="about-hero-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=85"
                alt="Oregon Engineering & Manufacturing CNC Facility"
                className="about-hero-img"
              />
              <div className="about-hero-img-overlay" />
            </div>

            {/* Floating Telemetry 1 */}
            <motion.div
              className="about-float-badge float-top-right"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            >
              <div className="float-badge-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div>
                <strong>±0.0005"</strong>
                <span>Metrology Repeatability</span>
              </div>
            </motion.div>

            {/* Floating Telemetry 2 */}
            <motion.div
              className="about-float-badge float-bottom-left"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.5 }}
            >
              <div className="float-badge-icon red-accent">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div>
                <strong>25+ Years</strong>
                <span>Industrial Craftsmanship</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. IMPACT STATS BAR ────────────────────────────────────────── */}
      <section className="about-stats-bar">
        <div className="about-container">
          <motion.div
            className="about-stats-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
          >
            <motion.div className="about-stat-box" variants={scaleIn}>
              <span className="stat-number">25+</span>
              <span className="stat-label">Years of Manufacturing Heritage</span>
              <span className="stat-sub">Pacific Northwest roots</span>
            </motion.div>

            <motion.div className="about-stat-box" variants={scaleIn} custom={0.1}>
              <span className="stat-number">15,000+</span>
              <span className="stat-label">Precision Components Fabricated</span>
              <span className="stat-sub">Across 9 core industries</span>
            </motion.div>

            <motion.div className="about-stat-box" variants={scaleIn} custom={0.2}>
              <span className="stat-number">99.8%</span>
              <span className="stat-label">First-Time Quality Pass Rate</span>
              <span className="stat-sub">Strict CMM metrology</span>
            </motion.div>

            <motion.div className="about-stat-box" variants={scaleIn} custom={0.3}>
              <span className="stat-number">24 Hrs</span>
              <span className="stat-label">DFM Engineering Turnaround</span>
              <span className="stat-sub">Direct CAD file analysis</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 3. STORY & MISSION ─────────────────────────────────────────── */}
      <section className="about-story-section">
        <div className="about-container">
          <div className="about-story-layout">
            <motion.div
              className="about-story-text"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
            >
              <div className="section-eyebrow">
                <span className="eyebrow-line" />
                <span>OUR STORY &amp; ETHOS</span>
              </div>
              <h2 className="section-title">
                Forged on the Shop Floor. <br />
                Engineered for Modern Industry.
              </h2>
              <p className="story-lead">
                Oregon Engineering &amp; Manufacturing was founded on a simple conviction:
                manufacturing excellence is not merely an inspection checkpoint—it must be built into
                every cut, every toolpath, and every joint from day one.
              </p>
              <p className="story-body">
                What began as a dedicated precision machining and routing shop has grown into an
                integrated facility serving leaders in semiconductor equipment, aerospace, chemical
                processing, food packaging, and specialized OEM machinery.
              </p>
              <p className="story-body">
                We combine deep technical engineering (CAD/CAM/FEA modeling) with hands-on shop-floor
                mastery. By understanding the unique thermal, mechanical, and chemical properties of
                advanced engineering plastics and metals, we eliminate the costly trial-and-error
                common with generalist machine shops.
              </p>

              <div className="about-quote-card">
                <div className="quote-mark">“</div>
                <p className="quote-text">
                  Our customers do not just buy machined parts; they rely on us to ensure their critical
                  equipment performs without failure under extreme operating environments.
                </p>
                <div className="quote-author">
                  <strong>Engineering &amp; Operations Leadership</strong>
                  <span>Oregon Engineering &amp; Manufacturing</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="about-story-visual"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7 }}
            >
              <div className="story-image-card">
                <img
                  src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=85"
                  alt="OEM Engineers inspecting precision parts"
                />
                <div className="story-card-kicker">
                  <div className="kicker-pulse" />
                  <div>
                    <strong>Continuous Shop-Floor Innovation</strong>
                    <span>Portland &amp; Oregon Regional Facility</span>
                  </div>
                </div>
              </div>

              <div className="story-metrics-card">
                <div className="metric-chip">
                  <span className="chip-label">TOLERANCE VERIFICATION</span>
                  <span className="chip-value">ISO 9001 Standards</span>
                </div>
                <div className="metric-chip">
                  <span className="chip-label">MATERIAL PURITY</span>
                  <span className="chip-value">100% Lot Traceability</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 4. CORE PILLARS & OPERATIONAL VALUES ───────────────────────── */}
      <section className="about-pillars-section">
        <div className="about-container">
          <div className="pillars-header">
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span>CORE VALUES</span>
            </div>
            <h2 className="section-title">The Principles Behind Every Finished Part</h2>
            <p className="section-subtitle">
              Every drawing that enters our shop and every crate that leaves our loading dock is
              governed by six foundational standards.
            </p>
          </div>

          <motion.div
            className="pillars-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={staggerContainer}
          >
            {pillars.map((pillar, idx) => (
              <motion.div
                className="pillar-card"
                key={pillar.title}
                variants={fadeUp}
                custom={idx * 0.08}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
              >
                <div className="pillar-icon-box">{pillar.icon}</div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.description}</p>
                <div className="pillar-corner-accent" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 5. INTERACTIVE CAPABILITY SHOWCASE ─────────────────────────── */}
      <section className="about-capabilities-showcase" id="capabilities-section">
        <div className="about-container">
          <div className="capabilities-header">
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span>FACILITY &amp; TECHNICAL COMPETENCIES</span>
            </div>
            <h2 className="section-title">Engineered Capabilities in Action</h2>
            <p className="section-subtitle">
              Click through our specialized manufacturing divisions to explore technical specifications,
              supported materials, and precision tooling.
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="capability-tabs">
            {capabilityTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`capability-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span>{tab.title}</span>
                {activeTab === tab.id && (
                  <motion.div
                    className="tab-indicator"
                    layoutId="activeTabIndicator"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              className="capability-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <div className="capability-panel-image-wrap">
                <img src={currentTab.image} alt={currentTab.title} />
                <div className="capability-image-badge">
                  <span>{currentTab.subtitle}</span>
                </div>
              </div>

              <div className="capability-panel-info">
                <h3>{currentTab.title}</h3>
                <p className="capability-lead">{currentTab.description}</p>

                <div className="capability-features">
                  <h4>Key Technical Capabilities:</h4>
                  <ul>
                    {currentTab.features.map((feature, i) => (
                      <li key={i}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="capability-materials-box">
                  <strong>Common Materials:</strong>
                  <span>{currentTab.materials}</span>
                </div>

                <div className="capability-panel-actions">
                  <Link to="/#contact" className="about-btn-primary">
                    <span>Discuss Your Project</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link to="/materials" className="capability-link-secondary">
                    <span>View All Materials</span> &rarr;
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── 6. PRODUCTION WORKFLOW TIMELINE ───────────────────────────── */}
      <section className="about-workflow-section">
        <div className="about-container">
          <div className="workflow-header">
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span>THE OEM PROCESS</span>
            </div>
            <h2 className="section-title">From Concept to Service-Ready Parts</h2>
            <p className="section-subtitle">
              A systematic 4-phase quality framework that ensures on-time delivery, accurate tolerances,
              and seamless communication throughout your production run.
            </p>
          </div>

          <div className="workflow-grid">
            {workflowSteps.map((step, idx) => (
              <motion.div
                className="workflow-card"
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
              >
                <div className="workflow-step-num">{step.num}</div>
                <div className="workflow-step-line" />
                <h3 className="workflow-step-title">{step.title}</h3>
                <p className="workflow-step-desc">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. QUALITY CERTIFICATIONS & STANDARDS ──────────────────────── */}
      <section className="about-certifications-section">
        <div className="about-container">
          <div className="certifications-box">
            <div className="certifications-intro">
              <span className="section-eyebrow">QUALITY ASSURANCE</span>
              <h2>Certified Standards. Zero Compromise.</h2>
              <p>
                Our quality control protocol incorporates calibrated coordinate measuring machines
                (CMM), optical laser micrometers, and documented lot traceability to satisfy stringent
                aerospace, defense, and pharmaceutical criteria.
              </p>
            </div>

            <div className="cert-badges-grid">
              <div className="cert-badge-card">
                <div className="cert-badge-seal">ISO</div>
                <div>
                  <strong>ISO 9001:2015</strong>
                  <span>Quality Management Standard</span>
                </div>
              </div>

              <div className="cert-badge-card">
                <div className="cert-badge-seal">FDA</div>
                <div>
                  <strong>FDA Food-Grade</strong>
                  <span>Sanitary Contact Certified Polymers</span>
                </div>
              </div>

              <div className="cert-badge-card">
                <div className="cert-badge-seal">DVS</div>
                <div>
                  <strong>DVS 2212 Standard</strong>
                  <span>Industrial Plastic Welding Guidelines</span>
                </div>
              </div>

              <div className="cert-badge-card">
                <div className="cert-badge-seal">USA</div>
                <div>
                  <strong>100% US Sourced Stock</strong>
                  <span>Full Mill Test Certifications</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. ENGINEERING FAQ ACCORDION ───────────────────────────────── */}
      <section className="about-faq-section">
        <div className="about-container">
          <div className="faq-header">
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span>FREQUENT QUESTIONS</span>
            </div>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Clear answers to technical inquiries regarding tolerances, materials, CAD file submission,
              and turnaround schedules.
            </p>
          </div>

          <div className="faq-accordion-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div className={`faq-item ${isOpen ? 'open' : ''}`} key={index}>
                  <button
                    type="button"
                    className="faq-question-btn"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <div className="faq-toggle-icon">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className={isOpen ? 'rotated' : ''}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        className="faq-answer-content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p>{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 9. CLOSING CALL TO ACTION ─────────────────────────────────── */}
      <section className="about-cta-section">
        <div className="about-container">
          <div className="about-cta-card">
            <div className="about-cta-glow" />
            <div className="about-cta-content">
              <span className="cta-kicker">COMMENCE YOUR PROJECT</span>
              <h2 className="cta-title">
                Ready to Discuss Your Manufacturing Specifications?
              </h2>
              <p className="cta-desc">
                Send us your CAD models, STEP files, or dimensional drawings. Our senior engineering
                team will review your requirements and provide a comprehensive DFM assessment and formal
                quote within 24 hours.
              </p>
              <div className="cta-actions">
                <Link to="/#contact" className="about-btn-primary cta-btn-large">
                  <span>Submit RFQ &amp; Drawings</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <a href="mailto:info@oregonem.com" className="cta-secondary-link">
                  <span>Direct Engineering Email: info@oregonem.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
