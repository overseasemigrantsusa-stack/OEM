import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api';
import './AdminDashboard.css';

export default function AdminDashboard({ onLogout }) {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({ total: 0, recent: 0 });
  const [status, setStatus] = useState('loading');
  const [search, setSearch] = useState('');
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [detailStatus, setDetailStatus] = useState('idle');
  const [isEditing, setIsEditing] = useState(false);
  const [editStatus, setEditStatus] = useState('idle');
  const [copiedRegistration, setCopiedRegistration] = useState(null);

  const loadApplications = (searchTerm = search) => {
    const token = localStorage.getItem('oem_admin_token');
    setStatus('loading');
    fetch(`${API_BASE_URL}/api/admin/applications?search=${encodeURIComponent(searchTerm)}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((response) => {
        if (response.status === 401) throw new Error('unauthorized');
        if (!response.ok) throw new Error('Unable to load applications');
        return response.json();
      })
      .then((result) => {
        setApplications(result.data || []);
        setStatus('ready');
      })
      .catch((error) => {
        if (error.message === 'unauthorized') {
          localStorage.removeItem('oem_admin_token');
          onLogout();
          navigate('/');
        } else {
          setStatus('error');
        }
      });
  };

  useEffect(() => {
    const token = localStorage.getItem('oem_admin_token');
    fetch(`${API_BASE_URL}/api/admin/stats`, { headers: { Authorization: `Bearer ${token}` } })
      .then((response) => response.json())
      .then((result) => { if (result.success) setStats(result.data); });
    fetch(`${API_BASE_URL}/api/admin/applications`, { headers: { Authorization: `Bearer ${token}` } })
      .then((response) => {
        if (response.status === 401) throw new Error('unauthorized');
        if (!response.ok) throw new Error('Unable to load applications');
        return response.json();
      })
      .then((result) => {
        setApplications(result.data || []);
        setStatus('ready');
      })
      .catch((error) => {
        if (error.message === 'unauthorized') {
          localStorage.removeItem('oem_admin_token');
          onLogout();
          navigate('/');
        } else {
          setStatus('error');
        }
      });
  }, [navigate, onLogout]);

  const openApplication = (id) => {
    const token = localStorage.getItem('oem_admin_token');
    setDetailStatus('loading');
    fetch(`${API_BASE_URL}/api/admin/applications/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((response) => response.json().then((data) => ({ response, data })))
      .then(({ response, data }) => {
        if (!response.ok) throw new Error(data.message || 'Unable to load details.');
        setSelectedApplication(data.data);
        setDetailStatus('ready');
      })
      .catch(() => setDetailStatus('error'));
  };

  const downloadCv = async (id) => {
    const token = localStorage.getItem('oem_admin_token');
    const response = await fetch(`${API_BASE_URL}/api/admin/applications/${id}/cv`, { headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) return;
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'applicant-cv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const viewCv = async (id) => {
    const token = localStorage.getItem('oem_admin_token');
    const response = await fetch(`${API_BASE_URL}/api/admin/applications/${id}/cv?view=1`, { headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) return;
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const copyRegistrationNumber = async (registrationNumber) => {
    if (!registrationNumber) return;
    await navigator.clipboard.writeText(registrationNumber);
    setCopiedRegistration(registrationNumber);
    window.setTimeout(() => setCopiedRegistration(null), 1600);
  };

  const closeApplicationDetails = () => {
    setSelectedApplication(null);
    setDetailStatus('idle');
    setIsEditing(false);
    setEditStatus('idle');
  };

  const startEditing = () => {
    setIsEditing(true);
    setEditStatus('idle');
  };

  const updateEditField = (field, value) => {
    setSelectedApplication((current) => ({ ...current, [field]: value }));
  };

  const saveApplication = async () => {
    const token = localStorage.getItem('oem_admin_token');
    setEditStatus('loading');
    const response = await fetch(`${API_BASE_URL}/api/admin/applications/${selectedApplication._id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: selectedApplication.firstName,
        lastName: selectedApplication.lastName,
        passportNumber: selectedApplication.passportNumber,
        email: selectedApplication.email,
        phone: selectedApplication.phone,
        position: selectedApplication.position,
        experience: selectedApplication.experience,
        message: selectedApplication.message || '',
        status: selectedApplication.status,
      }),
    });
    if (!response.ok) {
      setEditStatus('error');
      return;
    }
    const result = await response.json();
    setSelectedApplication(result.data);
    setApplications((current) => current.map((application) => application._id === result.data._id ? { ...application, ...result.data } : application));
    setIsEditing(false);
    setEditStatus('saved');
  };

  const deleteApplication = async () => {
    if (!window.confirm('Delete this application permanently?')) return;
    const token = localStorage.getItem('oem_admin_token');
    const response = await fetch(`${API_BASE_URL}/api/admin/applications/${selectedApplication._id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) return;
    setSelectedApplication(null);
    setDetailStatus('idle');
    loadApplications();
    fetch(`${API_BASE_URL}/api/admin/stats`, { headers: { Authorization: `Bearer ${token}` } }).then((statsResponse) => statsResponse.json()).then((result) => { if (result.success) setStats(result.data); });
  };

  return (
    <section className={`admin-dashboard ${selectedApplication || detailStatus === 'loading' || detailStatus === 'error' ? 'admin-dashboard--modal-open' : ''}`}>
      <aside className="admin-dashboard__sidebar">
        <div className="admin-dashboard__brand-mark">OEM</div>
        <div className="admin-dashboard__topbar">
          <div>
            <span className="admin-dashboard__eyebrow">OEM CONTROL CENTER</span>
            <h1>Admin dashboard</h1>
            <p>Keep an eye on new talent and the latest activity.</p>
          </div>
        </div>
        <div className="admin-dashboard__sidebar-stats">
          <article><span>Total applications</span><strong>{stats.total}</strong><small>All submitted candidates</small></article>
          <article><span>Latest applications</span><strong>{stats.recent}</strong><small>Received in the last 7 days</small></article>
          <article><span>Portal status</span><strong className="admin-dashboard__status">Live</strong><small>Application portal connected</small></article>
        </div>
        <button type="button" className="admin-dashboard__logout" onClick={handleLogout}>Log out</button>
      </aside>

      <main className="admin-dashboard__workspace">
        <div className="admin-dashboard__list-header">
          <div><span className="admin-dashboard__eyebrow">RECRUITMENT</span><h2>Recent applications</h2></div>
          <div className="admin-dashboard__controls">
            <input value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && loadApplications()} placeholder="Search name, email or registration" aria-label="Search applications" />
            <button type="button" className="admin-dashboard__refresh" onClick={() => loadApplications()}>Search</button>
          </div>
        </div>

        {status === 'loading' && <div className="admin-dashboard__empty">Loading applications...</div>}
        {status === 'error' && <div className="admin-dashboard__empty">Applications could not be loaded. Start the backend API and refresh.</div>}
        {status === 'ready' && applications.length === 0 && <div className="admin-dashboard__empty">No applications have been submitted yet.</div>}
        {status === 'ready' && applications.length > 0 && (
          <div className="admin-dashboard__table-wrap">
            <table>
              <thead><tr><th>Registration</th><th>Candidate</th><th>Position</th><th>Email</th><th>CV</th><th>Submitted</th></tr></thead>
              <tbody>{applications.map((application) => <tr key={application._id} onClick={() => openApplication(application._id)}><td><span className="admin-dashboard__registration-cell">{application.registrationNumber || 'Not assigned'}{application.registrationNumber && <button type="button" className="admin-dashboard__copy-button" onClick={(event) => { event.stopPropagation(); copyRegistrationNumber(application.registrationNumber); }} aria-label={`Copy registration number ${application.registrationNumber}`} title="Copy registration number"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="1" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg></button>}</span></td><td>{application.firstName} {application.lastName}</td><td>{application.position}</td><td>{application.email}</td><td>{application.hasCv ? <button type="button" className="admin-dashboard__view-cv" onClick={(event) => { event.stopPropagation(); viewCv(application._id); }}>View CV</button> : 'Not available'}</td><td>{new Date(application.createdAt).toLocaleDateString()}</td></tr>)}</tbody>
            </table>
          </div>
        )}
      </main>

      {(detailStatus === 'loading' || detailStatus === 'error' || (detailStatus === 'ready' && selectedApplication)) && (
        <div className="admin-dashboard__modal-shell">
          <div className="admin-dashboard__modal-backdrop" onClick={closeApplicationDetails} />
          <div className="admin-dashboard__details-modal" role="dialog" aria-modal="true" aria-labelledby="application-details-title">
            {detailStatus === 'loading' && <div className="admin-dashboard__modal-status">Loading applicant details...</div>}
            {detailStatus === 'error' && (
              <div className="admin-dashboard__modal-status">
                <p>Unable to load applicant details.</p>
                <button type="button" className="admin-dashboard__refresh" onClick={closeApplicationDetails}>Close</button>
              </div>
            )}
            {detailStatus === 'ready' && selectedApplication && (
              <>
                <div className="admin-dashboard__details-header">
                  <div><span className="admin-dashboard__eyebrow">APPLICATION DETAILS</span><h2 id="application-details-title">{selectedApplication.firstName} {selectedApplication.lastName}</h2></div>
                  <div className="admin-dashboard__detail-actions">
                    <button type="button" className="admin-dashboard__refresh" onClick={closeApplicationDetails}>Close</button>
                    {!isEditing && <button type="button" className="admin-dashboard__edit" onClick={startEditing}>Edit</button>}
                    {!isEditing && <button type="button" className="admin-dashboard__delete" onClick={deleteApplication}>Delete</button>}
                  </div>
                </div>
                {isEditing ? (
                  <div className="admin-dashboard__edit-form">
                    <label>First name<input value={selectedApplication.firstName} onChange={(event) => updateEditField('firstName', event.target.value)} /></label>
                    <label>Last name<input value={selectedApplication.lastName} onChange={(event) => updateEditField('lastName', event.target.value)} /></label>
                    <label>Passport number<input value={selectedApplication.passportNumber || ''} onChange={(event) => updateEditField('passportNumber', event.target.value)} required /></label>
                    <label>Email<input type="email" value={selectedApplication.email} onChange={(event) => updateEditField('email', event.target.value)} /></label>
                    <label>Phone<input value={selectedApplication.phone} onChange={(event) => updateEditField('phone', event.target.value)} /></label>
                    <label>Position<input value={selectedApplication.position} onChange={(event) => updateEditField('position', event.target.value)} /></label>
                    <label>Experience<input value={selectedApplication.experience} onChange={(event) => updateEditField('experience', event.target.value)} /></label>
                    <label>Status<select value={selectedApplication.status} onChange={(event) => updateEditField('status', event.target.value)}><option value="pending">Pending</option><option value="reviewed">Reviewed</option><option value="accepted">Accepted</option><option value="rejected">Rejected</option></select></label>
                    <label className="admin-dashboard__edit-message">Message<textarea value={selectedApplication.message || ''} onChange={(event) => updateEditField('message', event.target.value)} /></label>
                    {editStatus === 'error' && <p className="admin-dashboard__edit-error">Unable to save changes.</p>}
                    <div className="admin-dashboard__detail-actions"><button type="button" className="admin-dashboard__edit" onClick={saveApplication} disabled={editStatus === 'loading'}>{editStatus === 'loading' ? 'Saving...' : 'Save changes'}</button><button type="button" className="admin-dashboard__refresh" onClick={() => setIsEditing(false)}>Cancel</button></div>
                  </div>
                ) : (
                  <>
                    <div className="admin-dashboard__detail-grid">
                      <p><strong>Registration Number</strong><span className="admin-dashboard__registration-cell">{selectedApplication.registrationNumber}<button type="button" className="admin-dashboard__copy-button" onClick={() => copyRegistrationNumber(selectedApplication.registrationNumber)} aria-label="Copy registration number" title={copiedRegistration === selectedApplication.registrationNumber ? 'Copied' : 'Copy registration number'}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="1" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg></button>{copiedRegistration === selectedApplication.registrationNumber && <small className="admin-dashboard__copied-label">Copied</small>}</span></p>
                      <p><strong>Passport Number</strong>{selectedApplication.passportNumber}</p>
                      <p><strong>Email</strong>{selectedApplication.email}</p>
                      <p><strong>Phone</strong>{selectedApplication.phone}</p>
                      <p><strong>Position</strong>{selectedApplication.position}</p>
                      <p><strong>Experience</strong>{selectedApplication.experience}</p>
                      <p><strong>Status</strong>{selectedApplication.status}</p>
                    </div>
                    {selectedApplication.message && <div className="admin-dashboard__message"><strong>Message</strong><p>{selectedApplication.message}</p></div>}
                    {selectedApplication.hasCv && <div className="admin-dashboard__cv-actions"><button type="button" className="admin-dashboard__download" onClick={() => viewCv(selectedApplication._id)}>View CV</button><button type="button" className="admin-dashboard__download admin-dashboard__download--secondary" onClick={() => downloadCv(selectedApplication._id)}>Download CV</button></div>}
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}