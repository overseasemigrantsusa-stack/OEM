import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import Careers from './pages/Careers'
import OfferVerification from './pages/OfferVerification'
import InformationPage from './pages/InformationPage'
import About from './pages/About'
import Materials from './pages/Materials'
import ServiceDetail from './pages/ServiceDetail'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SplashScreen from './components/SplashScreen'
import IndustrialCanvas from './components/IndustrialCanvas'
import AdminLoginModal from './components/AdminLoginModal'
import AdminDashboard from './pages/AdminDashboard'
import ScrollToTopButton from './components/ScrollToTopButton'
import { API_BASE_URL } from './api'
import './App.css'
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function DocumentTitleSetter() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    let title = 'Oregon Engineering & Manufacturing';

    if (path === '/') {
      title = 'Home - Oregon Engineering & Manufacturing';
    } else if (path.startsWith('/careers')) {
      title = 'Careers - Oregon Engineering & Manufacturing';
    } else if (path.startsWith('/offer-verification')) {
      title = 'Offer Verification - Oregon Engineering & Manufacturing';
    } else if (path.startsWith('/about')) {
      title = 'About Us - Oregon Engineering & Manufacturing';
    } else if (path.startsWith('/materials')) {
      title = 'Materials - Oregon Engineering & Manufacturing';
    } else if (path.startsWith('/industries')) {
      title = 'Industries - Oregon Engineering & Manufacturing';
    } else if (path.startsWith('/capabilities')) {
      title = 'Capabilities - Oregon Engineering & Manufacturing';
    } else if (path.startsWith('/services/')) {
      const serviceName = path.split('/').pop().replace(/-/g, ' ');
      title = `${serviceName.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} - Oregon Engineering & Manufacturing`;
    } else if (path.startsWith('/admin')) {
      title = 'Admin Dashboard - Oregon Engineering & Manufacturing';
    }

    document.title = title;
  }, [location]);

  return null;
}

function AppContent() {
  const location = useLocation()
  const navigate = useNavigate()
  const isAdminRoute = location.pathname.startsWith('/admin')

  const [showSplash, setShowSplash] = useState(true)
  const [showWelcomeModal, setShowWelcomeModal] = useState(false)
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false)
  const [authStatus, setAuthStatus] = useState(() => (localStorage.getItem('oem_admin_token') ? 'checking' : 'ready'))

  useEffect(() => {
    const token = localStorage.getItem('oem_admin_token')
    if (!token) {
      setAuthStatus('ready')
      return undefined
    }

    fetch(`${API_BASE_URL}/api/admin/session`, { headers: { Authorization: `Bearer ${token}` } })
      .then((response) => {
        if (!response.ok) throw new Error('Session expired')
        setIsAdminAuthenticated(true)
      })
      .catch(() => {
        localStorage.removeItem('oem_admin_token')
        setIsAdminAuthenticated(false)
      })
      .finally(() => setAuthStatus('ready'))

    return undefined
  }, [])

  const handleAdminLogin = (token) => {
    localStorage.setItem('oem_admin_token', token)
    setIsAdminAuthenticated(true)
    navigate('/admin')
  }

  const handleAdminLogout = () => {
    localStorage.removeItem('oem_admin_token')
    setIsAdminAuthenticated(false)
    navigate('/')
  }

  const dismissWelcomeModal = () => {
    sessionStorage.setItem('oem_welcomed', 'true')
    setShowWelcomeModal(false)
  }

  const handleSplashComplete = () => {
    setShowSplash(false)
    if (!sessionStorage.getItem('oem_welcomed')) {
      setShowWelcomeModal(true)
    }
  }

  const handleAdminButtonClick = () => {
    if (isAdminAuthenticated) {
      navigate('/admin')
    } else {
      setShowAdminLogin(true)
    }
  }

  return (
    <>
      {showSplash && !isAdminRoute && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}

      <ScrollToTop />
      <DocumentTitleSetter />
      <div className={`app-container ${isAdminRoute ? 'app-container--admin' : ''}`}>
        {!isAdminRoute && (
          <Navbar
            onAdminClick={handleAdminButtonClick}
            isAdminLoggedIn={isAdminAuthenticated}
          />
        )}
        {!isAdminRoute && <IndustrialCanvas />}
        <main className={`main-content ${isAdminRoute ? 'main-content--admin' : ''}`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/offer-verification" element={<OfferVerification />} />
            <Route path="/about" element={<About />} />
            <Route path="/materials" element={<Materials />} />
            <Route path="/industries" element={<InformationPage page="industries" />} />
            <Route path="/capabilities" element={<InformationPage page="capabilities" />} />
            <Route path="/services/cnc-plastic-routing" element={<ServiceDetail service="cnc-plastic-routing" />} />
            <Route path="/services/cnc-plastic-machining" element={<ServiceDetail service="cnc-plastic-machining" />} />
            <Route path="/services/acrylic-fabrication" element={<ServiceDetail service="acrylic-fabrication" />} />
            <Route path="/services/plastic-welding" element={<ServiceDetail service="plastic-welding" />} />
            <Route path="/services/thermoforming" element={<ServiceDetail service="thermoforming" />} />
            <Route
              path="/admin"
              element={
                authStatus === 'checking' ? (
                  <div className="admin-auth-loading">Checking admin session...</div>
                ) : isAdminAuthenticated ? (
                  <AdminDashboard onLogout={handleAdminLogout} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
          </Routes>
        </main>
        {!isAdminRoute && <Footer />}
      </div>
      {showWelcomeModal && !isAdminRoute && (
        <div
          className="welcome-modal-backdrop"
          role="presentation"
          onClick={dismissWelcomeModal}
        >
          <div
            className="welcome-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="welcome-modal-close"
              aria-label="Close welcome message"
              onClick={dismissWelcomeModal}
            >
              &times;
            </button>
            <span className="welcome-modal-eyebrow">OREGON ENGINEERING &amp; MANUFACTURING</span>
            <h2 id="welcome-modal-title">We Are Hiring <span>— Skilled &amp; Unskilled</span><br />Opportunities Available</h2>
            <p>
              Oregon Engineering &amp; Manufacturing is accepting applications across skilled
              technical roles and general industrial support positions. Explore current openings
              or connect with our HR team for queries.
            </p>
            <div className="welcome-modal-actions">
              <Link to="/careers" className="welcome-modal-primary" onClick={dismissWelcomeModal}>
                View Careers
              </Link>
              <a href="mailto:hr@oregonengineeringmanufacturing.com?subject=HR%20Inquiry" className="welcome-modal-secondary">
                Contact HR
              </a>
              <button type="button" className="welcome-modal-dismiss" onClick={dismissWelcomeModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {showAdminLogin && (
        <AdminLoginModal
          onClose={() => setShowAdminLogin(false)}
          onSuccess={(token) => {
            handleAdminLogin(token)
            setShowAdminLogin(false)
          }}
        />
      )}
      {!isAdminRoute && <ScrollToTopButton />}
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
