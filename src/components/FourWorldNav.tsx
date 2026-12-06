import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpLeft } from 'lucide-react';
import { BRAND } from '../data/realPortfolioData';
import { useLanguage } from '../context/LanguageContext';

export const FourWorldNav: React.FC = () => {
  const { lang, toggleLang } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  const worlds = [
    {
      num: '01',
      cls: 'w1',
      to: '/#coach-reports',
      routePrefix: '/coach-reports',
      ar: 'تقارير المدرب',
      en: 'Coach Reports',
    },
    {
      num: '02',
      cls: 'w2',
      to: '/#tactical-analysis',
      routePrefix: '/tactical-analysis',
      ar: 'التحليلات التكتيكية',
      en: 'Tactical Analysis',
    },
    {
      num: '03',
      cls: 'w3',
      to: '/#data-reports',
      routePrefix: '/data-reports',
      ar: 'تقارير البيانات',
      en: 'Data Reports',
    },
    {
      num: '04',
      cls: 'w4',
      to: '/#player-analysis',
      routePrefix: '/player-analysis',
      ar: 'تحليل اللاعبين',
      en: 'Player Analysis',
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
        <div className="mobile-sheet" role="dialog" aria-label="قائمة الأقسام الأربعة">
          {worlds.map((w) => (
            <a
              key={w.num}
              href={w.to}
              className="mobile-sheet-item"
              onClick={(e) => handleWorldClick(e, w.to)}
            >
              <span>
                <span className="mono" style={{ opacity: 0.6, marginInlineEnd: 10 }}>
                  {w.num}
                </span>
                {lang === 'ar' ? w.ar : w.en}
              </span>
              <ArrowUpLeft size={18} />
            </a>
          ))}
        </div>
      )}
    </>
  );
};
