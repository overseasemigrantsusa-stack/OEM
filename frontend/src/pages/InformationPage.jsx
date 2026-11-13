import { Link } from 'react-router-dom';
import About from './About';
import Materials from './Materials';
import './InformationPage.css';
import { motion } from 'framer-motion';

const pageContent = {
  about: {
    eyebrow: 'About Oregon Engineering',
    title: 'Built on experience. Focused on what is next.',
    intro: 'Oregon Engineering & Manufacturing delivers dependable engineering, fabrication, and manufacturing solutions for demanding industrial applications.',
    sections: [
      ['What we do', 'We help industrial customers turn specifications, drawings, and practical requirements into parts, assemblies, and finished work that are ready for service.'],
      ['Engineering partnership', 'Our team reviews the details that affect manufacturability, performance, and delivery. Early questions and clear communication help prevent avoidable problems later in the project.'],
      ['Built for the shop floor', 'We combine engineering thinking with hands-on production experience. That keeps decisions grounded in the materials, equipment, tolerances, and working conditions behind each job.'],
      ['Quality in every stage', 'Accuracy is treated as part of the process, not only a final inspection step. We use review, measurement, documentation, and practical checks to keep work aligned with the requirement.'],
      ['Safety and responsibility', 'Safe work, organized operations, and respect for people are essential to dependable manufacturing. We aim to create results our customers can use with confidence.'],
      ['A partner for the long term', 'Whether the need is a one-time prototype, replacement component, or repeat production support, we focus on responsive service and consistent results over time.'],
    ],
    stats: [
      ['25+', 'Years of experience'],
      ['01', 'Accountable project partner'],
      ['04', 'Core quality priorities'],
    ],
    process: [
      ['01', 'Understand', 'We review the requirement, intended use, materials, drawings, and delivery expectations.'],
      ['02', 'Plan', 'We select a practical process and clarify the details that affect quality, timing, and cost.'],
      ['03', 'Build', 'Our engineering and production teams turn the approved direction into finished work.'],
      ['04', 'Support', 'We communicate progress, complete final checks, and stay ready for the next requirement.'],
    ],
  },
  materials: {
    eyebrow: 'Materials',
    title: 'The right material for the job.',
    intro: 'We work with a wide range of industrial materials and select the right process for the performance, finish, tolerance, and service requirements of each project.',
    materials: [
      { name: 'Acrylic', bestUses: 'Displays, glazing, covers, retail fixtures', strengths: 'Optical clarity, polishability, UV options', applications: 'Barriers, displays, machine windows', industries: ['Retail', 'Signage', 'Industrial safety'] },
      { name: 'PVC', bestUses: 'Chemical-resistant tanks, ducts, trays', strengths: 'Chemical resistance, weldability, cost-effective', applications: 'Containment, ductwork, process equipment', industries: ['Manufacturing', 'Construction', 'Processing'] },
      { name: 'HDPE', bestUses: 'Liners, chutes, wear parts, food-support surfaces', strengths: 'Impact resistance, low moisture absorption', applications: 'Material handling, liners, cutting surfaces', industries: ['Food processing', 'Logistics', 'Agriculture'] },
      { name: 'Polycarbonate', bestUses: 'Machine guards, impact glazing, covers', strengths: 'High impact strength, transparency options', applications: 'Guards, protective panels, equipment covers', industries: ['Manufacturing', 'Safety', 'Transportation'] },
      { name: 'UHMW', bestUses: 'Wear strips, guides, liners', strengths: 'Excellent wear resistance, low friction', applications: 'Conveyor components, guides, liners', industries: ['Material handling', 'Packaging', 'Logistics'] },
      { name: 'ABS', bestUses: 'Formed housings, equipment covers', strengths: 'Toughness, formability, machinability', applications: 'Covers, formed parts, equipment housings', industries: ['OEM', 'Industrial equipment'] },
      { name: 'Nylon', bestUses: 'Bearings, bushings, wear components', strengths: 'Mechanical strength, machinability', applications: 'Wear parts, spacers, mechanical components', industries: ['Manufacturing', 'OEM'] },
      { name: 'Delrin / Acetal', bestUses: 'Precision mechanical parts', strengths: 'Dimensional stability, low friction', applications: 'Gears, bushings, precision fittings', industries: ['Engineering', 'OEM', 'Technical environments'] },
      { name: 'Polypropylene', bestUses: 'Tanks, chemical trays, formed parts', strengths: 'Chemical resistance, weldability', applications: 'Containment, trays, formed components', industries: ['Processing', 'Laboratory support'] },
      { name: 'PETG', bestUses: 'Formed covers, displays, packaging support', strengths: 'Formability, impact resistance', applications: 'Covers, displays, formed panels', industries: ['Packaging', 'Retail', 'Displays'] },
      { name: 'PTFE', bestUses: 'Low-friction and chemical-resistant components', strengths: 'Chemical inertness, low friction', applications: 'Liners, spacers, specialized components', industries: ['Technical', 'Laboratory', 'Processing'] },
      { name: 'PVC Foam Board', bestUses: 'Signage, displays, lightweight panels', strengths: 'Lightweight, printable, weather-resistant options', applications: 'Signage substrates, display panels', industries: ['Signage', 'Retail', 'Construction'] },
      { name: 'Engineering Plastics', bestUses: 'High-performance industrial applications', strengths: 'Application-specific mechanical and thermal properties', applications: 'Custom industrial components', industries: ['OEM', 'Manufacturing', 'Technical'] },
      { name: 'Food-grade Plastics', bestUses: 'Food-support and sanitary environments', strengths: 'Suitable for food-contact applications when specified', applications: 'Cutting surfaces, guides, support components', industries: ['Food processing', 'Packaging'] },
    ],
  },
  industries: {
    eyebrow: 'Industries',
    title: 'Supporting the markets that keep industry moving.',
    intro: 'We serve manufacturers, builders, operators, and technical teams that need dependable plastic components, fabricated parts, and practical production support.',
    industries: [
      { name: 'Industrial Equipment & OEM', focus: 'Custom components, guards, covers, housings, and production support for equipment builders.', applications: 'Machine panels, wear parts, enclosures, fixtures' },
      { name: 'Food Processing', focus: 'Cleanable, durable, and application-appropriate plastic solutions for food-support environments.', applications: 'Cutting surfaces, guides, liners, trays' },
      { name: 'Material Handling', focus: 'Low-friction and wear-resistant components that help equipment move materials reliably.', applications: 'Conveyor guides, chutes, wear strips, rollers' },
      { name: 'Construction & Fabrication', focus: 'Practical panels, formed parts, protective components, and fabricated solutions for demanding sites.', applications: 'Barriers, covers, ductwork, site components' },
      { name: 'Transportation & Logistics', focus: 'Lightweight, durable parts that support vehicles, shipping systems, and logistics operations.', applications: 'Impact panels, spacers, liners, packaging parts' },
      { name: 'Laboratory & Technical', focus: 'Material and fabrication choices for controlled, chemical-resistant, and specialized environments.', applications: 'Chemical trays, enclosures, work surfaces' },
      { name: 'Retail, Signage & Displays', focus: 'Clean visual components and lightweight fabricated pieces for customer-facing environments.', applications: 'Displays, glazing, signs, retail fixtures' },
      { name: 'Maintenance & Replacement', focus: 'Responsive support for replacement parts, repairs, prototypes, and improvements to existing equipment.', applications: 'Replacement covers, bushings, guards, custom parts' },
    ],
  },
  capabilities: {
    eyebrow: 'Capabilities',
    title: 'From concept and drawings to finished parts.',
    intro: 'Our integrated capabilities make it easier to manage complex work with one accountable manufacturing partner.',
    sections: [
      ['Engineering and design', 'CAD/CAM development, design support, drawing review, and practical improvements for manufacturability.'],
      ['Machining and fabrication', 'CNC machining, structural fabrication, welding, assembly, and custom production for industrial requirements.'],
      ['Quality and delivery', 'Inspection, documentation, project coordination, and dependable delivery from first article through repeat work.'],
    ],
  },
};

