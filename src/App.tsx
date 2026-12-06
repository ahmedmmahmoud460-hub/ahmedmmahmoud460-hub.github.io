import React, { useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { BRAND, SOCIAL_LINKS } from './data/realPortfolioData';
import { useLanguage } from './context/LanguageContext';
import { FourWorldNav } from './components/FourWorldNav';
import { ImageLightbox, LightboxPlate } from './components/ImageLightbox';
import { AtelierHomePage } from './pages/AtelierHomePage';
import { CoachReportDetailPage } from './pages/CoachReportDetailPage';
import { TacticalAnalysisDetailPage } from './pages/TacticalAnalysisDetailPage';
import { DataReportDetailPage } from './pages/DataReportDetailPage';
import { PlayerAnalysisDetailPage } from './pages/PlayerAnalysisDetailPage';

const SocialIcon: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.97.57 3.81 1.56 5.36L2 22l4.8-1.52A9.96 9.96 0 0 0 12.03 22C17.56 22 22 17.52 22 12S17.56 2 12.03 2zm5.82 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.97-4.39-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .9 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.14.14-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  );
};

export const App: React.FC = () => {
  const { lang } = useLanguage();
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const [plate, setPlate] = useState<LightboxPlate | null>(null);

  return (
    <>
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 2.5,
          zIndex: 100,
          transformOrigin: lang === 'ar' ? 'right center' : 'left center',
          background: 'linear-gradient(90deg, #0D4A34, #D7FF3F, #00E5A0, #F05A3E)',
          scaleX: scrollYProgress,
          pointerEvents: 'none',
        }}
      />

      <FourWorldNav />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<AtelierHomePage onZoomPlate={setPlate} />} />
            <Route path="/coach-reports/:slug" element={<CoachReportDetailPage onZoomPlate={setPlate} />} />
            <Route path="/tactical-analysis/:slug" element={<TacticalAnalysisDetailPage />} />
            <Route path="/data-reports/:slug" element={<DataReportDetailPage onZoomPlate={setPlate} />} />
            <Route path="/player-analysis/:slug" element={<PlayerAnalysisDetailPage onZoomPlate={setPlate} />} />
            <Route path="*" element={<AtelierHomePage onZoomPlate={setPlate} />} />
          </Routes>
        </motion.div>
      </AnimatePresence>

      <footer className="minimal-footer">
        <div className="wrap footer-bar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={BRAND.emblem} alt={BRAND.officialName} style={{ width: 32, height: 32, objectFit: 'contain' }} />
            <div>
              <div style={{ color: '#F3EEE4', fontWeight: 700, fontSize: '0.96rem', lineHeight: 1.2 }}>
                {BRAND.officialName} <span style={{ color: '#DFB256', fontWeight: 500 }}>· {BRAND.ar}</span>
              </div>
              <div className="mono" style={{ fontSize: '0.68rem', color: '#8A98AE', marginTop: 2 }}>
                Sahib Aldaftar | The Analyst
              </div>
            </div>
          </div>

          <div className="social-pills-row" aria-label="روابط التواصل المباشر">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-pill"
                style={{ '--social-accent': s.color } as React.CSSProperties}
                aria-label={`${s.label} — ${s.handle}`}
              >
                <span className="social-icon-dot">
                  <SocialIcon id={s.id} />
                </span>
                <span className="social-pill-label">{s.label}</span>
                {s.id === 'whatsapp' && <span className="mono social-pill-sub">{s.handle}</span>}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <ImageLightbox plate={plate} onClose={() => setPlate(null)} />
    </>
  );
};

export default App;
