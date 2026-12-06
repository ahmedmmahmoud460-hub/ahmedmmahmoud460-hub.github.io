import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Mic } from 'lucide-react';
import { TACTICAL_ANALYSES } from '../data/realPortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ShareLinkButton } from '../components/ShareLinkButton';

export const TacticalAnalysisDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, isRtl, t } = useLanguage();
  const item = TACTICAL_ANALYSES.find((v) => v.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (item) {
      document.title = `${item.title.ar} — Ahmed Mahmoud | Football Analyst`;
    }
  }, [slug, item]);

  if (!item) {
    return (
      <main className="world-tactical" style={{ minHeight: '100vh', paddingTop: 130 }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h1 className="world-h2">{lang === 'ar' ? 'التحليل غير موجود' : 'Analysis Not Found'}</h1>
          <Link to="/" className="btn-lime" style={{ marginTop: 20 }}>
            {lang === 'ar' ? 'العودة للرئيسية' : 'Return Home'}
          </Link>
        </div>
      </main>
    );
  }

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  return (
    <main className="world-tactical" style={{ minHeight: '100vh', paddingTop: 'calc(var(--nav-h) + 34px)' }}>
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          <Link to="/#tactical-analysis" className="share-btn" style={{ borderColor: 'rgba(255,255,255,0.28)' }}>
            <BackIcon size={15} />
            <span>{lang === 'ar' ? 'كل التحليلات التكتيكية' : 'All Tactical Analyses'}</span>
          </Link>
          <ShareLinkButton path={`/tactical-analysis/${item.slug}`} />
        </div>

        <div style={{ marginBottom: 22 }}>
          <div className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#D7FF3F', fontSize: '0.76rem', marginBottom: 8 }}>
            <Mic size={14} />
            <span>
              TACTICAL ANALYSIS {item.index} · {item.duration} · {t(item.formatNote)}
            </span>
          </div>
          <h1 className="display-title" style={{ fontSize: 'clamp(2rem, 4.4vw, 3.4rem)' }}>
            {t(item.title)}
          </h1>
        </div>

        {/* Dedicated Full Screening Stage (16:9 or 9:16 Portrait Reel) */}
        <div className="screening-stage" style={{ marginBottom: 38 }}>
          <div
            className={`screening-viewport${item.aspect === 'vertical' ? ' is-vertical' : ''}`}
            style={item.aspect === 'vertical' ? { aspectRatio: 'auto', height: 'min(78vh, 720px)' } : undefined}
          >
            <video
              key={item.videoSrc}
              src={item.videoSrc}
              poster={item.posterSrc}
              controls
              playsInline
              preload="metadata"
            />
          </div>
        </div>

        {/* Other Voiced Analyses */}
        <h2 className="display-title" style={{ fontSize: '1.5rem', marginBottom: 16 }}>
          {lang === 'ar' ? 'تحليلات تكتيكية أخرى بصوت صاحب الدفتر' : 'More Voiced Tactical Analyses'}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 14 }}>
          {TACTICAL_ANALYSES.filter((v) => v.slug !== item.slug).map((other) => (
            <Link
              key={other.slug}
              to={`/tactical-analysis/${other.slug}`}
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid var(--w2-line)',
                background: 'var(--w2-surface)',
                display: 'block',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#000' }}>
                <img src={other.posterSrc} alt={t(other.title)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span
                  className="mono"
                  style={{
                    position: 'absolute',
                    bottom: 8,
                    insetInlineEnd: 8,
                    background: 'rgba(0,0,0,0.85)',
                    color: '#D7FF3F',
                    padding: '3px 8px',
                    borderRadius: 6,
                    fontSize: '0.68rem',
                  }}
                >
                  {other.duration}
                </span>
              </div>
              <div style={{ padding: 14 }}>
                <div className="mono" style={{ fontSize: '0.66rem', color: '#93A0B4' }}>
                  EPISODE {other.index}
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginTop: 4 }}>{t(other.matchLabel)}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};