function CardIcon({ type }) {
  const paths = {
    material: <><path d="M4 7h16v10H4z" /><path d="m4 7 4-3h8l4 3M8 11h8M8 14h5" /></>,
    chemical: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /><path d="M7 15h10" /></>,
    food: <><path d="M5 3v8M8 3v8M5 7h3M6.5 11v10M15 3v18M15 3c3 1 4 3 4 6v2h-4" /></>,
    machine: <><path d="M4 20V9l8-5 8 5v11" /><path d="M8 20v-6h8v6M3 20h18" /></>,
    transport: <><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7zM7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
    technical: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2M12 2v2M12 20v2M2 12h2M20 12h2" /></>,
    retail: <><path d="M4 9h16v11H4zM6 9V6h12v3M8 13h8M8 16h5" /></>,
    custom: <><path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" /><path d="m8 12 2 2 5-5" /></>,
  };

  return <svg className="catalog-card-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[type] || paths.material}</svg>;
}

function getMaterialIcon(name) {
  if (/food/i.test(name)) return 'food';
  if (/pvc|ptfe|polypropylene/i.test(name)) return 'chemical';
  if (/acrylic|petg|foam|polycarbonate/i.test(name)) return 'retail';
  if (/nylon|uhmw|delrin|abs/i.test(name)) return 'machine';
  return 'material';
}

