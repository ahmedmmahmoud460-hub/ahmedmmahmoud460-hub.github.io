import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpLeft } from 'lucide-react';
import { ANALYST_PROFILE, BRAND } from '../data/realPortfolioData';
import { useLanguage } from '../context/LanguageContext';

interface FourWorldNavProps {
  onOpenProfile: () => void;
}

export const FourWorldNav: React.FC<FourWorldNavProps> = ({ onOpenProfile }) => {
  const { lang, toggleLang } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const worlds = [
    {
      num: '01',
      cls: 'w1',
      accent: '#1E7A56',
      to: '/#coach-reports',
      routePrefix: '/coach-reports',
      ar: 'تقارير المدرب',
      en: 'Coach Reports',
    },
    {
      num: '02',
      cls: 'w2',
      accent: '#D7FF3F',
      to: '/#tactical-analysis',
      routePrefix: '/tactical-analysis',
      ar: 'التحليلات التكتيكية',
      en: 'Tactical Analysis',
    },
    {
      num: '03',
      cls: 'w3',
      accent: '#00E5A0',
      to: '/#data-reports',
      routePrefix: '/data-reports',
      ar: 'تقارير البيانات',
      en: 'Data Reports',
    },
    {
      num: '04',
      cls: 'w4',
      accent: '#F05A3E',
      to: '/#player-analysis',
      routePrefix: '/player-analysis',
      ar: 'تحليل اللاعبين',
      en: 'Player Analysis',
    },
    {
      num: '05',
      cls: 'w5',
      accent: '#DFB256',
      to: '/#positional-references',
      routePrefix: '/positions',
      ar: 'مرجعيات المراكز',
      en: 'Positional Refs',
    },
  ];

  const handleWorldClick = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    const id = to.replace('/#', '');
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <>
      <header className="top-nav">
        <div className="wrap top-nav-inner">
          <Link to="/" className="brand-mark" aria-label="Sahib Aldaftar Home">
            <div className="brand-seal">
              <img src={BRAND.emblem} alt={BRAND.ar} />
            </div>
            <div>
              <div className="brand-ar">{BRAND.ar}</div>
              <div className="brand-sub">{BRAND.moniker}</div>
            </div>
          </Link>

          <nav className="four-nav-links" aria-label="الأقسام الأربعة الرئيسية">
            {worlds.map((w) => {
              const active = location.pathname.startsWith(w.routePrefix);
              return (
                <a
                  key={w.num}
                  href={w.to}
                  className={`four-nav-pill ${w.cls}${active ? ' active' : ''}`}
                  onClick={(e) => handleWorldClick(e, w.to)}
                >
                  <span className="num">{w.num}</span>
                  <span>{lang === 'ar' ? w.ar : w.en}</span>
                </a>
              );
            })}
          </nav>

          <div className="nav-right">
            <button
              type="button"
              className="profile-trigger-btn"
              onClick={onOpenProfile}
              aria-label={lang === 'ar' ? 'بطاقة المحلل — أحمد محمود' : 'Analyst Profile — Ahmed Mahmoud'}
            >
              <img
                src={ANALYST_PROFILE.portrait}
                alt={ANALYST_PROFILE.fullNameAr}
                className="profile-trigger-avatar"
              />
              <span className="profile-trigger-label">
                {lang === 'ar' ? 'عن المحلل' : 'Analyst'}
              </span>
            </button>
            <button type="button" className="lang-pill" onClick={toggleLang}>
              {lang === 'ar' ? 'EN' : 'العربية'}
            </button>
            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setOpen((v) => !v)}
              aria-label="القائمة"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="mobile-sheet" role="dialog" aria-label="قائمة الأقسام">
          <button
            type="button"
            className="mobile-profile-card"
            onClick={() => {
              setOpen(false);
              onOpenProfile();
            }}
          >
            <img
              src={ANALYST_PROFILE.portrait}
              alt={ANALYST_PROFILE.fullNameAr}
              className="mobile-profile-avatar"
            />
            <div style={{ textAlign: 'start', flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#F3EEE4' }}>
                {lang === 'ar' ? ANALYST_PROFILE.fullNameAr : ANALYST_PROFILE.fullNameEn}
              </div>
              <div className="mono" style={{ fontSize: '0.68rem', color: '#DFB256', marginTop: 2 }}>
                {ANALYST_PROFILE.specialization}
              </div>
            </div>
            <ArrowUpLeft size={18} color="#DFB256" />
          </button>

          {worlds.map((w) => (
            <a
              key={w.num}
              href={w.to}
              className="mobile-sheet-item"
              style={{ borderInlineStart: `4px solid ${w.accent}`, background: 'rgba(255,255,255,0.04)' }}
              onClick={(e) => handleWorldClick(e, w.to)}
            >
              <span>
                <span className="mono" style={{ color: w.accent, marginInlineEnd: 10 }}>
                  {w.num}
                </span>
                {lang === 'ar' ? w.ar : w.en}
              </span>
              <ArrowUpLeft size={18} color={w.accent} />
            </a>
          ))}
        </div>
      )}
    </>
  );
};
