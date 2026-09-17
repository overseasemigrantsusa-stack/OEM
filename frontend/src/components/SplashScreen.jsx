import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './SplashScreen.css';

export default function SplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const duration = 1200;
    const intervalTime = 20;
    const increment = (intervalTime / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          triggerExit();
          return 100;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const triggerExit = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 450);
  };

  return (
    <AnimatePresence>
      {!exiting ? (
        <div className="splash-split-wrapper" onClick={triggerExit}>
          {/* LEFT HALF CURTAIN */}
          <motion.div
            className="splash-half splash-left"
            initial={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.85, ease: [0.77, 0, 0.175, 1] }}
          >
            <div className="splash-half-inner left-inner">
              <motion.div
                className="half-title-box"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="half-sub">PRECISION & POWER</span>
                <h1 className="half-main-title">OREGON</h1>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT HALF CURTAIN */}
          <motion.div
            className="splash-half splash-right"
            initial={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.85, ease: [0.77, 0, 0.175, 1] }}
          >
            <div className="splash-half-inner right-inner">
              <motion.div
                className="half-title-box"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <span className="half-sub">MANUFACTURING</span>
                <h1 className="half-main-title red-text">ENGINEERING</h1>
              </motion.div>
            </div>
          </motion.div>

          {/* CENTER SEAM & OVERLAY BRANDING */}
          <motion.div
            className="splash-center-overlay"
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
          >
            {/* Center Glowing Laser Line */}
            <div className="center-laser-line" />

            {/* Central Emblem Badge */}
            <motion.div
              className="center-emblem"
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <div className="emblem-ring">
                <span className="emblem-core" />
              </div>
            </motion.div>

            {/* Quote banner */}
            <motion.div
              className="center-quote-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <p className="quote-text">
                "Building the backbone of modern industrial engineering."
              </p>
            </motion.div>

            {/* Progress & Enter Action */}
            <div className="center-bottom-bar">
              <div className="split-progress-track">
                <motion.div
                  className="split-progress-fill"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>

              <div className="split-action-row">
                <span className="split-hint">Click anywhere to open doors</span>
                <button
                  className="split-enter-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerExit();
                  }}
                >
                  EXPLORE SITE →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
