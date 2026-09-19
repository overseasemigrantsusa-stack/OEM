import { useState, useEffect, useMemo, useRef } from 'react';
import { API_BASE_URL } from '../api';
import './Careers.css';
import { motion } from 'framer-motion';

const featuredJobOpenings = [
  {
    id: 1,
    title: 'Senior Mechanical Engineer',
    department: 'Engineering',
    location: 'Oregon, USA',
    type: 'Full-Time',
    experience: '5+ Years',
    description:
      'Lead mechanical design projects for industrial manufacturing systems. Design, analyze, and improve mechanical components and assemblies for heavy-duty applications.',
    requirements: [
      'B.S. or M.S. in Mechanical Engineering',
      '5+ years in industrial/manufacturing environment',
      'Proficiency in SolidWorks or AutoCAD',
      'Experience with GD&T and tolerance analysis',
    ],
  },
  {
    id: 2,
    title: 'CNC Machinist',
    department: 'Manufacturing',
    location: 'Oregon, USA',
    type: 'Full-Time',
    experience: '3+ Years',
    description:
      'Operate and program CNC machines to produce precision parts for industrial applications. Ensure quality control and adhere to strict tolerances.',
    requirements: [
      'Certified machinist or equivalent vocational training',
      '3+ years CNC operating experience',
      'Knowledge of G-code and M-code programming',
      'Ability to read technical drawings and blueprints',
    ],
  },
  {
    id: 3,
    title: 'Quality Control Inspector',
    department: 'Quality Assurance',
    location: 'Oregon, USA',
    type: 'Full-Time',
    experience: '2+ Years',
    description:
      'Inspect manufactured parts and assemblies to ensure compliance with engineering specifications, industry standards, and customer requirements.',
    requirements: [
      'Associate degree in Manufacturing Technology or related field',
      '2+ years QC/QA experience in a manufacturing setting',
      'Proficient with CMM, calipers, and micrometers',
      'Familiarity with ISO 9001 standards',
    ],
  },
  {
    id: 4,
    title: 'Structural Fabricator / Welder',
    department: 'Fabrication',
    location: 'Oregon, USA',
    type: 'Full-Time',
    experience: '3+ Years',
    description:
      'Fabricate and weld structural steel components for large-scale industrial projects. Work from detailed drawings and specifications to deliver precision results.',
    requirements: [
      'AWS D1.1 welding certification preferred',
      '3+ years structural welding experience',
      'Ability to read and interpret blueprints',
      'Experience with MIG, TIG, and Stick welding',
    ],
  },
  {
    id: 5,
    title: 'Project Manager – Industrial Projects',
    department: 'Operations',
    location: 'Oregon, USA',
    type: 'Full-Time',
    experience: '7+ Years',
    description:
      'Oversee and coordinate engineering and manufacturing projects from inception to delivery. Manage timelines, budgets, and cross-functional teams.',
    requirements: [
      'B.S. in Engineering, Business, or related field',
      'PMP certification preferred',
      '7+ years project management in industrial sector',
      'Strong communication and leadership skills',
    ],
  },
  {
    id: 6,
    title: 'Electrical Engineer',
    department: 'Engineering',
    location: 'Oregon, USA',
    type: 'Full-Time',
    experience: '4+ Years',
    description:
      'Design, develop, and maintain electrical systems and components for manufacturing equipment and facilities, ensuring safety and efficiency.',
    requirements: [
      'B.S. in Electrical Engineering',
      '4+ years of industrial electrical design experience',
      'Experience with PLC programming (Allen-Bradley, Siemens)',
      'Knowledge of NEC codes and NFPA standards',
    ],
  },
];

