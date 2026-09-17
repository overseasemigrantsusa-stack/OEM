import { Link } from 'react-router-dom';
import './InformationPage.css';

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

export default function InformationPage({ page }) {
  const content = pageContent[page];

  return (
    <main className="information-page">
      <section className="information-hero">
        <div className="information-container">
          <p className="information-eyebrow">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p className="information-intro">{content.intro}</p>
          {page === 'about' && (
            <div className="about-visual" aria-label="Industrial manufacturing overview">
              <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=85" alt="Industrial manufacturing equipment" />
              <div className="about-visual-overlay">
                <span className="about-orbit about-orbit--one" />
                <span className="about-orbit about-orbit--two" />
                <div className="about-icon about-icon--precision" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M4 20 20 4M7 4h13v13M4 7v13h13" /></svg>
                </div>
                <div className="about-icon about-icon--quality" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="m12 3 7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Zm-3 9 2 2 4-4" /></svg>
                </div>
                <div className="about-icon about-icon--delivery" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7zM7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></svg>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      <section className="information-body">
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
                <article className="information-card" key={title}>
                  <span className="information-card-number">{String(index + 1).padStart(2, '0')}</span>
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
              <section className="about-process">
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
              </section>
              <section className="about-values">
                <div>
                  <span className="information-eyebrow">OUR COMMITMENT</span>
                  <h2>Manufacturing that earns trust through the details.</h2>
                </div>
                <p>Clear project communication, flexible production support, and attention to real operating conditions guide the way we work. Every completed job should make the next conversation easier.</p>
              </section>
            </>
          )}
          {page === 'materials' && (
            <section className="page-feature-band materials-feature-band">
              <div>
                <span className="information-eyebrow">MATERIAL SELECTION</span>
                <h2>Performance starts with the right material.</h2>
              </div>
              <p>Material choice affects durability, weight, friction, chemical resistance, appearance, and service life. We help match the material to the job before production begins.</p>
            </section>
          )}
          {page === 'industries' && (
            <section className="industry-coverage-panel">
              <div className="industry-coverage-heading">
                <span className="information-eyebrow">MARKET COVERAGE</span>
                <h2>One production partner across different operating environments.</h2>
              </div>
              <div className="industry-coverage-points">
                <div><strong>01</strong><span>Custom and repeat production</span></div>
                <div><strong>02</strong><span>Components for equipment and operations</span></div>
                <div><strong>03</strong><span>Material and process guidance</span></div>
              </div>
            </section>
          )}
          {page === 'capabilities' && (
            <section className="capability-pathway">
              <div className="capability-pathway-heading">
                <span className="information-eyebrow">OUR WORKFLOW</span>
                <h2>Connected capability from first conversation to finished work.</h2>
              </div>
              <div className="capability-pathway-list">
                <div><span>01</span><h3>Define</h3><p>Clarify the requirement, drawing, material, quantity, and intended use.</p></div>
                <div><span>02</span><h3>Develop</h3><p>Review manufacturability and select a practical production approach.</p></div>
                <div><span>03</span><h3>Deliver</h3><p>Build, inspect, document, and prepare the result for service.</p></div>
              </div>
            </section>
          )}
          <div className="information-link-row">
            <span>Need a practical manufacturing partner?</span>
            <Link to="/#contact">Contact our team <span aria-hidden="true">-&gt;</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
