import { Link } from 'react-router-dom';
import './InformationPage.css';
import { motion } from 'framer-motion';

const serviceContent = {
  'cnc-plastic-routing': {
    title: 'CNC Plastic Routing',
    intro: 'Accurate routing for plastic sheet, panels, and custom components with clean edges and repeatable results.',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1400&q=85',
    cards: [['01', 'Clean edge control', 'Routing strategies are selected to protect the edge, surface, and finished appearance of each plastic part.'], ['02', 'Panel and sheet work', 'We support brackets, covers, templates, guards, and custom panels in a range of engineering plastics.'], ['03', 'Repeatable production', 'Toolpaths and setup details are planned for consistent results across prototypes and repeat quantities.']],
    process: ['Review the drawing and material', 'Plan tooling, fixturing, and cut paths', 'Route, deburr, and inspect the part', 'Prepare the finished order for delivery'],
  },
  'cnc-plastic-machining': {
    title: 'CNC Plastic Machining',
    intro: 'Precision machining for engineering plastics and custom parts where dimensional control and finish matter.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=85',
    cards: [['01', 'Dimensional accuracy', 'Machining plans focus on the critical dimensions, fits, holes, and profiles that define part performance.'], ['02', 'Engineering plastics', 'We work with plastic materials selected for wear, weight, chemical resistance, insulation, or low friction.'], ['03', 'Functional components', 'Suitable for bushings, spacers, guides, covers, fixtures, and custom components made to a clear requirement.']],
    process: ['Confirm material and tolerance needs', 'Program and prepare the machining setup', 'Machine features in a controlled sequence', 'Check dimensions and finish before shipment'],
  },
  'acrylic-fabrication': {
    title: 'Acrylic Fabrication',
    intro: 'Cut, formed, and assembled acrylic components for industrial, commercial, and custom applications.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=85',
    cards: [['01', 'Clear visual finish', 'Edges, surfaces, and joints are considered together to deliver a clean and useful finished component.'], ['02', 'Custom assemblies', 'We produce guards, covers, displays, panels, and enclosures around the required dimensions and use.'], ['03', 'Practical detailing', 'Cutouts, holes, bends, fasteners, and joining details are planned for reliable installation and service.']],
    process: ['Confirm layout, thickness, and finish', 'Cut and prepare each acrylic component', 'Form, join, and assemble the pieces', 'Complete a visual and dimensional review'],
  },
  'plastic-welding': {
    title: 'Plastic Welding',
    intro: 'Reliable joining of thermoplastic components using practical methods matched to the material and application.',
    image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1400&q=85',
    cards: [['01', 'Material-matched joining', 'The welding approach is selected around the thermoplastic type, thickness, geometry, and service conditions.'], ['02', 'Strong functional joints', 'We focus on joint preparation, heat control, alignment, and finish for dependable assemblies.'], ['03', 'Repair and fabrication', 'Plastic welding can support custom tanks, ducting, guards, containers, and repair requirements.']],
    process: ['Identify the plastic and joint design', 'Prepare surfaces and alignment', 'Weld with controlled heat and technique', 'Inspect the joint and complete the assembly'],
  },
  thermoforming: {
    title: 'Thermoforming',
    intro: 'Formed plastic components produced to consistent shapes, fit, and functional requirements.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=85',
    cards: [['01', 'Shape development', 'Part geometry is reviewed for draw depth, wall behavior, trim allowance, and practical release from the form.'], ['02', 'Protective components', 'Thermoforming supports covers, trays, liners, machine guards, and shaped industrial housings.'], ['03', 'Efficient repeat work', 'Once the form and process are established, repeat production can be planned with consistent output.']],
    process: ['Review the part geometry and use', 'Prepare the form and plastic sheet', 'Heat and form the material', 'Trim, inspect, and finish the component'],
  },
};

const serviceIcons = {
  accuracy: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M12 9v3l2 2" /></svg>,
  material: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM8 9h8M8 13h5" /></svg>,
  delivery: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7zM7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></svg>,
};

export default function ServiceDetail({ service }) {
  const content = serviceContent[service];

  return (
    <main className="information-page service-detail-page">
      <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} 
        className="unified-hero" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1920&q=80')" }}
      >
        <div className="unified-hero-overlay" />
        <h1>{content.title}</h1>
      </motion.section>
      <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="information-body">
        <div className="information-container service-page-content">
          <div className="service-intro-row">
            <div><p className="information-eyebrow">What we deliver</p><h2>Reliable work for real production requirements.</h2></div>
            <p>We review your drawings, material requirements, quantities, and finish expectations before production begins. The result is a straightforward process and components made to perform as specified.</p>
          </div>
          <div className="service-feature-grid">
            {content.cards.map(([number, title, text], index) => (
              <article className="service-feature" key={title}>
                <div className="service-feature-icon">{serviceIcons[Object.keys(serviceIcons)[index]]}</div>
                <span>{number}</span><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
          <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.02 }} transition={{ duration: 0.7, ease: "easeOut" }} className="service-process">
            <div><p className="information-eyebrow">Our process</p><h2>From requirement to finished component.</h2></div>
            <ol>{content.process.map((step, index) => <li key={step}><span>0{index + 1}</span><p>{step}</p></li>)}</ol>
          </motion.section>
          <div className="service-cta">
            <div><p className="information-eyebrow">Start a conversation</p><h2>Have a part, panel, or assembly in mind?</h2></div>
            <Link className="information-action" to="/#contact">Discuss your project <span aria-hidden="true">-&gt;</span></Link>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