const additionalPositions = [
  ['Mechanical Design Engineer', 'Engineering', 'Skilled', 'Full-Time', '3+ Years'],
  ['Manufacturing Engineer', 'Engineering', 'Skilled', 'Full-Time', '3+ Years'],
  ['Electrical Controls Engineer', 'Engineering', 'Skilled', 'Full-Time', '4+ Years'],
  ['Process Improvement Engineer', 'Engineering', 'Skilled', 'Full-Time', '3+ Years'],
  ['Automation Engineer', 'Engineering', 'Skilled', 'Contract', '4+ Years'],
  ['Junior Mechanical Engineer', 'Engineering', 'Skilled', 'Full-Time', '1+ Year'],
  ['CAD Designer', 'Engineering', 'Skilled', 'Full-Time', '2+ Years'],
  ['Project Engineer', 'Engineering', 'Skilled', 'Full-Time', '3+ Years'],
  ['CNC Programmer', 'CNC & Machining', 'Skilled', 'Full-Time', '3+ Years'],
  ['CNC Setup Technician', 'CNC & Machining', 'Skilled', 'Full-Time', '2+ Years'],
  ['CNC Operator - Day Shift', 'CNC & Machining', 'Skilled', 'Full-Time', '1+ Year'],
  ['CNC Operator - Night Shift', 'CNC & Machining', 'Skilled', 'Full-Time', '1+ Year'],
  ['Manual Machinist', 'CNC & Machining', 'Skilled', 'Full-Time', '3+ Years'],
  ['Swiss Lathe Machinist', 'CNC & Machining', 'Skilled', 'Full-Time', '3+ Years'],
  ['Machine Shop Lead', 'CNC & Machining', 'Skilled', 'Full-Time', '5+ Years'],
  ['Tool and Die Maker', 'CNC & Machining', 'Skilled', 'Full-Time', '4+ Years'],
  ['Welding Lead', 'Fabrication', 'Skilled', 'Full-Time', '5+ Years'],
  ['MIG Welder', 'Fabrication', 'Skilled', 'Full-Time', '2+ Years'],
  ['TIG Welder', 'Fabrication', 'Skilled', 'Full-Time', '2+ Years'],
  ['Structural Steel Fitter', 'Fabrication', 'Skilled', 'Full-Time', '3+ Years'],
  ['Fabrication Shop Supervisor', 'Fabrication', 'Skilled', 'Full-Time', '5+ Years'],
  ['Sheet Metal Fabricator', 'Fabrication', 'Skilled', 'Full-Time', '2+ Years'],
  ['Assembly Technician', 'Production', 'Skilled', 'Full-Time', '1+ Year'],
  ['Production Supervisor', 'Production', 'Skilled', 'Full-Time', '5+ Years'],
  ['Production Planner', 'Production', 'Skilled', 'Full-Time', '3+ Years'],
  ['Production Team Lead', 'Production', 'Skilled', 'Full-Time', '3+ Years'],
  ['Manufacturing Technician', 'Production Support', 'Skilled', 'Full-Time', '2+ Years'],
  ['Maintenance Technician', 'Maintenance', 'Skilled', 'Full-Time', '3+ Years'],
  ['Industrial Electrician', 'Maintenance', 'Skilled', 'Full-Time', '3+ Years'],
  ['Millwright', 'Maintenance', 'Skilled', 'Contract', '4+ Years'],
  ['Facilities Technician', 'Facilities', 'Skilled', 'Full-Time', '2+ Years'],
  ['Quality Engineer', 'Quality Assurance', 'Skilled', 'Full-Time', '3+ Years'],
  ['Quality Technician', 'Quality Assurance', 'Skilled', 'Full-Time', '1+ Year'],
  ['CMM Programmer', 'Quality Assurance', 'Skilled', 'Full-Time', '3+ Years'],
  ['Welding Inspector', 'Quality Assurance', 'Skilled', 'Contract', '3+ Years'],
  ['Receiving Inspector', 'Quality Support', 'Skilled', 'Full-Time', '2+ Years'],
  ['Shipping Coordinator', 'Shipping & Receiving', 'Skilled', 'Full-Time', '2+ Years'],
  ['Materials Coordinator', 'Logistics & Shipping', 'Skilled', 'Full-Time', '2+ Years'],
  ['Inventory Control Specialist', 'Warehouse', 'Skilled', 'Full-Time', '2+ Years'],
  ['Warehouse Lead', 'Warehouse', 'Skilled', 'Full-Time', '3+ Years'],
  ['Forklift Operator', 'Warehouse', 'General / Unskilled', 'Full-Time', '1+ Year'],
  ['Shipping Clerk', 'Shipping & Receiving', 'General / Unskilled', 'Full-Time', 'No Experience'],
  ['Warehouse Associate', 'Warehouse', 'General / Unskilled', 'Full-Time', 'No Experience'],
  ['Material Handler', 'Logistics & Shipping', 'General / Unskilled', 'Full-Time', 'No Experience'],
  ['Production Associate', 'Production', 'General / Unskilled', 'Full-Time', 'No Experience'],
  ['Machine Shop Helper', 'CNC & Machining', 'General / Unskilled', 'Full-Time', 'No Experience'],
  ['Fabrication Shop Helper', 'Fabrication', 'General / Unskilled', 'Full-Time', 'No Experience'],
  ['Assembly Helper', 'Production Support', 'General / Unskilled', 'Part-Time', 'No Experience'],
  ['Packaging Associate', 'Packaging', 'General / Unskilled', 'Part-Time', 'No Experience'],
  ['Packaging Line Lead', 'Packaging', 'Skilled', 'Full-Time', '2+ Years'],
  ['Safety Coordinator', 'Safety', 'Skilled', 'Full-Time', '3+ Years'],
  ['Environmental Health and Safety Specialist', 'Safety', 'Skilled', 'Full-Time', '3+ Years'],
  ['Safety Training Assistant', 'Safety', 'General / Unskilled', 'Part-Time', '1+ Year'],
  ['Estimator', 'Sales & Estimating', 'Skilled', 'Full-Time', '3+ Years'],
  ['Inside Sales Representative', 'Sales & Estimating', 'Skilled', 'Full-Time', '2+ Years'],
  ['Estimating Assistant', 'Sales & Estimating', 'General / Unskilled', 'Part-Time', '1+ Year'],
  ['Operations Coordinator', 'Operations', 'Skilled', 'Full-Time', '2+ Years'],
  ['Operations Manager', 'Operations', 'Skilled', 'Full-Time', '5+ Years'],
  ['Procurement Specialist', 'Procurement', 'Skilled', 'Full-Time', '3+ Years'],
  ['Purchasing Assistant', 'Procurement', 'General / Unskilled', 'Full-Time', '1+ Year'],
  ['Administrative Assistant', 'Administration', 'General / Unskilled', 'Part-Time', '1+ Year'],
  ['Office Coordinator', 'Administration', 'General / Unskilled', 'Full-Time', '2+ Years'],
  ['Maintenance Helper', 'Maintenance', 'General / Unskilled', 'Full-Time', 'No Experience'],
  ['Janitorial and Facilities Associate', 'Facilities', 'General / Unskilled', 'Part-Time', 'No Experience'],
].map(([title, department, category, type, experience], index) => ({
  id: index + 7,
  title,
  department,
  category,
  location: 'Oregon, USA',
  type,
  experience,
  description: `Join our ${department.toLowerCase()} team and support reliable, high-quality manufacturing operations at Oregon Engineering & Manufacturing.`,
  requirements: [
    'Commitment to safety and quality',
    'Ability to work effectively as part of a team',
    'Strong attention to detail and reliability',
  ],
}));

