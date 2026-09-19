import { useState } from 'react';
import { API_BASE_URL } from '../api';
import './OfferVerification.css';
import { motion } from 'framer-motion';

const verificationSteps = [
  {
    number: '1',
    title: 'Enter Registration or Passport Number',
    description: 'Use either identifier provided by our HR team.',
  },
  {
    number: '2',
    title: 'Match Candidate Record',
    description: 'System searches authorized records.',
  },
  {
    number: '3',
    title: 'Verify Offer Letter Status',
    description: 'View Active, Expired, Under Review, or Revoked.',
  },
  {
    number: '4',
    title: 'View Verified Card',
    description: 'Review the verified applicant record in a secure popup.',
  },
  {
    number: '5',
    title: 'Contact HR if Needed',
    description: 'HR support for verification issues.',
  },
];

const escapeXml = (value) => String(value || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&apos;');

function createVerificationImage(application) {
  const name = escapeXml(`${application.firstName} ${application.lastName}`);
  const registrationNumber = escapeXml(application.registrationNumber);
  const passportNumber = escapeXml(application.passportNumber || 'Not provided');
  const position = escapeXml(application.position);
  const recordDate = escapeXml(new Date(application.createdAt).toLocaleDateString());
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760">
    <rect width="1200" height="760" fill="#101010"/>
    <rect x="28" y="28" width="1144" height="704" rx="18" fill="#171717" stroke="#cc1f1f" stroke-width="3"/>
    <rect x="28" y="28" width="1144" height="12" rx="6" fill="#cc1f1f"/>
    <image href="/logo.png" x="76" y="70" width="116" height="116" preserveAspectRatio="xMidYMid meet"/>
    <text x="220" y="112" fill="#ffffff" font-family="Arial, sans-serif" font-size="32" font-weight="700">OREGON ENGINEERING</text>
    <text x="220" y="148" fill="#e02020" font-family="Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="3">&amp; MANUFACTURING</text>
    <text x="600" y="235" text-anchor="middle" fill="#e02020" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="5">EMPLOYMENT OFFER VERIFICATION</text>
    <line x1="100" y1="270" x2="1100" y2="270" stroke="#3a3a3a" stroke-width="2"/>
    <text x="110" y="330" fill="#9d9d9d" font-family="Arial, sans-serif" font-size="18">CANDIDATE NAME</text>
    <text x="110" y="365" fill="#ffffff" font-family="Arial, sans-serif" font-size="28" font-weight="700">${name}</text>
    <text x="110" y="435" fill="#9d9d9d" font-family="Arial, sans-serif" font-size="18">REGISTRATION NUMBER</text>
    <text x="110" y="470" fill="#ffffff" font-family="Arial, sans-serif" font-size="24" font-weight="700">${registrationNumber}</text>
    <text x="620" y="435" fill="#9d9d9d" font-family="Arial, sans-serif" font-size="18">PASSPORT NUMBER</text>
    <text x="620" y="470" fill="#ffffff" font-family="Arial, sans-serif" font-size="24" font-weight="700">${passportNumber}</text>
    <text x="110" y="535" fill="#9d9d9d" font-family="Arial, sans-serif" font-size="18">APPLIED POSITION</text>
    <text x="110" y="570" fill="#ffffff" font-family="Arial, sans-serif" font-size="23">${position}</text>
    <text x="620" y="535" fill="#9d9d9d" font-family="Arial, sans-serif" font-size="18">RECORD DATE</text>
    <text x="620" y="570" fill="#ffffff" font-family="Arial, sans-serif" font-size="23">${recordDate}</text>
    <g transform="translate(950 620) rotate(-12)"><circle cx="0" cy="0" r="74" fill="none" stroke="#e02020" stroke-width="7"/><circle cx="0" cy="0" r="62" fill="none" stroke="#e02020" stroke-width="2"/><text x="0" y="8" text-anchor="middle" fill="#e02020" font-family="Arial, sans-serif" font-size="23" font-weight="700">VERIFIED</text></g>
    <text x="110" y="670" fill="#777777" font-family="Arial, sans-serif" font-size="16">Verified by Oregon Engineering &amp; Manufacturing</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function OfferVerification() {
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setResult(null);
    if (!registrationNumber.trim() && !passportNumber.trim()) {
      setMessage('Please enter a registration number or passport number to continue.');
      return;
    }
    setIsLoading(true);
    setMessage('');
    try {
      const params = new URLSearchParams();
      if (registrationNumber.trim()) params.set('registrationNumber', registrationNumber.trim());
      if (passportNumber.trim()) params.set('passportNumber', passportNumber.trim());
      const response = await fetch(`${API_BASE_URL}/api/careers/verify?${params.toString()}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Invalid registration or passport number.');
      setResult(data.data);
    } catch (error) {
      setMessage(error.message.includes('Invalid registration or passport number') ? error.message : 'Unable to verify this registration or passport number.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="offer-page">
      <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, ease: "easeOut" }} className="offer-page-hero">
        <span className="offer-page-eyebrow">Secure Candidate Services</span>
        <h1>Offer Letter Verification</h1>
        <p>Verify an authorized employment offer using your registration number or passport number.</p>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, ease: "easeOut" }} className="offer-process-section">
        <div className="offer-verification-card">
          <div className="offer-form-column">
            <span className="offer-form-label">Authorized Lookup</span>
            <h2>Verify Your Employment Offer</h2>
            <p className="offer-form-intro">
              Enter either the registration number or passport number provided by our HR team. You only need to provide one of these numbers.
            </p>

            <form onSubmit={handleSubmit} className="offer-form">
              <p className="offer-identifier-hint">Enter any one: Registration Number <span>or</span> Passport Number</p>
              <label htmlFor="registration-number">Registration Number</label>
              <input
                id="registration-number"
                type="text"
                value={registrationNumber}
                onChange={(event) => setRegistrationNumber(event.target.value)}
                placeholder="Enter your registration number"
                autoComplete="off"
              />

              <div className="offer-field-or" aria-hidden="true"><span>OR</span></div>

              <label htmlFor="passport-number">Passport Number</label>
              <input
                id="passport-number"
                type="text"
                value={passportNumber}
                onChange={(event) => setPassportNumber(event.target.value)}
                placeholder="Enter your passport number"
                autoComplete="off"
              />

              <button type="submit" className="offer-submit-button" disabled={isLoading}>{isLoading ? 'Checking...' : 'Verify Offer Letter'}</button>
            </form>

            {message && <p className="offer-form-message" role="status">{message}</p>}

            <div className="offer-note">
              For privacy and security, offer letters are only displayed when the provided registration or passport number matches an authorized company record.
            </div>
            <div className="offer-note">
              If you have been asked to pay onboarding or processing fees, use the HR contact
              details below to confirm the request before sending payment.
            </div>
          </div>

          <div className="offer-steps-column">
            <div className="offer-steps-header">
              <span className="offer-step-kicker">Process</span>
              <h2>Verification Process</h2>
            </div>
            <div className="verification-timeline">
              {verificationSteps.map((step) => (
                <article className="verification-step" key={step.number}>
                  <span className="verification-step-number">{step.number}</span>
                  <div className="verification-step-copy">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <p className="offer-disclaimer">
          Employment opportunities, offer letters, and candidate records are subject to internal review
          and verification by Oregon Engineering &amp; Manufacturing. This website does not represent any
          government agency and does not guarantee employment, visa issuance, immigration approval,
          onboarding, or placement. For career-related queries, contact{' '}
          <a href="mailto:hr@oregonem.com">hr@oregonem.com</a>.
        </p>
      </motion.section>
      {result && (
        <div className="verification-modal-backdrop" role="presentation" onClick={() => setResult(null)}>
          <motion.section initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, ease: "easeOut" }} className="verification-modal" role="dialog" aria-modal="true" aria-labelledby="verification-modal-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="verification-modal-close" onClick={() => setResult(null)} aria-label="Close verification result">&times;</button>
            <span className="verification-modal-label" id="verification-modal-title">Verification Successful</span>
            <div className="verification-modal-brand">
              <img src="/logo.png" alt="Oregon Engineering & Manufacturing logo" />
              <strong>Oregon Engineering <span>&amp; Manufacturing</span></strong>
            </div>
            <img className="verification-card-image" src={createVerificationImage(result)} alt={`Verified employment record for ${result.firstName} ${result.lastName}`} />
          </motion.section>
        </div>
      )}
    </main>
  );
}
