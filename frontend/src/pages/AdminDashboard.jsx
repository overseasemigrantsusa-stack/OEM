import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { API_BASE_URL } from '../api';
import './AdminDashboard.css';

const POSITIONS = [
  'Senior Mechanical Engineer',
  'CNC Machinist',
  'Quality Control Inspector',
  'Structural Fabricator / Welder',
  'Project Manager – Industrial Projects',
  'Electrical Engineer',
  'Mechanical Design Engineer',
  'Manufacturing Engineer',
  'Electrical Controls Engineer',
  'Process Improvement Engineer',
  'Automation Engineer',
  'Junior Mechanical Engineer',
  'CAD Designer',
  'Project Engineer',
  'CNC Programmer',
  'CNC Setup Technician',
  'CNC Operator - Day Shift',
  'CNC Operator - Night Shift',
  'Manual Machinist',
  'Swiss Lathe Machinist',
  'Machine Shop Lead',
  'Tool and Die Maker',
  'Welding Lead',
  'MIG Welder',
  'TIG Welder',
  'Structural Steel Fitter',
  'Fabrication Shop Supervisor',
  'Sheet Metal Fabricator',
  'Assembly Technician',
  'Production Supervisor',
  'Production Planner',
  'Production Team Lead',
  'Manufacturing Technician',
  'Maintenance Technician',
  'Industrial Electrician',
  'Millwright',
  'Facilities Technician',
  'Quality Engineer',
  'Quality Technician',
  'CMM Programmer',
  'Welding Inspector',
  'Receiving Inspector',
  'Shipping Coordinator',
  'Materials Coordinator',
  'Inventory Control Specialist',
  'Warehouse Lead',
  'Forklift Operator',
  'Shipping Clerk',
  'Warehouse Associate',
  'Material Handler',
  'Production Associate',
  'Machine Shop Helper',
  'Fabrication Shop Helper',
  'Assembly Helper',
  'Packaging Associate',
  'Packaging Line Lead',
  'Safety Coordinator',
  'Environmental Health and Safety Specialist',
  'Safety Training Assistant',
  'Estimator',
  'Inside Sales Representative',
  'Estimating Assistant',
  'Operations Coordinator',
  'Operations Manager',
  'Procurement Specialist',
  'Purchasing Assistant',
  'Administrative Assistant',
  'Office Coordinator',
  'Maintenance Helper',
  'Janitorial and Facilities Associate',
  'Other / General Application',
];

const EXPERIENCE_LEVELS = [
  'Less than 1 year',
  '1–2 years',
  '3–5 years',
  '5–10 years',
  '10+ years',
];