const jobOpenings = [
  ...featuredJobOpenings.map((job) => ({ ...job, category: 'Skilled' })),
  ...additionalPositions,
];

const positions = [
  ...jobOpenings.map((job) => job.title),
  'Other / General Application',
];

const experienceLevels = [
  'Less than 1 year',
  '1–2 years',
  '3–5 years',
  '5–10 years',
  '10+ years',
];

export default function Careers() {
  const [activeJob, setActiveJob] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    passportNumber: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    message: '',
    cv: null,
  });
  const [formState, setFormState] = useState('idle'); // idle | loading | success | error
  const [formMessage, setFormMessage] = useState('');
  const [visibleCards, setVisibleCards] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    category: 'All Categories',
    department: 'All Departments',
    employmentType: 'All Types',
  });
  const [expandedJobId, setExpandedJobId] = useState(null);
  const formRef = useRef(null);
  const cardsRef = useRef([]);

  const filteredJobOpenings = useMemo(() => {
    const searchTerm = filters.search.trim().toLowerCase();

    return jobOpenings.filter((job) => {
      const matchesSearch = !searchTerm || job.title.toLowerCase().includes(searchTerm);
      const matchesCategory = filters.category === 'All Categories' || job.category === filters.category;
      const matchesDepartment = filters.department === 'All Departments' || job.department === filters.department;
      const matchesEmploymentType = filters.employmentType === 'All Types' || job.type === filters.employmentType;

      return matchesSearch && matchesCategory && matchesDepartment && matchesEmploymentType;
    });
  }, [filters]);

  const updateFilter = (name, value) => {
    setFilters((previousFilters) => ({ ...previousFilters, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: 'All Categories',
      department: 'All Departments',
      employmentType: 'All Types',
    });
  };

  // Intersection Observer for card animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index, 10);
            setVisibleCards((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, [filteredJobOpenings]);

  const handleApplyClick = (job) => {
    setActiveJob(job);
    setFormData((prev) => ({ ...prev, position: job.title }));
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: e.target.files ? e.target.files[0] : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState('loading');
    setFormMessage('');

    try {
      const requestData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) requestData.append(key, value);
      });
      const res = await fetch(`${API_BASE_URL}/api/careers/apply`, {
        method: 'POST',
        cache: 'no-store',
        body: requestData,
      });

      const data = await res.json();

      if (res.ok && data.success === true) {
        setFormState('success');
        setFormMessage(data.message || 'Your application has been submitted successfully.');
        setFormData({
          firstName: '',
          lastName: '',
          passportNumber: '',
          email: '',
          phone: '',
          position: '',
          experience: '',
          message: '',
          cv: null,
        });
        setActiveJob(null);
      } else {
        setFormState('error');
        setFormMessage(data.message || data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setFormState('error');
      setFormMessage('Unable to connect to server. Please try again later.');
    }
  };

  return (
    <main className="careers-page">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.02 }} 
        transition={{ duration: 0.7, ease: "easeOut" }} 
        className="careers-hero"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1920&q=80')" }}
      >
        <div className="hero-bg-overlay" />
        <div className="hero-content">
          <span className="hero-eyebrow">Join Our Team</span>
          <h1 className="hero-title">
            Build Your Career at <br />
            <span className="red-text">Oregon Engineering</span>
          </h1>
          <p className="hero-subtitle">
            We're looking for talented, passionate professionals to shape the future of
            industrial engineering and precision manufacturing.
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">25+</span>
              <span className="stat-label">Years of Excellence</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-number">200+</span>
              <span className="stat-label">Team Members</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Projects Delivered</span>
            </div>
          </div>
          <a
            href="#openings"
            className="hero-cta"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('openings').scrollIntoView({ behavior: 'smooth' });
            }}
          >
            View Open Positions
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </a>
        </div>
        <div className="hero-scroll-indicator">
          <div className="scroll-dot" />
        </div>
      </motion.section>

      {/* ── WHY JOIN US ──────────────────────────────────────── */}
      <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="why-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why Oregon Engineering</span>
            <h2 className="section-title">More Than Just a Job</h2>
            <p className="section-desc">
              We invest in our people because they are the backbone of everything we build.
            </p>
          </div>
          <div className="benefits-grid">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                ),
                title: 'Career Growth',
                desc: 'Structured advancement paths, mentorship programs, and continuous learning opportunities.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
                title: 'Collaborative Culture',
                desc: 'Work alongside experienced engineers and skilled tradespeople in a team-first environment.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
                title: 'Comprehensive Benefits',
                desc: 'Health, dental, vision, 401(k) matching, paid vacation, and safety incentive bonuses.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                ),
                title: 'Work-Life Balance',
                desc: 'Flexible scheduling options and a management team that respects your personal time.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                ),
                title: 'Cutting-Edge Technology',
                desc: 'Access to state-of-the-art CNC equipment, CAD/CAM software, and modern facilities.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ),
                title: 'Meaningful Work',
                desc: 'Every project has real-world impact — from industrial infrastructure to precision components.',
              },
            ].map((benefit, i) => (
              <div key={i} className="benefit-card">
                <div className="benefit-icon">{benefit.icon}</div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-desc">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── OPEN POSITIONS ───────────────────────────────────── */}
      <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="openings-section" id="openings">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Open Positions</h2>
            <p className="section-desc">
              Search and filter current openings across skilled and general support roles.
            </p>
          </div>

          <div className="classic-openings">
            <div className="filter-box">
              <div className="filter-heading">
                <span>Search Open Positions</span>
                <button type="button" className="clear-filters-btn" onClick={clearFilters}>Clear Filters</button>
              </div>
              <div className="filter-controls">
                <div className="filter-group filter-search-group">
                  <label className="search-label" htmlFor="job-search">Job title</label>
                  <input
                    id="job-search"
                    type="text"
                    placeholder="Search by job title..."
                    className="search-input"
                    value={filters.search}
                    onChange={(event) => updateFilter('search', event.target.value)}
                  />
                </div>
                <div className="filter-group">
                  <label>Category</label>
                  <select value={filters.category} onChange={(event) => updateFilter('category', event.target.value)}>
                    <option>All Categories</option>
                    <option>Skilled</option>
                    <option>General / Unskilled</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label>Department</label>
                  <select value={filters.department} onChange={(event) => updateFilter('department', event.target.value)}>
                    <option>All Departments</option>
                    <option>Administration</option>
                    <option>CNC &amp; Machining</option>
                    <option>Engineering</option>
                    <option>Fabrication</option>
                    <option>Facilities</option>
                    <option>Logistics &amp; Shipping</option>
                    <option>Maintenance</option>
                    <option>Operations</option>
                    <option>Packaging</option>
                    <option>Procurement</option>
                    <option>Production</option>
                    <option>Production Support</option>
                    <option>Quality Assurance</option>
                    <option>Quality Support</option>
                    <option>Safety</option>
                    <option>Sales &amp; Estimating</option>
                    <option>Shipping &amp; Receiving</option>
                    <option>Warehouse</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label>Employment Type</label>
                  <select value={filters.employmentType} onChange={(event) => updateFilter('employmentType', event.target.value)}>
                    <option>All Types</option>
                    <option>Contract</option>
                    <option value="Full-Time">Full-time</option>
                    <option value="Part-Time">Part-time</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="jobs-results">
              <div className="results-toolbar">
                <div>
                  <span className="results-kicker">Available positions</span>
                  <p className="showing-results">Showing {filteredJobOpenings.length} of {jobOpenings.length} positions</p>
                </div>
                <span className="results-total">Select a position to view details</span>
              </div>

              <div className="jobs-list classic-jobs-list">
                {filteredJobOpenings.map((job, i) => {
                  const isExpanded = expandedJobId === job.id;
                  return (
                    <article
                      key={job.id}
                      className={`job-list-card ${isExpanded ? 'job-list-card--expanded' : ''} ${visibleCards.includes(job.id) ? 'visible' : ''}`}
                      ref={(el) => (cardsRef.current[i] = el)}
                      data-index={job.id}
                    >
                      <button type="button" className="job-row-trigger" onClick={() => setExpandedJobId(isExpanded ? null : job.id)}>
                        <span className="job-row-number">{String(i + 1).padStart(2, '0')}</span>
                        <span className="job-row-title">{job.title}</span>
                        <span className="job-row-department">{job.department}</span>
                        <span className="job-row-type">{job.type}</span>
                        <span className="job-row-toggle" aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                      </button>
                      {isExpanded && (
                        <div className="job-row-details">
                          <span className="job-list-badge">{job.category}</span>
                          <p>{job.description}</p>
                          <ul>{job.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}</ul>
                          <button className="btn-primary" onClick={() => handleApplyClick(job)}>Apply for this role <span aria-hidden="true">→</span></button>
                        </div>
                      )}
                    </article>
                  );
                })}
                {filteredJobOpenings.length === 0 && <p className="no-results-message">No positions match your selected filters.</p>}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── APPLICATION FORM ─────────────────────────────────── */}
      <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="form-section" id="apply-form" ref={formRef}>
        <div className="container">
          <div className="form-wrapper">
            <div className="form-left">
              <span className="section-tag">Apply Today</span>
              <h2 className="form-heading">
                {activeJob ? (
                  <>
                    Applying for <br />
                    <span className="red-text">{activeJob.title}</span>
                  </>
                ) : (
                  <>
                    Ready to <span className="red-text">Get Started?</span>
                  </>
                )}
              </h2>
              <p className="form-subtext">
                Fill out the form and our HR team will review your application and get back to you
                within 3–5 business days.
              </p>
              <div className="form-info-list">
                <div className="form-info-item">
                  <div className="info-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.37 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="info-label">HR Department</p>
                    <p className="info-value">+1 (503) 555-0192</p>
                  </div>
                </div>
                <div className="form-info-item">
                  <div className="info-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <p className="info-label">Email Us</p>
                    <p className="info-value">careers@oregonem.com</p>
                  </div>
                </div>
                <div className="form-info-item">
                  <div className="info-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <p className="info-label">Response Time</p>
                    <p className="info-value">3–5 Business Days</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-right">
              {formState === 'success' ? (
                <div className="success-state" role="status" aria-live="polite">
                  <div className="success-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h3>Application Submitted!</h3>
                  <p>
                    Your application has been submitted successfully.<br />
                    Please Email Our HR TEAM at careers@oregonem.com
                  </p>
                  <button
                    className="apply-btn"
                    onClick={() => {
                      setFormState('idle');
                      setFormMessage('');
                    }}
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form className="application-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="firstName">First Name *</label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        placeholder="Enter your first name"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        autoComplete="given-name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName">Last Name *</label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        placeholder="Enter your last name"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        autoComplete="family-name"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john.doe@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+1 (503) 000-0000"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="position">Position Applied For *</label>
                      <select
                        id="position"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a position</option>
                        {positions.map((pos) => (
                          <option key={pos} value={pos}>
                            {pos}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="experience">Years of Experience *</label>
                      <select
                        id="experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select experience level</option>
                        {experienceLevels.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="passportNumber">Passport Number *</label>
                    <input
                      id="passportNumber"
                      name="passportNumber"
                      type="text"
                      placeholder="Enter passport number"
                      value={formData.passportNumber}
                      onChange={handleChange}
                      required
                      autoComplete="off"
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="message">Cover Letter / Additional Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      placeholder="Tell us about yourself, your relevant experience, and why you want to join Oregon Engineering & Manufacturing..."
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="cv">CV / Resume (PDF or Word, max 5MB) *</label>
                    <input id="cv" name="cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={handleChange} required />
                  </div>

                  {formState === 'error' && (
                    <div className="form-error-msg">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      {formMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={formState === 'loading'}
                    id="submit-application-btn"
                  >
                    {formState === 'loading' ? (
                      <>
                        <span className="spinner" />
                        Submitting…
                      </>
                    ) : (
                      <>
                        Submit Application
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── FOOTER CTA ───────────────────────────────────────── */}
      <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="careers-footer-cta">
        <div className="container">
          <div className="footer-cta-inner">
            <div className="footer-cta-logo">
              <img src="/logo.png" alt="Oregon Engineering & Manufacturing" />
            </div>
            <div className="footer-cta-text">
              <h3>Don't see the right role?</h3>
              <p>
                We're always on the lookout for exceptional talent. Send us your resume and we'll
                keep you in mind for future openings.
              </p>
            </div>
            <a
              href="#apply-form"
              className="footer-cta-btn"
              onClick={(e) => {
                e.preventDefault();
                formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              Send Your Resume
            </a>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
