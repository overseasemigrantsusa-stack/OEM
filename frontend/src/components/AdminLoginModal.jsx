import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api';
import './AdminLoginModal.css';

export default function AdminLoginModal({ onClose, onSuccess }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const [pupilTransform, setPupilTransform] = useState('translate(0px, 0px)');
  const characterRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (!characterRef.current) return;
      const rect = characterRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      
      const dx = event.clientX - cx;
      const dy = event.clientY - cy;
      const angle = Math.atan2(dy, dx);
      
      const maxDistance = Math.hypot(window.innerWidth / 2, window.innerHeight / 2);
      const dist = Math.min(Math.hypot(dx, dy) / (maxDistance * 0.15), 1);
      
      const maxMove = 4;
      const moveX = Math.cos(angle) * maxMove * dist;
      const moveY = Math.sin(angle) * maxMove * dist;
      
      setPupilTransform(`translate(${moveX}px, ${moveY}px)`);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'Incorrect email or password.');
      onSuccess(result.token);
      navigate('/admin');
    } catch (submitError) {
      setError(submitError.message || 'Unable to sign in. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-modal-backdrop" role="presentation" onClick={onClose}>
      <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-login-title" onClick={(event) => event.stopPropagation()}>
        <div className="admin-character" ref={characterRef}>
          <svg width="70" height="70" viewBox="0 0 100 100" fill="none">
            <rect x="20" y="30" width="60" height="65" rx="12" fill="#1a1a1a" stroke="#cc1f1f" strokeWidth="3" />
            <path d="M40 20 L40 30 M60 20 L60 30" stroke="#cc1f1f" strokeWidth="3" />
            <circle cx="40" cy="20" r="3" fill="#e02020" />
            <circle cx="60" cy="20" r="3" fill="#e02020" />
            
            <circle cx="35" cy="55" r="9" fill="#fff" stroke="#cc1f1f" strokeWidth="1.5" />
            <circle cx="65" cy="55" r="9" fill="#fff" stroke="#cc1f1f" strokeWidth="1.5" />
            
            <circle cx="35" cy="55" r="4" fill="#111" style={{ transform: pupilTransform }} />
            <circle cx="65" cy="55" r="4" fill="#111" style={{ transform: pupilTransform }} />
            
            <path d="M40 75 Q50 82 60 75" stroke="#cc1f1f" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            
            <g style={{
              transform: isPasswordFocused ? 'translate(0px, -23px)' : 'translate(0px, 12px)',
              transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}>
              <rect x="25" y="70" width="18" height="14" rx="7" fill="#cc1f1f" />
              <rect x="57" y="70" width="18" height="14" rx="7" fill="#cc1f1f" />
            </g>
          </svg>
        </div>
        <button type="button" className="admin-modal__close" onClick={onClose} aria-label="Close admin login">&times;</button>
        <span className="admin-modal__eyebrow">OEM CONTROL CENTER</span>
        <h2 id="admin-login-title">Admin login</h2>
        <p>Sign in to manage applications and review your company activity.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="admin-email">Email address</label>
          <input id="admin-email" type="email" autoComplete="username" value={email} onChange={(event) => { setEmail(event.target.value); setError(''); }} placeholder="Enter Email" required />
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => { setPassword(event.target.value); setError(''); }} onFocus={() => setIsPasswordFocused(true)} onBlur={() => setIsPasswordFocused(false)} placeholder="Enter password" required />
          {error && <p className="admin-modal__error" role="alert">{error}</p>}
          <button type="submit" className="admin-modal__submit" disabled={isLoading}>{isLoading ? 'Signing in...' : 'Access dashboard'} <span aria-hidden="true">→</span></button>
        </form>
      </section>
    </div>
  );
}