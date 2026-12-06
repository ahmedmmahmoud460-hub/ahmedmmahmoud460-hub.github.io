import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Maximize2 } from 'lucide-react';
import { PLAYER_ANALYSES } from '../data/realPortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ShareLinkButton } from '../components/ShareLinkButton';
import { LightboxPlate } from '../components/ImageLightbox';

interface Props {
  onZoomPlate: (plate: LightboxPlate) => void;
}

export const PlayerAnalysisDetailPage: React.FC<Props> = ({ onZoomPlate }) => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, isRtl, t } = useLanguage();
  const player = PLAYER_ANALYSES.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (player) {
      document.title = `${player.nameAr} — Ahmed Mahmoud | Football Analyst`;
    }
  }, [slug, player]);

  if (!player) {
    return (
      <main className="world-players" style={{ minHeight: '100vh', paddingTop: 130 }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h1 className="world-h2">{lang === 'ar' ? 'بطاقة اللاعب غير موجودة' : 'Player Card Not Found'}</h1>
          <Link to="/" className="share-btn" style={{ marginTop: 20 }}>
            {lang === 'ar' ? 'العودة للرئيسية' : 'Return Home'}
          </Link>
        </div>
      </main>
    );
  }

  const sameMatchPlayers = PLAYER_ANALYSES.filter(
    (p) => p.matchGroupId === player.matchGroupId && p.slug !== player.slug,
  );
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  return (
    <main className="world-players" style={{ minHeight: '100vh', paddingTop: 'calc(var(--nav-h) + 34px)' }}>
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 26 }}>
          <Link to="/#player-analysis" className="share-btn" style={{ borderColor: 'rgba(240,90,62,0.5)', color: '#F6F1E9' }}>
            <BackIcon size={15} />
            <span>{lang === 'ar' ? 'معرض تحليل اللاعبين' : 'Player Analysis Gallery'}</span>
          </Link>
          <ShareLinkButton path={`/player-analysis/${player.slug}`} />
        </div>

        {/* Monumental Player Spotlight Card */}
        <section
          style={{
            position: 'relative',
            borderRadius: 26,
            border: `1.5px solid ${player.accent}`,
            background: 'linear-gradient(145deg, #221a31 0%, #120e1b 100%)',
            padding: 'clamp(24px, 4vw, 46px)',
            overflow: 'hidden',
            marginBottom: 34,
          }}
        >
          <span
            className="mono"
            style={{
              position: 'absolute',
              top: -20,
              insetInlineEnd: 24,
              fontSize: 'clamp(7rem, 15vw, 13rem)',
              fontWeight: 800,
              color: player.accent,
              opacity: 0.1,
              lineHeight: 1,
              pointerEvents: 'none',
            }}
          >
            {player.number}
          </span>

          <div style={{ position: 'relative', zIndex: 2 }}>
            <div className="mono" style={{ fontSize: '0.78rem', color: player.accent, fontWeight: 700, marginBottom: 8 }}>
              #{player.number} · {lang === 'ar' ? player.teamAr : player.teamEn} · {t(player.matchLabel)} · {player.matchDate}
            </div>
            <h1 className="display-title" style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', marginBottom: 8 }}>
              {lang === 'ar' ? player.nameAr : player.nameEn}
            </h1>
            <div style={{ fontSize: '0.9rem', color: 'var(--w4-muted)', marginBottom: 24 }}>
              {t(player.competition)} · {t(player.sourceEngine)}
            </div>

            {/* Dedicated xG Value Box */}
            <div
              className="xg-slot-pill"
              style={{ maxWidth: 380, padding: '14px 18px', fontSize: '0.9rem', marginBottom: 26 }}
            >
              <span style={{ color: '#F05A3E', fontWeight: 800 }}>xG VALUE</span>
              <strong style={{ color: '#F6F1E9' }}>
                {player.xgValue ?? (lang === 'ar' ? 'بانتظار إدراج قيمة xG من المحلل' : 'Awaiting Analyst xG Input')}
              </strong>
            </div>

            {/* Verified Player Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: 14 }}>
              {player.metrics.map((m) => (
                <div
                  key={m.label.en}
                  style={{
                    padding: '16px 18px',
                    borderRadius: 16,
                    background: 'rgba(10, 7, 16, 0.72)',
                    border: '1px solid rgba(246,241,233,0.12)',
                  }}
                >
                  <div className="mono" style={{ fontSize: '1.3rem', fontWeight: 700, color: player.accent }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--w4-muted)', marginTop: 4 }}>{t(m.label)}</div>
                </div>
              ))}
            </div>

            {/* Linked Match Reports */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
              <Link to={`/coach-reports/${player.relatedCoachSlug}`} className="share-btn" style={{ borderColor: '#DFB256', color: '#DFB256' }}>
                <ExternalLink size={14} />
                <span>{lang === 'ar' ? 'فتح تقرير المدرب للمباراة' : 'Open Match Coach Report'}</span>
              </Link>
              <Link to={`/data-reports/${player.relatedReportSlug}`} className="share-btn" style={{ borderColor: '#00E5A0', color: '#00E5A0' }}>
                <ExternalLink size={14} />
                <span>{lang === 'ar' ? 'فتح تقرير البيانات الكامل' : 'Open Full Match Data Report'}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Supporting Visual Plate */}
        {player.visualPlate && (
          <section style={{ marginBottom: 36 }}>
            <button
              type="button"
              onClick={() => onZoomPlate({ src: player.visualPlate!, caption: `${player.nameAr} — ${t(player.matchLabel)}` })}
              style={{
                width: '100%',
                padding: 16,
                borderRadius: 20,
                border: '1px solid var(--w4-line)',
                background: '#1B1527',
                color: '#F6F1E9',
                textAlign: 'start',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <strong>{lang === 'ar' ? 'الخريطة الداعمة من تقرير المباراة' : 'Supporting Match Data Plate'}</strong>
                <Maximize2 size={15} color={player.accent} />
              </div>
              <img
                src={player.visualPlate}
                alt={player.nameAr}
                style={{ width: '100%', maxHeight: 420, objectFit: 'contain', borderRadius: 12, background: '#09070E' }}
              />
            </button>
          </section>
        )}

        {/* Other 4 Selected Players from the Same Match */}
        <h2 className="display-title" style={{ fontSize: '1.5rem', marginBottom: 16 }}>
          {lang === 'ar' ? `باقي اللاعبين الأربعة المختارين من ${t(player.matchLabel)}` : `Other 4 Selected Players — ${t(player.matchLabel)}`}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
          {sameMatchPlayers.map((p) => (
            <Link
              key={p.slug}
              to={`/player-analysis/${p.slug}`}
              className="player-collector-card"
              style={{ '--card-accent': p.accent } as React.CSSProperties}
            >
              <div>
                <div className="mono" style={{ fontSize: '0.7rem', color: p.accent }}>
                  #{p.number} · {lang === 'ar' ? p.teamAr : p.teamEn}
                </div>
                <div className="display-title" style={{ fontSize: '1.35rem', marginTop: 6 }}>
                  {lang === 'ar' ? p.nameAr : p.nameEn}
                </div>
              </div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--w4-muted)' }}>
                {p.metrics[0]?.value}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};
