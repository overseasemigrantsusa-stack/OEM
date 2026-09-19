import { useState, useEffect } from 'react';
import './SplashScreen.css';

export default function SplashScreen({ onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'exit'

  useEffect(() => {
    // Hold for 1.8s then trigger exit
    const exitTimer = setTimeout(() => {
      setPhase('exit');
    }, 1800);

    // Fire onComplete after exit animation (400ms)
    const completeTimer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 2200);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (phase === 'exit') return;
    setPhase('exit');
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 420);
  };

  return (
    <div
      className={`splash-root ${phase === 'exit' ? 'splash-exit' : ''}`}
      onClick={handleSkip}
      aria-hidden="true"
    >
      {/* Left curtain */}
      <div className="splash-curtain splash-curtain-left" />

      {/* Right curtain */}
      <div className="splash-curtain splash-curtain-right" />

      {/* Center content */}
      <div className="splash-center">
        <div className="splash-logo-wrap">
          <img src="/logo.png" alt="Oregon Engineering & Manufacturing" className="splash-logo" />
        </div>
        <div className="splash-brand">
          <span className="splash-brand-name">OREGON ENGINEERING</span>
          <span className="splash-brand-amp">&</span>
          <span className="splash-brand-sub">MANUFACTURING</span>
        </div>
        <div className="splash-line" />
        <span className="splash-tagline">Precision · Power · Performance</span>
      </div>

      {/* Bottom progress bar */}
      <div className="splash-progress-bar">
        <div className="splash-progress-fill" />
      </div>
    </div>
  );
}
