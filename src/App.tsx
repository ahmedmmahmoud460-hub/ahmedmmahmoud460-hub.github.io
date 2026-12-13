import React, { useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { ANALYST_PROFILE, BRAND, SOCIAL_LINKS } from './data/realPortfolioData';
import { useLanguage } from './context/LanguageContext';
import { FourWorldNav } from './components/FourWorldNav';
import { ImageLightbox, LightboxPlate } from './components/ImageLightbox';
import { AnalystProfileModal } from './components/AnalystProfileModal';
import { SocialIcon } from './components/SocialIcons';
import { AtelierHomePage } from './pages/AtelierHomePage';
import { CoachReportDetailPage } from './pages/CoachReportDetailPage';
import { TacticalAnalysisDetailPage } from './pages/TacticalAnalysisDetailPage';
import { DataReportDetailPage } from './pages/DataReportDetailPage';
import { PlayerAnalysisDetailPage } from './pages/PlayerAnalysisDetailPage';
import { PositionalReferenceDetailPage } from './pages/PositionalReferenceDetailPage';

export const App: React.FC = () => {
  const { lang } = useLanguage();
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const [plate, setPlate] = useState<LightboxPlate | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);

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
          background: 'linear-gradient(90deg, #0D4A34, #D7FF3F, #00E5A0, #F05A3E, #DFB256)',
          scaleX: scrollYProgress,
          pointerEvents: 'none',
        }}
      />

      <FourWorldNav onOpenProfile={() => setProfileOpen(true)} />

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
            <Route path="/positions/:slug" element={<PositionalReferenceDetailPage />} />
            <Route path="*" element={<AtelierHomePage onZoomPlate={setPlate} />} />
          </Routes>
        </motion.div>
      </AnimatePresence>

      <footer className="minimal-footer">
        <div className="wrap footer-bar-inner">
          <button
            type="button"
            onClick={() => setProfileOpen(true)}
            className="footer-profile-trigger"
            aria-label={lang === 'ar' ? 'عرض بطاقة المحلل' : 'View Analyst Profile'}
          >
            <img
              src={ANALYST_PROFILE.portrait}
              alt={BRAND.officialName}
              className="footer-portrait-thumb"
            />
            <div style={{ textAlign: 'start' }}>
              <div style={{ color: '#F3EEE4', fontWeight: 700, fontSize: '0.96rem', lineHeight: 1.2 }}>
                {BRAND.officialName} <span style={{ color: '#DFB256', fontWeight: 500 }}>· {BRAND.ar}</span>
              </div>
              <div className="mono" style={{ fontSize: '0.68rem', color: '#8A98AE', marginTop: 2 }}>
                Sahib Aldaftar | The Analyst
              </div>
            </div>
          </button>

          <div className="social-pills-row" aria-label="روابط التواصل المباشر">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target={s.id === 'email' ? undefined : '_blank'}
                rel={s.id === 'email' ? undefined : 'noopener noreferrer'}
                className={`social-link-pill${s.id === 'email' ? ' is-email' : ''}`}
                style={{ '--social-accent': s.color } as React.CSSProperties}
                aria-label={`${s.label} — ${s.handle}`}
              >
                <span className="social-icon-dot">
                  <SocialIcon id={s.id} />
                </span>
                <span className="social-pill-label">{s.label}</span>
                {(s.id === 'whatsapp' || s.id === 'email') && (
                  <span className="mono social-pill-sub">{s.handle}</span>
                )}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <AnalystProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
      <ImageLightbox plate={plate} onClose={() => setPlate(null)} />
    </>
  );
};

export default App;