function getIndustryIcon(name) {
  if (/food/i.test(name)) return 'food';
  if (/transport|logistics/i.test(name)) return 'transport';
  if (/retail|signage|display/i.test(name)) return 'retail';
  if (/laboratory|technical/i.test(name)) return 'technical';
  if (/construction|fabrication|equipment|oem/i.test(name)) return 'machine';
  if (/maintenance|replacement/i.test(name)) return 'custom';
  return 'material';
}

function DoodleIcon({ type }) {
  const doodleProps = {
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none"
  };
  
  const icons = {
    'What we do': (
      <g>
        <path d="M12 3l8 4v10l-8 4-8-4V7z" fill="rgba(244, 114, 182, 0.3)" />
        <path d="M12 3l8 4v10l-8 4-8-4V7z" {...doodleProps} />
        <path d="M12 11v10" {...doodleProps} />
        <path d="M4 7l8 4 8-4" {...doodleProps} />
        <circle cx="12" cy="11" r="2" fill="currentColor" />
        {/* Playful stars */}
        <path d="M19 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#fde047" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
    'Engineering partnership': (
      <g>
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" fill="rgba(96, 165, 250, 0.3)" />
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" {...doodleProps} />
        <circle cx="9" cy="7" r="4" fill="#a5f3fc" stroke="currentColor" strokeWidth="2" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" {...doodleProps} />
        <path d="M16 3.13a4 4 0 010 7.75" {...doodleProps} />
        <path d="M18 10l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    'Built for the shop floor': (
      <g>
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" fill="rgba(52, 211, 153, 0.3)" />
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" {...doodleProps} />
        <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
        <polyline points="21 15 16 10 5 21" {...doodleProps} />
      </g>
    ),
    'Quality in every stage': (
      <g>
        <circle cx="12" cy="12" r="10" fill="rgba(251, 191, 36, 0.3)" />
        <circle cx="12" cy="12" r="10" {...doodleProps} />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
    'Safety and responsibility': (
      <g>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(167, 139, 250, 0.3)" />
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" {...doodleProps} />
        <path d="M12 8v4" {...doodleProps} />
        <circle cx="12" cy="16" r="1" fill="currentColor" />
      </g>
    ),
    'A partner for the long term': (
      <g>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="rgba(244, 63, 94, 0.3)" />
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" {...doodleProps} />
      </g>
    ),
  };

  return (
    <div className="doodle-icon-wrapper">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {icons[type] || icons['What we do']}
      </svg>
    </div>
  );
}

function AstronautDoodle() {
  return (
    <svg viewBox="0 0 800 600" className="doodle-hero-svg" style={{ width: '100%', height: '100%', display: 'block', backgroundColor: '#f8fafc', borderRadius: '16px' }}>
      <g stroke="#0f172a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        
        {/* Background Stars / Wobbles */}
        <path d="M 100 100 L 110 130 L 140 140 L 110 150 L 100 180 L 90 150 L 60 140 L 90 130 Z" fill="#fde047" />
        <path d="M 650 80 L 655 100 L 675 105 L 655 110 L 650 130 L 645 110 L 625 105 L 645 100 Z" fill="#fde047" />
        
        {/* Planet Surface / Craters */}
        <path d="M -50 500 Q 200 350 400 450 T 850 500 L 850 650 L -50 650 Z" fill="#e2e8f0" />
        <ellipse cx="200" cy="480" rx="60" ry="20" strokeWidth="4" />
        <ellipse cx="550" cy="520" rx="80" ry="25" strokeWidth="4" />
        
        {/* Cute Rocket (left) */}
        <g transform="translate(150, 300) rotate(-20)">
          <path d="M 0 -80 Q 40 -40 30 40 L -30 40 Q -40 -40 0 -80" fill="#fbcfe8" />
          {/* Fins */}
          <path d="M -30 20 Q -60 30 -50 60 L -25 40" fill="#fbcfe8" />
          <path d="M 30 20 Q 60 30 50 60 L 25 40" fill="#fbcfe8" />
          {/* Window */}
          <circle cx="0" cy="-20" r="15" fill="#a5f3fc" />
          {/* Flame */}
          <path d="M -20 40 Q 0 80 20 40 Q 0 60 -20 40" fill="#f97316" />
        </g>
        
        {/* Astronaut Relaxing */}
        <g transform="translate(450, 320)">
          {/* Chair */}
          <path d="M -150 -50 L 0 50 L 100 -50" strokeWidth="8" />
          <path d="M -50 20 L -80 120" strokeWidth="8" />
          <path d="M 50 -10 L 80 100" strokeWidth="8" />
          
          {/* Astronaut Body */}
          <path d="M -60 -20 Q -20 80 40 40" fill="#ffffff" strokeWidth="6" />
          {/* Astronaut Head/Helmet */}
          <circle cx="50" cy="-60" r="50" fill="#ffffff" />
          <circle cx="45" cy="-60" r="35" fill="#0f172a" stroke="none" />
          {/* Astronaut Arm waving */}
          <path d="M -20 -40 Q -80 -100 -100 -80" fill="#ffffff" />
          <circle cx="-100" cy="-80" r="15" fill="#ffffff" />
          {/* Astronaut Legs */}
          <path d="M -60 -20 Q -100 -20 -100 -60" fill="#ffffff" />
          <path d="M -40 0 Q -80 0 -80 -40" fill="#ffffff" />
        </g>
        
      </g>
    </svg>
  );
}

export default function InformationPage({ page }) {
  if (page === 'about') {
    return <About />;
  }
  if (page === 'materials') {
    return <Materials />;
  }

  const content = pageContent[page];

  return (
    <main className="information-page">
      <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} 
        className="unified-hero" 
        style={{ backgroundImage: page === 'capabilities' ? "url('/capabilities-hero.jpg')" : page === 'industries' ? "url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1920&q=80')" : "url('https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1920&q=80')" }}
      >
        <div className="unified-hero-overlay" />
        <h1>{content.title}</h1>
      </motion.section>
      <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="information-body">
        <div className="information-container">
          {page === 'materials' ? (
            <div className="materials-grid">
              {content.materials.map((material) => (
                <article className="material-card" key={material.name}>
                  <div className="catalog-card-icon-wrap"><CardIcon type={getMaterialIcon(material.name)} /></div>
                  <h2>{material.name}</h2>
                  <dl>
                    <div><dt>Best Uses</dt><dd>{material.bestUses}</dd></div>
                    <div><dt>Strengths</dt><dd>{material.strengths}</dd></div>
                    <div><dt>Common Applications</dt><dd>{material.applications}</dd></div>
                  </dl>
                  <div className="material-industries">
                    <span>Industries</span>
                    <div>{material.industries.map((industry) => <em key={industry}>{industry}</em>)}</div>
                  </div>
                  <Link className="material-quote" to="/#contact">Request Quote</Link>
                </article>
              ))}
            </div>
          ) : page === 'industries' ? (
            <div className="industries-grid">
              {content.industries.map((industry, index) => (
                <article className="industry-card" key={industry.name}>
                  <div className="catalog-card-icon-wrap"><CardIcon type={getIndustryIcon(industry.name)} /></div>
                  <span className="information-card-number">{String(index + 1).padStart(2, '0')}</span>
                  <h2>{industry.name}</h2>
                  <p>{industry.focus}</p>
                  <div className="industry-applications"><strong>Typical applications</strong><span>{industry.applications}</span></div>
                </article>
              ))}
            </div>
          ) : (
            <div className="information-grid">
              {content.sections.map(([title, text], index) => (
                <article className="information-card doodle-card" key={title}>
                  {page === 'about' ? (
                    <DoodleIcon type={title} />
                  ) : (
                    <span className="information-card-number">{String(index + 1).padStart(2, '0')}</span>
                  )}
                  <h2>{title}</h2>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          )}
          {page === 'about' && (
            <>
              <div className="about-stats" aria-label="Company highlights">
                {content.stats.map(([value, label]) => (
                  <div className="about-stat" key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="about-process">
                <div className="about-section-heading">
                  <span className="information-eyebrow">HOW WE WORK</span>
                  <h2>Clear steps. Practical results.</h2>
                </div>
                <div className="about-process-list">
                  {content.process.map(([number, title, text]) => (
                    <div className="about-process-step" key={number}>
                      <span>{number}</span>
                      <div><h3>{title}</h3><p>{text}</p></div>
                    </div>
                  ))}
                </div>
              </motion.section>
              <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="about-values">
                <div>
                  <span className="information-eyebrow">OUR COMMITMENT</span>
                  <h2>Manufacturing that earns trust through the details.</h2>
                </div>
                <p>Clear project communication, flexible production support, and attention to real operating conditions guide the way we work. Every completed job should make the next conversation easier.</p>
              </motion.section>
            </>
          )}
          {page === 'materials' && (
            <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="page-feature-band materials-feature-band">
              <div>
                <span className="information-eyebrow">MATERIAL SELECTION</span>
                <h2>Performance starts with the right material.</h2>
              </div>
              <p>Material choice affects durability, weight, friction, chemical resistance, appearance, and service life. We help match the material to the job before production begins.</p>
            </motion.section>
          )}
          {page === 'industries' && (
            <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="industry-coverage-panel">
              <div className="industry-coverage-heading">
                <span className="information-eyebrow">MARKET COVERAGE</span>
                <h2>One production partner across different operating environments.</h2>
              </div>
              <div className="industry-coverage-points">
                <div><strong>01</strong><span>Custom and repeat production</span></div>
                <div><strong>02</strong><span>Components for equipment and operations</span></div>
                <div><strong>03</strong><span>Material and process guidance</span></div>
              </div>
            </motion.section>
          )}
          {page === 'capabilities' && (
            <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="capability-pathway">
              <div className="capability-pathway-heading">
                <span className="information-eyebrow">OUR WORKFLOW</span>
                <h2>Connected capability from first conversation to finished work.</h2>
              </div>
              <div className="capability-pathway-list">
                <div><span>01</span><h3>Define</h3><p>Clarify the requirement, drawing, material, quantity, and intended use.</p></div>
                <div><span>02</span><h3>Develop</h3><p>Review manufacturability and select a practical production approach.</p></div>
                <div><span>03</span><h3>Deliver</h3><p>Build, inspect, document, and prepare the result for service.</p></div>
              </div>
            </motion.section>
          )}
          <div className="information-link-row">
            <span>Need a practical manufacturing partner?</span>
            <Link to="/#contact">Contact our team <span aria-hidden="true">-&gt;</span></Link>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
