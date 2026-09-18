import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Materials.css';

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: custom, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const categories = [
  { id: 'all', label: 'All Materials' },
  { id: 'high-wear', label: 'High Wear & Bearing' },
  { id: 'chemical', label: 'Chemical & Corrosion' },
  { id: 'optical', label: 'Optical & Transparent' },
  { id: 'structural', label: 'Structural & High Impact' },
  { id: 'food-grade', label: 'Food Grade & Sanitary' },
];

const materialsData = [
  {
    id: 'delrin',
    name: 'Delrin® / Acetal (POM-H / POM-C)',
    category: 'high-wear',
    categoryLabel: 'Precision Acetal',
    badge: 'MACHINIST CHOICE',
    tempRange: '-50°F to 185°F',
    machinability: 98,
    wearResistance: 90,
    chemicalResistance: 82,
    impactStrength: 75,
    lead: 'Exceptional dimensional stability, low friction, and zero centerline porosity. The gold standard for precision mechanical plastic parts.',
    strengths: [
      'Holds tight tolerances down to ±0.0005"',
      'High tensile strength (9,500 PSI) with high fatigue endurance',
      'Ultra-low moisture absorption (0.2%) prevents swelling',
      'Naturally slippery surface reduces mechanical friction',
    ],
    applications: 'Gears, bushings, bearings, fluid manifolds, precision spacers, cams, valve seats',
    industries: ['Aerospace', 'Robotics', 'Semiconductor', 'Industrial OEM'],
    relativeCost: 'Moderate',
  },
  {
    id: 'uhmw',
    name: 'UHMW-PE (Ultra-High Molecular Weight)',
    category: 'high-wear',
    categoryLabel: 'Wear & Impact Polymer',
    badge: 'ULTRA-SLICK & TOUGH',
    tempRange: '-100°F to 180°F',
    machinability: 78,
    wearResistance: 99,
    chemicalResistance: 92,
    impactStrength: 100,
    lead: 'Unmatched abrasion resistance and impact toughness. Outwears carbon steel 10 to 1 in abrasive material handling environments.',
    strengths: [
      'Lowest coefficient of friction (0.12) of any non-fluoropolymer',
      'Will not crack, chip, or break under severe shock loads',
      'Zero moisture absorption; resistant to freezing and sticking',
      'Available with anti-static and metal-detectable additives',
    ],
    applications: 'Conveyor guide rails, wear strips, chute liners, star wheels, scraper blades, chain guides',
    industries: ['Material Handling', 'Food Packaging', 'Agriculture', 'Mining & Logistics'],
    relativeCost: 'Economical',
  },
  {
    id: 'peek',
    name: 'PEEK (Polyetheretherketone)',
    category: 'high-wear',
    categoryLabel: 'Ultra-Performance Thermoplastic',
    badge: 'EXTREME ENVIRONMENT',
    tempRange: '-60°F to 480°F',
    machinability: 88,
    wearResistance: 96,
    chemicalResistance: 98,
    impactStrength: 90,
    lead: 'Replaces titanium and stainless steel at 55% lighter weight. Retains mechanical integrity in continuous extreme heat and aggressive chemicals.',
    strengths: [
      'Continuous service up to 480°F (250°C)',
      'High tensile strength (14,000 PSI) and creep resistance',
      'Autoclavable; immune to gamma radiation and superheated steam',
      'Outstanding dielectric and chemical barrier properties',
    ],
    applications: 'Aircraft brackets, downhole oil seals, wafer carriers, medical implant prototypes, CMP rings',
    industries: ['Aerospace & Defense', 'Semiconductor', 'Medical Devices', 'Oil & Gas'],
    relativeCost: 'Premium',
  },
  {
    id: 'ptfe',
    name: 'PTFE (Teflon® Fluoropolymer)',
    category: 'chemical',
    categoryLabel: 'Fluoropolymer',
    badge: 'UNIVERSAL INERTNESS',
    tempRange: '-400°F to 500°F',
    machinability: 70,
    wearResistance: 65,
    chemicalResistance: 100,
    impactStrength: 85,
    lead: 'Resistant to virtually all industrial acids, aggressive solvents, and caustic reagents. Broadest operating temperature window of any polymer.',
    strengths: [
      'Universal chemical inertness (except molten alkali metals)',
      'Lowest coefficient of friction of any known solid (0.05)',
      'Exceptional cryogenic performance down to -400°F',
      'Superior electrical insulation and zero moisture absorption',
    ],
    applications: 'Chemical valve seats, acid pump diaphragms, wafer processing fixtures, cryogenic seals, non-stick gaskets',
    industries: ['Semiconductor', 'Chemical Processing', 'Pharmaceutical', 'Cryogenics'],
    relativeCost: 'High',
  },
  {
    id: 'acrylic',
    name: 'Cast & Extruded Acrylic (Plexiglas®)',
    category: 'optical',
    categoryLabel: 'Optically Clear PMMA',
    badge: 'MUSEUM-GRADE OPTICS',
    tempRange: '-30°F to 190°F',
    machinability: 92,
    wearResistance: 70,
    chemicalResistance: 60,
    impactStrength: 65,
    lead: 'Superior optical clarity transmitting 92% of visible light—clearer than standard glass. CNC edge diamond polished for glass-like transparent joints.',
    strengths: [
      'Diamond edge and flame polishable to brilliant transparency',
      'Capillary solvent bonding creates seamless, bubble-free seams',
      'Natural UV resistance prevents yellowing in sunlight',
      'Heat strip bendable into complex geometric profiles',
    ],
    applications: 'Machine safety guards, architectural vitrines, cleanroom glove boxes, fluid sight windows, retail displays',
    industries: ['Industrial Safety', 'Scientific Labs', 'Retail Fixtures', 'Architecture'],
    relativeCost: 'Economical',
  },
  {
    id: 'polycarbonate',
    name: 'Polycarbonate (Lexan® / Makrolon®)',
    category: 'structural',
    categoryLabel: 'High-Impact Transparent',
    badge: 'VIRTUALLY UNBREAKABLE',
    tempRange: '-40°F to 250°F',
    machinability: 86,
    wearResistance: 72,
    chemicalResistance: 68,
    impactStrength: 100,
    lead: '250 times more impact resistant than standard glass and 30 times stronger than acrylic. The premier safety shield material across industrial plants.',
    strengths: [
      'Virtually indestructible under blunt projectile impact',
      'UL 94 flame retardant options with high heat deflection',
      'Cold-formable on press brakes up to 1/8" sheet thickness',
      'Available with scratch-resistant and anti-fog coatings',
    ],
    applications: 'Heavy equipment safety glazing, blast containment shields, robot enclosures, thermoformed equipment covers',
    industries: ['Heavy Manufacturing', 'Automation & Robotics', 'Aerospace', 'Security'],
    relativeCost: 'Moderate',
  },
  {
    id: 'nylon',
    name: 'Nylon 6/6 & Cast Nylon (Nylatron®)',
    category: 'high-wear',
    categoryLabel: 'Structural Polyamide',
    badge: 'HIGH LOAD CAPACITY',
    tempRange: '-40°F to 210°F',
    machinability: 88,
    wearResistance: 94,
    chemicalResistance: 78,
    impactStrength: 86,
    lead: 'High tensile strength and superior load-bearing capacity. Dampens vibration and eliminates metal-on-metal noise in rotating industrial assemblies.',
    strengths: [
      'Withstands high compressive loads without permanent deformation',
      'Self-lubricating MoS2 (Moly) and oil-filled variants available',
      'Exceptional resistance to oils, greases, and hydrocarbon fuels',
      'Dampens mechanical vibration, noise, and chatter',
    ],
    applications: 'Crane sheaves, wire rope pulleys, high-load gears, wear shoes, conveyor sprockets, heavy rollers',
    industries: ['Heavy Machinery', 'Construction', 'Material Handling', 'Industrial OEM'],
    relativeCost: 'Moderate',
  },
  {
    id: 'hdpe',
    name: 'HDPE (High-Density Polyethylene)',
    category: 'food-grade',
    categoryLabel: 'Sanitary Polymer',
    badge: 'FDA & NSF COMPLIANT',
    tempRange: '-60°F to 180°F',
    machinability: 82,
    wearResistance: 84,
    chemicalResistance: 90,
    impactStrength: 92,
    lead: 'Sanitary, non-porous, and FDA/USDA compliant. Fully weldable via hot-gas extrusion for commercial washdown and food processing equipment.',
    strengths: [
      'Zero moisture absorption (<0.01%); will not harbor bacteria',
      'Withstands aggressive caustic CIP (clean-in-place) washdowns',
      'Excellent hot-gas, extrusion, and butt-welding compatibility',
      'High flexibility and chemical resistance to organic acids',
    ],
    applications: 'Sanitary cutting surfaces, washdown chutes, water storage tanks, food processing guides, marine cabinetry',
    industries: ['Food Processing', 'Beverage Bottling', 'Agriculture', 'Marine / Outdoor'],
    relativeCost: 'Economical',
  },
  {
    id: 'pvc',
    name: 'PVC Type 1 (Rigid Polyvinyl Chloride)',
    category: 'chemical',
    categoryLabel: 'Corrosion Barrier',
    badge: 'ACID RESISTANT',
    tempRange: '32°F to 140°F',
    machinability: 90,
    wearResistance: 76,
    chemicalResistance: 96,
    impactStrength: 72,
    lead: 'The industrial workhorse for corrosive acid handling. Easily welded, solvent cemented, and machined for tanks, hoods, and exhaust systems.',
    strengths: [
      'Outstanding resistance to aggressive acids, alkalis, and salts',
      'Self-extinguishing with UL 94 V-0 flame spread rating',
      'Extremely cost-effective for large fabricated ductwork & tanks',
      'Seamlessly welded using hot-gas rod welding techniques',
    ],
    applications: 'Acid exhaust ductwork, plating tanks, chemical scrubbers, laboratory sink basins, fume hoods',
    industries: ['Wastewater Treatment', 'Electroplating', 'Chemical Processing', 'Manufacturing'],
    relativeCost: 'Economical',
  },
  {
    id: 'polypropylene',
    name: 'Polypropylene (PP)',
    category: 'chemical',
    categoryLabel: 'Solvent & Fatigue Resistant',
    badge: 'LIGHTWEIGHT & WELDABLE',
    tempRange: '30°F to 210°F',
    machinability: 84,
    wearResistance: 78,
    chemicalResistance: 95,
    impactStrength: 82,
    lead: 'Low density (0.905 g/cm³) combined with high thermal resistance and exceptional fatigue life for living hinges and chemical process vessels.',
    strengths: [
      'Higher continuous operating temperature than PVC (up to 210°F)',
      'Floats in water; lightweight structure reduces frame load',
      'Resistant to aggressive organic solvents and degreasing agents',
      'Can be bent millions of times without fatigue cracking (living hinges)',
    ],
    applications: 'Semiconductor wet process benches, acid neutralization tanks, chemical dip baskets, laboratory casework',
    industries: ['Semiconductor', 'Laboratory & Technical', 'Chemical Manufacturing'],
    relativeCost: 'Economical',
  },
  {
    id: 'abs',
    name: 'ABS (Acrylonitrile Butadiene Styrene)',
    category: 'structural',
    categoryLabel: 'Thermoformable Alloy',
    badge: 'RIGID & SHOCK RESISTANT',
    tempRange: '-40°F to 175°F',
    machinability: 94,
    wearResistance: 75,
    chemicalResistance: 70,
    impactStrength: 92,
    lead: 'Superior toughness and stiffness combined with outstanding vacuum forming characteristics. Readily bonded, painted, and electroplated.',
    strengths: [
      'Exceptional thermoforming and deep-draw capability',
      'High impact resistance even at sub-zero temperatures',
      'Easily bonded with solvent cement and accepted by paints',
      'Excellent dimensional stability for complex housings',
    ],
    applications: 'Machine shrouds, diagnostic instrument housings, robot cowlings, automotive interior panels, protective shells',
    industries: ['Industrial Equipment OEM', 'Automation & Robotics', 'Transportation'],
    relativeCost: 'Economical',
  },
  {
    id: 'petg',
    name: 'PETG (Copolyester)',
    category: 'optical',
    categoryLabel: 'Formable Transparent',
    badge: 'CHEMICAL RESISTANT CLEAR',
    tempRange: '-40°F to 150°F',
    machinability: 88,
    wearResistance: 68,
    chemicalResistance: 74,
    impactStrength: 85,
    lead: 'High transparency with greater chemical resistance and impact strength than acrylic. Deep draws without pre-drying for rapid thermoformed parts.',
    strengths: [
      '88% light transmission with clean optical clarity',
      'Deep draws without moisture blistering or pre-drying',
      'Resists harsh cleaning solvents and alcohol sanitizers',
      'Die-cuttable and cold-bendable on sheet metal brakes',
    ],
    applications: 'Medical blister packaging, transparent machine covers, sanitizable sneeze guards, thermoformed displays',
    industries: ['Medical Packaging', 'Food Service', 'Retail Displays', 'Industrial OEM'],
    relativeCost: 'Economical',
  },
  {
    id: 'cpvc',
    name: 'CPVC (Chlorinated Polyvinyl Chloride)',
    category: 'chemical',
    categoryLabel: 'High-Temperature PVC',
    badge: 'HOT LIQUID & ACID',
    tempRange: '32°F to 200°F',
    machinability: 88,
    wearResistance: 74,
    chemicalResistance: 96,
    impactStrength: 70,
    lead: 'Engineered for continuous exposure to hot corrosive liquids up to 200°F—a full 60°F higher than standard PVC. Ideal for aggressive process lines.',
    strengths: [
      'Retains structural stiffness at elevated temperatures',
      'Resists hot sulfuric, nitric, and hydrochloric acids',
      'Self-extinguishing fire performance (UL 94 V-0)',
      'Solvent weldable and hot-gas weldable with CPVC rod',
    ],
    applications: 'Hot acid distribution headers, plating line exhaust, chemical transport piping, hot liquid process tanks',
    industries: ['Industrial Processing', 'Metal Finishing', 'Chemical Plants'],
    relativeCost: 'Moderate',
  },
  {
    id: 'food-grade-specialty',
    name: 'Food-Grade & Sanitary Certified Plastics',
    category: 'food-grade',
    categoryLabel: 'USDA / 3-A Sanitary',
    badge: 'METAL-DETECTABLE OPTIONS',
    tempRange: 'Application Specific',
    machinability: 85,
    wearResistance: 92,
    chemicalResistance: 90,
    impactStrength: 95,
    lead: 'FDA 21 CFR compliant polymers engineered for direct contact with raw foodstuffs, dairy, and pharmaceuticals. Available with X-ray detectable additives.',
    strengths: [
      'Full compliance with FDA 21 CFR 177, USDA, and 3-A Sanitary standards',
      'Available with metal-detectable and X-ray visible additives',
      'Non-leaching, non-staining, and antimicrobial surface options',
      'Resistant to high-pressure hot water and aggressive sanitizer washdowns',
    ],
    applications: 'Sanitary conveyor pucks, filling nozzles, meat packing table surfaces, sorting discs, scraper blades',
    industries: ['Dairy Processing', 'Meat & Poultry', 'Beverage Bottling', 'Pharmaceuticals'],
    relativeCost: 'Moderate',
  },
];