export default function AdminDashboard({ onLogout }) {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({ total: 0, recent: 0 });
  const [status, setStatus] = useState('loading');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [detailStatus, setDetailStatus] = useState('idle');
  const [isEditing, setIsEditing] = useState(false);
  const [editStatus, setEditStatus] = useState('idle');
  const [editError, setEditError] = useState('');
  const [copiedRegistration, setCopiedRegistration] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('oem_admin_theme') || 'dark';
  });

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('oem_admin_theme', nextTheme);
  };

  const [activeTab, setActiveTab] = useState('applications');
  const [settingsForm, setSettingsForm] = useState({ newEmail: '', currentPassword: '', newPassword: '' });
  const [settingsStatus, setSettingsStatus] = useState('idle');
  const [settingsMessage, setSettingsMessage] = useState('');

  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState({ firstName: '', lastName: '', passportNumber: '', email: '', phone: '', position: '', experience: '', message: '', cv: null });
  const [isCustomPosition, setIsCustomPosition] = useState(false);
  const [addStatus, setAddStatus] = useState('idle');
  const [addError, setAddError] = useState('');

  const handleSettingsUpdate = async (e) => {
    e.preventDefault();
    setSettingsStatus('loading');
    setSettingsMessage('');
    const token = localStorage.getItem('oem_admin_token');
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/credentials`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsForm),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Update failed');
      setSettingsStatus('success');
      setSettingsMessage('Credentials updated successfully. Next time you log in, use your new credentials.');
      setSettingsForm({ newEmail: '', currentPassword: '', newPassword: '' });
    } catch (error) {
      setSettingsStatus('error');
      setSettingsMessage(error.message);
    }
  };

  const openAddModal = () => {
    setAddForm({ firstName: '', lastName: '', passportNumber: '', email: '', phone: '', position: '', experience: '', message: '', cv: null });
    setIsCustomPosition(false);
    setAddStatus('idle');
    setAddError('');
    setShowAddModal(true);
  };

  const handleAddApplication = async (e) => {
    e.preventDefault();
    setAddStatus('loading');
    setAddError('');
    const token = localStorage.getItem('oem_admin_token');
    try {
      const formData = new FormData();
      if (addForm.firstName) formData.append('firstName', addForm.firstName);
      if (addForm.lastName) formData.append('lastName', addForm.lastName);
      if (addForm.passportNumber) formData.append('passportNumber', addForm.passportNumber);
      if (addForm.email) formData.append('email', addForm.email);
      if (addForm.phone) formData.append('phone', addForm.phone);
      if (addForm.position) formData.append('position', addForm.position);
      if (addForm.experience) formData.append('experience', addForm.experience);
      if (addForm.message) formData.append('message', addForm.message);
      if (addForm.cv) formData.append('cv', addForm.cv);
      const response = await fetch(`${API_BASE_URL}/api/admin/applications`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Failed to create application');
      setAddStatus('success');
      setShowAddModal(false);
      loadApplications();
      const statsToken = localStorage.getItem('oem_admin_token');
      fetch(`${API_BASE_URL}/api/admin/stats`, { headers: { Authorization: `Bearer ${statsToken}` } }).then((r) => r.json()).then((res) => { if (res.success) setStats(res.data); });
    } catch (error) {
      setAddStatus('error');
      setAddError(error.message);
    }
  };

  const loadApplications = (searchTerm = search, page = 1) => {
    const token = localStorage.getItem('oem_admin_token');
    setStatus('loading');
    fetch(`${API_BASE_URL}/api/admin/applications?search=${encodeURIComponent(searchTerm)}&page=${page}&limit=20`, { headers: { Authorization: `Bearer ${token}` } })
      .then((response) => {
        if (response.status === 401) throw new Error('unauthorized');
        if (!response.ok) throw new Error('Unable to load applications');
        return response.json();
      })
      .then((result) => {
        setApplications(result.data || []);
        setCurrentPage(result.currentPage || 1);
        setTotalPages(result.totalPages || 1);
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
    loadApplications('', 1);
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
    setEditError('');
  };

  const startEditing = () => {
    setIsEditing(true);
    setEditStatus('idle');
    setEditError('');
  };

  const updateEditField = (field, value) => {
    setSelectedApplication((current) => ({ ...current, [field]: value }));
  };

  const saveApplication = async () => {
    const token = localStorage.getItem('oem_admin_token');
    if (!token) {
      setEditStatus('error');
      setEditError('Admin session expired. Please log in again.');
      return;
    }

    setEditStatus('loading');
    setEditError('');

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      const response = await fetch(`${API_BASE_URL}/api/admin/applications/${selectedApplication._id}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: selectedApplication.firstName,
          lastName: selectedApplication.lastName,
          passportNumber: selectedApplication.passportNumber,
          email: selectedApplication.email,
          phone: selectedApplication.phone,
          position: selectedApplication.position,
          experience: selectedApplication.experience,
          message: selectedApplication.message || '',
          status: selectedApplication.status ? String(selectedApplication.status).toLowerCase() : 'pending',
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to update application.');
      }

      setSelectedApplication(result.data);
      setApplications((current) =>
        current.map((application) =>
          application._id === result.data._id ? { ...application, ...result.data } : application
        )
      );
      setIsEditing(false);
      setEditStatus('saved');
      setEditError('');
      setTimeout(() => setEditStatus('idle'), 4000);
    } catch (error) {
      console.error('Save application error:', error);
      setEditStatus('error');
      if (error.name === 'AbortError') {
        setEditError('Request timed out. Please verify your backend server is reachable.');
      } else {
        setEditError(error.message || 'Failed to update application.');
      }
    }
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
    <div className={`admin-layout ${theme === 'light' ? 'theme-light' : 'theme-dark'} ${selectedApplication || detailStatus === 'loading' || detailStatus === 'error' ? 'modal-open' : ''}`} data-theme={theme}>
      
      {/* Top Navigation Bar */}
      <header className="admin-header">
        <div className="admin-header__brand">
          <div className="brand-logo">OEM</div>
          <div className="brand-text">
            <span className="brand-name">Oregon Engineering</span>
            <span className="brand-sub">Admin Control Center</span>
          </div>
        </div>
        <div className="admin-header__actions">
          <button
            type="button"
            className={`theme-toggle-btn ${theme === 'light' ? 'is-light' : 'is-dark'}`}
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <span className="theme-toggle-icon-wrap">
              {theme === 'dark' ? (
                <svg className="theme-icon sun" viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg className="theme-icon moon" viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </span>
            <span className="theme-toggle-label">
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>

          <div className="header-divider" aria-hidden="true" />

          <Link to="/" className="btn-view-site" title="Return to public website">
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
            <span className="btn-text-label">View Website</span>
          </Link>

          <button type="button" className="btn-logout" onClick={() => setShowLogoutConfirm(true)} title="Log out">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            <span className="btn-text-label">Log out</span>
          </button>
        </div>
      </header>

      <div className="admin-body">
        
        {/* Left Sidebar Navigation */}
        <aside className="admin-sidebar">
          <nav className="admin-nav">
            <a href="#" className={`nav-item ${activeTab === 'applications' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('applications'); }} aria-current={activeTab === 'applications' ? 'page' : undefined}>
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              Applications
            </a>
            <a href="#" className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('settings'); }}>
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
              Settings
            </a>
          </nav>
        </aside>

        {/* Main Content Workspace */}
        <main className="admin-main">
          
          {/* Mobile Tab Navigation */}
          <div className="admin-mobile-tabs">
            <button
              type="button"
              className={`mobile-tab-btn ${activeTab === 'applications' ? 'active' : ''}`}
              onClick={() => setActiveTab('applications')}
            >
              <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
              <span>Applications ({stats.total})</span>
            </button>
            <button
              type="button"
              className={`mobile-tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
              <span>Credentials</span>
            </button>
          </div>
          
          {activeTab === 'applications' ? (
            <>
              <div className="page-header">
                <h1>Dashboard</h1>
                <p>Monitor recruitment metrics and review recent candidate applications.</p>
              </div>

              {/* KPI Stats Row */}
          <div className="stats-grid">
            <article className="stat-card">
              <div className="stat-card__icon stat-icon--blue">
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </div>
              <div className="stat-card__info">
                <span className="stat-label">Total Applications</span>
                <strong className="stat-value">{stats.total}</strong>
              </div>
            </article>

            <article className="stat-card">
              <div className="stat-card__icon stat-icon--red">
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
              </div>
              <div className="stat-card__info">
                <span className="stat-label">Last 7 Days</span>
                <strong className="stat-value">{stats.recent}</strong>
              </div>
            </article>

            <article className="stat-card">
              <div className="stat-card__icon stat-icon--green">
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
              <div className="stat-card__info">
                <span className="stat-label">Portal Status</span>
                <strong className="stat-value stat-status">Live</strong>
              </div>
            </article>
          </div>

          {/* Main Table Card */}
          <div className="table-card">
            <div className="table-card__header">
              <h2>Recent Applications</h2>
              <div className="table-card__controls">
                <div className="table-card__search-bar">
                  <div className="search-wrapper">
                    <svg className="search-icon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <input value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && loadApplications()} placeholder="Search by name, email or ID..." aria-label="Search applications" />
                    {search && (
                      <button 
                        type="button" 
                        className="btn-clear-search" 
                        onClick={() => { setSearch(''); loadApplications('', 1); }}
                        aria-label="Clear search"
                        title="Clear search"
                      >
                        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                      </button>
                    )}
                  </div>
                  <button type="button" className="btn-primary" onClick={() => loadApplications()}>Search</button>
                </div>
                <button type="button" className="btn-add-application" onClick={openAddModal}>
                  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  <span>Add Application</span>
                </button>
              </div>
            </div>

            <div className="table-card__body">
              {status === 'loading' && <div className="table-empty-state">Loading applications data...</div>}
              {status === 'error' && <div className="table-empty-state table-error">Failed to load applications. Please verify API connection.</div>}
              {status === 'ready' && applications.length === 0 && <div className="table-empty-state">No applications found matching your criteria.</div>}
              {status === 'ready' && applications.length > 0 && (
                <>
                  <div className="table-responsive">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Registration ID</th>
                          <th>Candidate Name</th>
                          <th>Position Applied</th>
                          <th>Email Address</th>
                          <th>Resume/CV</th>
                          <th>Date Submitted</th>
                        </tr>
                      </thead>
                      <tbody>
                        {applications.map((application) => (
                          <tr key={application._id} onClick={() => openApplication(application._id)}>
                            <td>
                              <span className="registration-badge">
                                {application.registrationNumber || 'Pending'}
                                {application.registrationNumber && (
                                  <button type="button" className="btn-copy" onClick={(event) => { event.stopPropagation(); copyRegistrationNumber(application.registrationNumber); }} aria-label="Copy ID" title="Copy ID">
                                    <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                                  </button>
                                )}
                              </span>
                            </td>
                            <td className="candidate-name">{application.firstName} {application.lastName}</td>
                            <td><span className="position-text">{application.position}</span></td>
                            <td className="email-text">{application.email}</td>
                            <td>
                              {application.hasCv ? (
                                <button type="button" className="btn-view-cv" onClick={(event) => { event.stopPropagation(); viewCv(application._id); }}>
                                  View File
                                </button>
                              ) : (
                                <span className="no-cv">N/A</span>
                              )}
                            </td>
                            <td className="date-text">{new Date(application.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  {totalPages > 1 && (
                    <div className="pagination-controls">
                      <button 
                        type="button" 
                        className="btn-pagination" 
                        disabled={currentPage === 1}
                        onClick={() => loadApplications(search, currentPage - 1)}
                      >
                        Previous
                      </button>
                      <span className="pagination-info">
                        Page {currentPage} of {totalPages}
                      </span>
                      <button 
                        type="button" 
                        className="btn-pagination" 
                        disabled={currentPage === totalPages}
                        onClick={() => loadApplications(search, currentPage + 1)}
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
            </>
          ) : (
            <div className="settings-view">
              <div className="page-header">
                <h1>Settings</h1>
                <p>Manage your admin account credentials.</p>
              </div>

              <div className="table-card settings-card">
                <div className="table-card__header">
                  <h2>Update Credentials</h2>
                </div>
                <div className="settings-card-body">
                  <form className="settings-form" onSubmit={handleSettingsUpdate}>
                    <div className="form-group">
                      <label>New Email Address (Optional)</label>
                      <input type="email" value={settingsForm.newEmail} onChange={(e) => setSettingsForm({ ...settingsForm, newEmail: e.target.value })} placeholder="Leave blank to keep current email" />
                    </div>
                    <div className="form-group">
                      <label>New Password (Optional)</label>
                      <input type="password" value={settingsForm.newPassword} onChange={(e) => setSettingsForm({ ...settingsForm, newPassword: e.target.value })} placeholder="Leave blank to keep current password" />
                    </div>
                    <div className="form-group">
                      <label>Current Password (Required)</label>
                      <input type="password" value={settingsForm.currentPassword} onChange={(e) => setSettingsForm({ ...settingsForm, currentPassword: e.target.value })} required placeholder="Enter current password to confirm changes" />
                    </div>
                    
                    {settingsStatus === 'error' && <div className="form-error settings-error">{settingsMessage}</div>}
                    {settingsStatus === 'success' && <div className="form-success settings-success">{settingsMessage}</div>}

                    <div className="form-actions">
                      <button type="submit" className="btn-primary" disabled={settingsStatus === 'loading' || !settingsForm.currentPassword}>
                        {settingsStatus === 'loading' ? 'Saving...' : 'Save Changes'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modal Overlay */}
      {(detailStatus === 'loading' || detailStatus === 'error' || (detailStatus === 'ready' && selectedApplication)) && (
        <div className="modal-overlay">
          <div className="modal-backdrop" onClick={closeApplicationDetails}></div>
          <div className="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            
            {detailStatus === 'loading' && <div className="modal-status">Fetching applicant records...</div>}
            
            {detailStatus === 'error' && (
              <div className="modal-status error">
                <p>Failed to retrieve applicant details.</p>
                <button type="button" className="btn-secondary" onClick={closeApplicationDetails}>Close</button>
              </div>
            )}

            {detailStatus === 'ready' && selectedApplication && (
              <div className="modal-content">
                <header className="modal-header">
                  <div>
                    <span className="modal-eyebrow">Applicant Profile</span>
                    <h2 id="modal-title">{selectedApplication.firstName} {selectedApplication.lastName}</h2>
                  </div>
                  <div className="modal-actions">
                    {isEditing ? (
                      <>
                        <button
                          type="button"
                          className="btn-save-primary btn-save-header"
                          onClick={saveApplication}
                          disabled={editStatus === 'loading'}
                          title="Save profile changes"
                        >
                          <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                            <polyline points="17 21 17 13 7 13 7 21"></polyline>
                            <polyline points="7 3 7 8 15 8"></polyline>
                          </svg>
                          {editStatus === 'loading' ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => setIsEditing(false)}
                          disabled={editStatus === 'loading'}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button type="button" className="btn-secondary" onClick={startEditing}>
                          <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                          </svg>
                          Edit
                        </button>
                        <button type="button" className="btn-danger" onClick={deleteApplication}>
                          <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          </svg>
                          Delete
                        </button>
                      </>
                    )}
                    <button type="button" className="btn-icon" onClick={closeApplicationDetails} aria-label="Close">
                      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                  </div>
                </header>

                <div className="modal-body">
                  {editStatus === 'saved' && (
                    <div className="save-success-banner">
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Changes saved successfully!
                    </div>
                  )}

                  {isEditing ? (
                    <div className="edit-form-grid">
                      <div className="form-group"><label>First Name</label><input value={selectedApplication.firstName} onChange={(event) => updateEditField('firstName', event.target.value)} /></div>
                      <div className="form-group"><label>Last Name</label><input value={selectedApplication.lastName} onChange={(event) => updateEditField('lastName', event.target.value)} /></div>
                      <div className="form-group"><label>Passport Number <span className="optional-tag">Optional</span></label><input value={selectedApplication.passportNumber || ''} onChange={(event) => updateEditField('passportNumber', event.target.value)} placeholder="Not Available if blank" /></div>
                      <div className="form-group"><label>Email Address</label><input type="email" value={selectedApplication.email} onChange={(event) => updateEditField('email', event.target.value)} /></div>
                      <div className="form-group"><label>Phone Number</label><input value={selectedApplication.phone} onChange={(event) => updateEditField('phone', event.target.value)} /></div>
                      <div className="form-group"><label>Applied Position</label><input value={selectedApplication.position} onChange={(event) => updateEditField('position', event.target.value)} /></div>
                      <div className="form-group"><label>Years Experience</label><input value={selectedApplication.experience} onChange={(event) => updateEditField('experience', event.target.value)} /></div>
                      <div className="form-group">
                        <label>Application Status</label>
                        <select value={selectedApplication.status} onChange={(event) => updateEditField('status', event.target.value)}>
                          <option value="pending">Pending</option>
                          <option value="reviewed">Under Review</option>
                          <option value="accepted">Accepted</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </div>
                      <div className="form-group full-width"><label>Cover Letter / Message</label><textarea value={selectedApplication.message || ''} onChange={(event) => updateEditField('message', event.target.value)} /></div>
                      
                      {editStatus === 'error' && (
                        <div className="form-error full-width">
                          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                          </svg>
                          <span>{editError || 'Could not save changes. Please try again.'}</span>
                        </div>
                      )}
                      
                      <div className="form-actions full-width">
                        <button type="button" className="btn-save-primary" onClick={saveApplication} disabled={editStatus === 'loading'}>
                          <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                            <polyline points="17 21 17 13 7 13 7 21"></polyline>
                            <polyline points="7 3 7 8 15 8"></polyline>
                          </svg>
                          {editStatus === 'loading' ? 'Saving Data...' : 'Save Profile Changes'}
                        </button>
                        <button type="button" className="btn-secondary" onClick={() => setIsEditing(false)}>Cancel Edit</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="profile-grid">
                        <div className="profile-item">
                          <label>Registration ID</label>
                          <div className="registration-badge large">
                            {selectedApplication.registrationNumber}
                            <button type="button" className="btn-copy" onClick={() => copyRegistrationNumber(selectedApplication.registrationNumber)} aria-label="Copy ID">
                              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                            </button>
                            {copiedRegistration === selectedApplication.registrationNumber && <span className="copy-success">Copied!</span>}
                          </div>
                        </div>
                        <div className="profile-item"><label>Passport / ID Number</label><p>{(!selectedApplication.passportNumber || selectedApplication.passportNumber.startsWith('NA-')) ? 'Not Available' : selectedApplication.passportNumber}</p></div>
                        <div className="profile-item"><label>Email Address</label><p>{selectedApplication.email}</p></div>
                        <div className="profile-item"><label>Phone Number</label><p>{selectedApplication.phone}</p></div>
                        <div className="profile-item"><label>Target Position</label><p>{selectedApplication.position}</p></div>
                        <div className="profile-item"><label>Experience</label><p>{selectedApplication.experience}</p></div>
                        <div className="profile-item"><label>Current Status</label><p className={`status-badge status-${selectedApplication.status}`}>{selectedApplication.status}</p></div>
                      </div>

                      {selectedApplication.message && (
                        <div className="profile-message">
                          <label>Applicant Message</label>
                          <p>{selectedApplication.message}</p>
                        </div>
                      )}

                      {selectedApplication.hasCv && (
                        <div className="profile-documents">
                          <label>Attached Documents</label>
                          <div className="document-actions">
                            <button type="button" className="btn-secondary" onClick={() => viewCv(selectedApplication._id)}>
                              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                              Preview CV
                            </button>
                            <button type="button" className="btn-primary" onClick={() => downloadCv(selectedApplication._id)}>
                              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                              Download PDF
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {isEditing && (
                  <footer className="modal-footer">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setIsEditing(false)}
                      disabled={editStatus === 'loading'}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="btn-save-primary"
                      onClick={saveApplication}
                      disabled={editStatus === 'loading'}
                    >
                      <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                        <polyline points="17 21 17 13 7 13 7 21"></polyline>
                        <polyline points="7 3 7 8 15 8"></polyline>
                      </svg>
                      {editStatus === 'loading' ? 'Saving Changes...' : 'Save Changes'}
                    </button>
                  </footer>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {/* Add Application Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-backdrop" onClick={() => setShowAddModal(false)}></div>
          <div className="modal-dialog add-app-modal" role="dialog" aria-modal="true" aria-labelledby="add-app-modal-title">
            <div className="modal-content">
              <header className="modal-header">
                <div>
                  <span className="modal-eyebrow">Admin Entry</span>
                  <h2 id="add-app-modal-title">Add Application</h2>
                </div>
                <div className="modal-actions">
                  <button type="button" className="btn-icon" onClick={() => setShowAddModal(false)} aria-label="Close">
                    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </button>
                </div>
              </header>
              <div className="modal-body">
                <p className="add-app-hint">All fields are optional. Any field left blank will be saved as <strong>"Not Available"</strong> in the record.</p>
                <form className="edit-form-grid" onSubmit={handleAddApplication}>
                  <div className="form-group">
                    <label>First Name <span className="optional-tag">Optional</span></label>
                    <input value={addForm.firstName} onChange={(e) => setAddForm({ ...addForm, firstName: e.target.value })} placeholder="Not Available if blank" />
                  </div>
                  <div className="form-group">
                    <label>Last Name <span className="optional-tag">Optional</span></label>
                    <input value={addForm.lastName} onChange={(e) => setAddForm({ ...addForm, lastName: e.target.value })} placeholder="Not Available if blank" />
                  </div>
                  <div className="form-group">
                    <label>Passport / ID Number <span className="optional-tag">Optional</span></label>
                    <input value={addForm.passportNumber} onChange={(e) => setAddForm({ ...addForm, passportNumber: e.target.value })} placeholder="Not Available if blank" />
                  </div>
                  <div className="form-group">
                    <label>Email Address <span className="optional-tag">Optional</span></label>
                    <input type="email" value={addForm.email} onChange={(e) => setAddForm({ ...addForm, email: e.target.value })} placeholder="Not Available if blank" />
                  </div>
                  <div className="form-group">
                    <label>Phone Number <span className="optional-tag">Optional</span></label>
                    <input value={addForm.phone} onChange={(e) => setAddForm({ ...addForm, phone: e.target.value })} placeholder="Not Available if blank" />
                  </div>
                  <div className="form-group">
                    <div className="label-with-action">
                      <label>Applied Position <span className="optional-tag">{isCustomPosition ? 'Custom Text' : 'Optional'}</span></label>
                      <button
                        type="button"
                        className="btn-toggle-custom"
                        onClick={() => {
                          setIsCustomPosition(!isCustomPosition);
                          setAddForm({ ...addForm, position: '' });
                        }}
                      >
                        {isCustomPosition ? '← Select from list' : '✏️ Type custom position'}
                      </button>
                    </div>
                    {isCustomPosition ? (
                      <input
                        type="text"
                        value={addForm.position}
                        onChange={(e) => setAddForm({ ...addForm, position: e.target.value })}
                        placeholder="Type custom position..."
                        autoFocus
                      />
                    ) : (
                      <select
                        value={addForm.position}
                        onChange={(e) => {
                          if (e.target.value === '__custom__') {
                            setIsCustomPosition(true);
                            setAddForm({ ...addForm, position: '' });
                          } else {
                            setAddForm({ ...addForm, position: e.target.value });
                          }
                        }}
                      >
                        <option value="">— Select a position —</option>
                        <option value="__custom__">✏️ + Type Custom Position...</option>
                        {POSITIONS.map((pos) => <option key={pos} value={pos}>{pos}</option>)}
                      </select>
                    )}
                  </div>
                  <div className="form-group">
                    <label>Years of Experience <span className="optional-tag">Optional</span></label>
                    <select value={addForm.experience} onChange={(e) => setAddForm({ ...addForm, experience: e.target.value })}>
                      <option value="">— Select experience —</option>
                      {EXPERIENCE_LEVELS.map((lvl) => <option key={lvl} value={lvl}>{lvl}</option>)}
                    </select>
                  </div>
                  <div className="form-group full-width">
                    <label>Cover Letter / Notes <span className="optional-tag">Optional</span></label>
                    <textarea value={addForm.message} onChange={(e) => setAddForm({ ...addForm, message: e.target.value })} placeholder="Any additional notes..." />
                  </div>

                  <div className="form-group full-width">
                    <label>CV / Resume <span className="optional-tag">Optional — PDF or Word, max 4MB</span></label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      className="cv-file-input"
                      onChange={(e) => setAddForm({ ...addForm, cv: e.target.files[0] || null })}
                    />
                  </div>

                  {addStatus === 'error' && <div className="form-error full-width">{addError}</div>}

                  <div className="form-actions full-width">
                    <button type="submit" className="btn-primary" disabled={addStatus === 'loading'}>
                      {addStatus === 'loading' ? 'Saving...' : 'Save Application'}
                    </button>
                    <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="modal-overlay modal-overlay--center">
          <div className="modal-backdrop" onClick={() => setShowLogoutConfirm(false)}></div>
          <div className="modal-dialog logout-modal" role="dialog" aria-modal="true" aria-labelledby="logout-modal-title">
            <div className="modal-body">
              <div className="logout-icon-wrapper">
                <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
              </div>
              <h2 id="logout-modal-title" className="logout-modal-title">Confirm Logout</h2>
              <p className="logout-modal-text">Are you sure you want to end your secure session?</p>
              
              <div className="logout-modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowLogoutConfirm(false)}>Cancel</button>
                <button type="button" className="btn-danger" onClick={handleLogout}>Yes, Log Out</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}