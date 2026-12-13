import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, GraduationCap, Mail, MapPin, ShieldCheck, X } from 'lucide-react';
import { ANALYST_PROFILE, BRAND, SOCIAL_LINKS } from '../data/realPortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { SocialIcon } from './SocialIcons';

interface AnalystProfileModalProps {
  open: boolean;
  onClose: () => void;
}

export const AnalystProfileModal: React.FC<AnalystProfileModalProps> = ({ open, onClose }) => {
  const { lang } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ANALYST_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${ANALYST_PROFILE.email}`;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="profile-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? 'بطاقة المحلل — أحمد محمود محمد عزالدين' : 'Analyst Profile — Ahmed Mahmoud'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className="profile-modal-card"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top gold accent bar & close button */}
            <div className="profile-modal-top">
              <div className="mono profile-dossier-tag">
                <img src={BRAND.emblem} alt="" style={{ width: 18, height: 18, objectFit: 'contain' }} />
                <span>SAHIB ALDAFTAR · ANALYST DOSSIER</span>
              </div>
              <button
                type="button"
                className="profile-close-btn"
                onClick={onClose}
                aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
              >
                <X size={18} />
              </button>
            </div>

            {/* Hero Portrait + Name Identity */}
            <div className="profile-modal-hero">
              <div className="profile-portrait-ring">
                <img
                  src={ANALYST_PROFILE.portrait}
                  alt={ANALYST_PROFILE.fullNameAr}
                  className="profile-portrait-img"
                />
              </div>

              <div className="profile-hero-text">
                <div className="profile-role-pill">
                  <ShieldCheck size={14} />
                  <span>{ANALYST_PROFILE.specialization}</span>
                </div>
                <h2 className="display-title profile-full-name">
                  {lang === 'ar' ? ANALYST_PROFILE.fullNameAr : ANALYST_PROFILE.fullNameEn}
                </h2>
                <div className="profile-alt-name">
                  {lang === 'ar' ? ANALYST_PROFILE.fullNameEn : ANALYST_PROFILE.fullNameAr}
                </div>
              </div>
            </div>

            {/* Verified Personal Details Grid */}
            <div className="profile-info-grid">
              <div className="profile-info-item">
                <span className="profile-info-icon">
                  <GraduationCap size={17} />
                </span>
                <div>
                  <div className="profile-info-label">
                    {lang === 'ar' ? 'المؤهل العلمي' : 'Education'}
                  </div>
                  <div className="profile-info-value">
                    {lang === 'ar' ? ANALYST_PROFILE.educationAr : ANALYST_PROFILE.educationEn}
                  </div>
                </div>
              </div>

              <div className="profile-info-item">
                <span className="profile-info-icon">
                  <MapPin size={17} />
                </span>
                <div>
                  <div className="profile-info-label">
                    {lang === 'ar' ? 'الموقع' : 'Location'}
                  </div>
                  <div className="profile-info-value">
                    {lang === 'ar' ? ANALYST_PROFILE.locationAr : ANALYST_PROFILE.locationEn}
                  </div>
                </div>
              </div>

              <div className="profile-info-item profile-info-email">
                <span className="profile-info-icon">
                  <Mail size={17} />
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div className="profile-info-label">
                    {lang === 'ar' ? 'البريد الإلكتروني' : 'Direct Email'}
                  </div>
                  <a href={`mailto:${ANALYST_PROFILE.email}`} className="mono profile-email-link">
                    {ANALYST_PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="profile-copy-btn"
                  title={lang === 'ar' ? 'نسخ البريد الإلكتروني' : 'Copy Email'}
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedEmail ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : (lang === 'ar' ? 'نسخ' : 'Copy')}</span>
                </button>
              </div>
            </div>

            {/* All Direct Contact Channels */}
            <div className="profile-socials-section">
              <div className="mono profile-socials-head">
                {lang === 'ar' ? 'قنوات التواصل المباشر' : 'DIRECT CHANNELS'}
              </div>
              <div className="profile-socials-grid">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target={s.id === 'email' ? undefined : '_blank'}
                    rel={s.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="profile-social-btn"
                    style={{ '--social-accent': s.color } as React.CSSProperties}
                  >
                    <span className="social-icon-dot">
                      <SocialIcon id={s.id} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="profile-social-label">{s.label}</div>
                      <div className="mono profile-social-handle">{s.handle}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