export default function Materials() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMaterials = useMemo(() => {
    return materialsData.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesCategory;

      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.applications.toLowerCase().includes(query) ||
        item.lead.toLowerCase().includes(query) ||
        item.industries.some((ind) => ind.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="materials-page">
      {/* ── 1. HERO SECTION ────────────────────────────────────────────── */}
      <section className="materials-hero">
        <div className="materials-hero-glow" />
        <div className="materials-hero-grid-pattern" />

        <div className="materials-container">
          <motion.div
            className="materials-hero-content"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div className="materials-status-badge" variants={fadeUp}>
              <span className="materials-status-dot" />
              <span>50+ INDUSTRIAL POLYMERS &amp; ADVANCED COMPOSITES</span>
            </motion.div>

            <motion.h1 className="materials-hero-title" variants={fadeUp} custom={0.1}>
              The Right Polymer. <br />
              <span className="text-gradient">Engineered for the Job.</span>
            </motion.h1>

            <motion.p className="materials-hero-desc" variants={fadeUp} custom={0.2}>
              Engineering plastics behave differently than metals—they expand with heat, absorb moisture,
              and require specialized tool geometries. At Oregon Engineering &amp; Manufacturing, we guide
              material selection from prototype to production to ensure flawless performance in your operating
              environment.
            </motion.p>

            {/* Quick Metrics Bar */}
            <motion.div className="materials-hero-metrics" variants={fadeUp} custom={0.3}>
              <div className="hero-metric-item">
                <strong>14+</strong>
                <span>Core Polymer Families</span>
              </div>
              <div className="hero-metric-divider" />
              <div className="hero-metric-item">
                <strong>100%</strong>
                <span>US Traceable Stock</span>
              </div>
              <div className="hero-metric-divider" />
              <div className="hero-metric-item">
                <strong>±0.001"</strong>
                <span>Machining Precision</span>
              </div>
              <div className="hero-metric-divider" />
              <div className="hero-metric-item">
                <strong>FDA / NSF</strong>
                <span>Sanitary Certifications</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. FILTER & SEARCH CONTROL BAR ─────────────────────────────── */}
      <section className="materials-control-bar">
        <div className="materials-container">
          <div className="control-bar-inner">
            {/* Category Filter Pills */}
            <div className="category-filter-list">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`category-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>

            {/* Live Search Input */}
            <div className="material-search-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search polymer by name, property, or application..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  &times;
                </button>
              )}
            </div>
          </div>

          <div className="results-count-row">
            <span>
              Showing <strong>{filteredMaterials.length}</strong> of {materialsData.length} materials
            </span>
            {selectedCategory !== 'all' && (
              <button
                type="button"
                className="reset-filter-link"
                onClick={() => setSelectedCategory('all')}
              >
                Reset filter
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── 3. MATERIALS CATALOG GRID ─────────────────────────────────── */}
      <section className="materials-grid-section">
        <div className="materials-container">
          {filteredMaterials.length === 0 ? (
            <div className="materials-empty-state">
              <div className="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                </svg>
              </div>
              <h3>No materials match your query</h3>
              <p>Try searching for generic terms like "acrylic", "acid", "wear", or "food".</p>
              <button
                type="button"
                className="about-btn-secondary"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <motion.div
              className="materials-card-grid"
              layout
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <AnimatePresence>
                {filteredMaterials.map((mat) => (
                  <motion.article
                    className="material-detail-card"
                    key={mat.id}
                    layout
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  >
                    {/* Card Header */}
                    <div className="card-top-bar">
                      <span className="material-category-tag">{mat.categoryLabel}</span>
                      <span className="material-badge-pill">{mat.badge}</span>
                    </div>

                    <h2 className="material-card-title">{mat.name}</h2>
                    <p className="material-card-lead">{mat.lead}</p>

                    {/* Operational Temp & Cost */}
                    <div className="material-specs-strip">
                      <div className="spec-strip-item">
                        <span className="spec-strip-label">TEMP ENVELOPE</span>
                        <span className="spec-strip-val">{mat.tempRange}</span>
                      </div>
                      <div className="spec-strip-item">
                        <span className="spec-strip-label">COST PROFILE</span>
                        <span className="spec-strip-val highlight-cost">{mat.relativeCost}</span>
                      </div>
                    </div>

                    {/* Property Rating Meters */}
                    <div className="property-meters-wrap">
                      <div className="meter-row">
                        <span className="meter-label">Machinability</span>
                        <div className="meter-track">
                          <div
                            className="meter-fill"
                            style={{ width: `${mat.machinability}%` }}
                          />
                        </div>
                        <span className="meter-val">{mat.machinability}%</span>
                      </div>

                      <div className="meter-row">
                        <span className="meter-label">Wear Resistance</span>
                        <div className="meter-track">
                          <div
                            className="meter-fill"
                            style={{ width: `${mat.wearResistance}%` }}
                          />
                        </div>
                        <span className="meter-val">{mat.wearResistance}%</span>
                      </div>

                      <div className="meter-row">
                        <span className="meter-label">Chemical Barrier</span>
                        <div className="meter-track">
                          <div
                            className="meter-fill"
                            style={{ width: `${mat.chemicalResistance}%` }}
                          />
                        </div>
                        <span className="meter-val">{mat.chemicalResistance}%</span>
                      </div>

                      <div className="meter-row">
                        <span className="meter-label">Impact Strength</span>
                        <div className="meter-track">
                          <div
                            className="meter-fill"
                            style={{ width: `${mat.impactStrength}%` }}
                          />
                        </div>
                        <span className="meter-val">{mat.impactStrength}%</span>
                      </div>
                    </div>

                    {/* Core Strengths */}
                    <div className="material-strengths-box">
                      <span className="box-title">Key Engineering Strengths:</span>
                      <ul>
                        {mat.strengths.map((str, i) => (
                          <li key={i}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Common Applications */}
                    <div className="material-apps-box">
                      <strong>Typical Applications:</strong>
                      <p>{mat.applications}</p>
                    </div>

                    {/* Industry Badges */}
                    <div className="material-industries-row">
                      {mat.industries.map((ind) => (
                        <span className="ind-pill" key={ind}>
                          {ind}
                        </span>
                      ))}
                    </div>

                    {/* Card Actions */}
                    <div className="card-action-footer">
                      <Link
                        to="/#contact"
                        className="material-quote-btn"
                        title={`Request quote for ${mat.name}`}
                      >
                        <span>Request Quote for {mat.name.split(' ')[0]}</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── 4. MATERIAL COMPARISON MATRIX TABLE ───────────────────────── */}
      <section className="materials-matrix-section">
        <div className="materials-container">
          <div className="matrix-header">
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span>QUICK SELECTION GUIDE</span>
            </div>
            <h2 className="section-title">Core Polymer Comparative Matrix</h2>
            <p className="section-subtitle">
              Compare primary mechanical, thermal, and chemical behaviors side-by-side to narrow down
              the optimal choice for your engineering application.
            </p>
          </div>

          <div className="matrix-table-wrap">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th>Polymer Name</th>
                  <th>Primary Strength</th>
                  <th>Max Temp</th>
                  <th>Wear Rating</th>
                  <th>Chemical Resistance</th>
                  <th>Machining Rating</th>
                  <th>Relative Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Delrin® (Acetal)</strong></td>
                  <td>Dimensional Stability</td>
                  <td>185°F</td>
                  <td><span className="rating-badge green">Superior</span></td>
                  <td><span className="rating-badge yellow">Good</span></td>
                  <td><span className="rating-badge green">Excellent (10/10)</span></td>
                  <td>Moderate</td>
                </tr>
                <tr>
                  <td><strong>UHMW-PE</strong></td>
                  <td>Extreme Abrasion Resistance</td>
                  <td>180°F</td>
                  <td><span className="rating-badge green">Best-in-Class</span></td>
                  <td><span className="rating-badge green">High</span></td>
                  <td><span className="rating-badge yellow">Moderate</span></td>
                  <td>Economical</td>
                </tr>
                <tr>
                  <td><strong>PEEK</strong></td>
                  <td>High Heat &amp; Strength</td>
                  <td>480°F</td>
                  <td><span className="rating-badge green">Exceptional</span></td>
                  <td><span className="rating-badge green">Universal</span></td>
                  <td><span className="rating-badge green">Very Good</span></td>
                  <td>Premium</td>
                </tr>
                <tr>
                  <td><strong>PTFE (Teflon®)</strong></td>
                  <td>Universal Chemical Inertness</td>
                  <td>500°F</td>
                  <td><span className="rating-badge yellow">Moderate</span></td>
                  <td><span className="rating-badge green">100% Inert</span></td>
                  <td><span className="rating-badge yellow">Soft / Creep</span></td>
                  <td>High</td>
                </tr>
                <tr>
                  <td><strong>Polycarbonate</strong></td>
                  <td>Impact Resistance (250x glass)</td>
                  <td>250°F</td>
                  <td><span className="rating-badge yellow">Moderate</span></td>
                  <td><span className="rating-badge yellow">Moderate</span></td>
                  <td><span className="rating-badge green">Very Good</span></td>
                  <td>Moderate</td>
                </tr>
                <tr>
                  <td><strong>Cast Acrylic</strong></td>
                  <td>Optical Clarity (92%)</td>
                  <td>190°F</td>
                  <td><span className="rating-badge yellow">Fair</span></td>
                  <td><span className="rating-badge yellow">Moderate</span></td>
                  <td><span className="rating-badge green">High Polish</span></td>
                  <td>Economical</td>
                </tr>
                <tr>
                  <td><strong>PVC Type 1</strong></td>
                  <td>Acid &amp; Alkali Resistance</td>
                  <td>140°F</td>
                  <td><span className="rating-badge yellow">Good</span></td>
                  <td><span className="rating-badge green">Superior</span></td>
                  <td><span className="rating-badge green">Excellent</span></td>
                  <td>Economical</td>
                </tr>
                <tr>
                  <td><strong>HDPE</strong></td>
                  <td>Zero Moisture &amp; Food Safe</td>
                  <td>180°F</td>
                  <td><span className="rating-badge green">High</span></td>
                  <td><span className="rating-badge green">High</span></td>
                  <td><span className="rating-badge green">Good</span></td>
                  <td>Economical</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 5. PLASTIC MACHINING ADVISORY GUIDE ───────────────────────── */}
      <section className="materials-advisory-section">
        <div className="materials-container">
          <div className="advisory-box">
            <div className="advisory-intro">
              <span className="section-eyebrow">ENGINEERING INSIGHT</span>
              <h2>Why Plastic Machining Demands Specialist Knowledge</h2>
              <p>
                Machining polymers is not the same as machining metal. Plastics expand at 5 to 10 times
                the rate of steel, hold thermal stress from extrusion, and soften rapidly under improper
                tool friction.
              </p>
            </div>

            <div className="advisory-cards-grid">
              <div className="advisory-card">
                <div className="advisory-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </div>
                <h3>Thermal Expansion Compensation</h3>
                <p>
                  Polymers have high thermal expansion coefficients. We calculate ambient and machining
                  temperatures into our CNC programming to guarantee parts measure to spec on your assembly floor.
                </p>
              </div>

              <div className="advisory-card">
                <div className="advisory-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <h3>Stress Relief &amp; Annealing</h3>
                <p>
                  Heavy hogging or deep pocketing relieves internal stresses, causing parts to warp.
                  We offer thermal annealing cycles to normalize internal polymer tension before final critical cuts.
                </p>
              </div>

              <div className="advisory-card">
                <div className="advisory-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <h3>Polished Flute Polymer Tooling</h3>
                <p>
                  Standard metal end mills cause plastic chips to melt and re-weld. We utilize single and
                  double 'O' flute polished carbide cutters that evacuate chips cleanly for optical, burr-free edges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. CLOSING CTA BANNER ─────────────────────────────────────── */}
      <section className="materials-cta-section">
        <div className="materials-container">
          <div className="materials-cta-card">
            <div className="materials-cta-glow" />
            <div className="materials-cta-content">
              <span className="cta-kicker">TECHNICAL CONSULTATION</span>
              <h2 className="cta-title">
                Unsure Which Material Fits Your Operating Parameters?
              </h2>
              <p className="cta-desc">
                Contact our senior plastics engineers with your chemical exposure, continuous operating
                temperatures, friction requirements, and mechanical load specs. We will recommend the
                most cost-effective polymer and deliver a formal quote within 24 hours.
              </p>
              <div className="cta-actions">
                <Link to="/#contact" className="about-btn-primary cta-btn-large">
                  <span>Speak With a Materials Engineer</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <a href="mailto:info@oregonem.com?subject=Materials%20Consultation" className="cta-secondary-link">
                  <span>Email Technical Inquiries: info@oregonem.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
