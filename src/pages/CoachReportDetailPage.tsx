import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Maximize2,
  SkipBack,
  SkipForward,
  Play,
  Pause,
} from 'lucide-react';
import { COACH_REPORTS } from '../data/realPortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ShareLinkButton } from '../components/ShareLinkButton';
import { LightboxPlate } from '../components/ImageLightbox';

interface Props {
  onZoomPlate: (plate: LightboxPlate) => void;
}

const SPEEDS = [0.5, 0.75, 1, 1.25];

export const CoachReportDetailPage: React.FC<Props> = ({ onZoomPlate }) => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, isRtl, t } = useLanguage();
  const report = COACH_REPORTS.find((r) => r.slug === slug);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [rate, setRate] = useState(1);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPhaseIdx(0);
    if (report) {
      document.title = `${report.title.ar} — Ahmed Mahmoud | Football Analyst`;
    }
  }, [slug, report]);

  if (!report) {
    return (
      <main className="world-coach" style={{ minHeight: '100vh', paddingTop: 130 }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h1 className="world-h2">{lang === 'ar' ? 'التقرير غير موجود' : 'Report Not Found'}</h1>
          <Link to="/" className="btn-emerald" style={{ marginTop: 20 }}>
            {lang === 'ar' ? 'العودة للرئيسية' : 'Return Home'}
          </Link>
        </div>
      </main>
    );
  }

  const activePhase = report.phases[phaseIdx] ?? report.phases[0];
  const currentIdx = COACH_REPORTS.findIndex((r) => r.slug === report.slug);
  const nextReport = COACH_REPORTS[(currentIdx + 1) % COACH_REPORTS.length];
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const stepFrame = (dir: -1 | 1) => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = Math.max(0, Math.min(v.duration || 0, v.currentTime + dir * (1 / 30)));
  };

  const applySpeed = (s: number) => {
    setRate(s);
    if (videoRef.current) videoRef.current.playbackRate = s;
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <main className="world-coach" style={{ minHeight: '100vh', paddingTop: 'calc(var(--nav-h) + 34px)' }}>
      <div className="wrap">
        {/* Breadcrumb + Direct Share */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          <Link to="/#coach-reports" className="btn-emerald-outline">
            <BackIcon size={15} />
            <span>{lang === 'ar' ? 'تقارير المدرب' : 'All Coach Reports'}</span>
          </Link>
          <ShareLinkButton path={`/coach-reports/${report.slug}`} />
        </div>

        {/* Dossier Masthead */}
        <header
          style={{
            background: '#FBF8F2',
            border: '1.5px solid rgba(11,34,26,0.16)',
            borderRadius: 24,
            padding: 'clamp(22px, 3.6vw, 42px)',
            marginBottom: 30,
          }}
        >
          <div className="mono" style={{ fontSize: '0.74rem', color: '#C28E2C', fontWeight: 700, marginBottom: 10 }}>
            COACH REPORT {report.index} · {t(report.competition)} · {report.date}
            {report.formation ? ` · ${report.formation}` : ''}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 18 }}>
            <div>
              <h1 className="display-title" style={{ fontSize: 'clamp(2rem, 4.4vw, 3.5rem)', color: '#0B221A' }}>
                {t(report.title)}
              </h1>
              <p style={{ color: '#4C6259', maxWidth: '68ch', margin: '10px 0 0', fontSize: '0.98rem' }}>
                {t(report.overview)}
              </p>
            </div>
            <div
              className="mono"
              style={{
                background: '#0B221A',
                color: '#F3EEE4',
                border: '1.5px solid #C28E2C',
                padding: '12px 24px',
                borderRadius: 14,
                fontSize: '1.8rem',
                fontWeight: 700,
              }}
            >
              {report.score}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginTop: 22 }}>
            {report.headlineStats.map((s) => (
              <div
                key={s.label.en}
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  background: '#F3EEE4',
                  border: '1px solid rgba(11,34,26,0.1)',
                }}
              >
                <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0B221A' }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#4C6259' }}>{t(s.label)}</div>
              </div>
            ))}
          </div>
        </header>

        {/* Phase Selector Ribbon */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }} role="tablist" aria-label="مراحل المباراة">
          {report.phases.map((ph, idx) => {
            const active = idx === phaseIdx;
            return (
              <button
                key={ph.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setPhaseIdx(idx);
                  setPlaying(false);
                }}
                style={{
                  padding: '9px 15px',
                  borderRadius: 999,
                  border: active ? '1.5px solid #0B221A' : '1px solid rgba(11,34,26,0.2)',
                  background: active ? '#0B221A' : '#FBF8F2',
                  color: active ? '#F3EEE4' : '#0B221A',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                }}
              >
                {t(ph.phaseTitle)}
              </button>
            );
          })}
        </div>

        {/* Phase Cinema Video + Synchronized Coach Notes */}
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 0.7fr)',
            gap: 22,
            alignItems: 'start',
            marginBottom: 34,
          }}
          className="screening-deck"
        >
          <div style={{ borderRadius: 20, overflow: 'hidden', background: '#07140F', border: '1.5px solid #0B221A', boxShadow: '0 22px 54px rgba(11,34,26,0.18)' }}>
            <div style={{ aspectRatio: '16 / 9', background: '#000' }}>
              <video
                ref={videoRef}
                key={activePhase.videoSrc}
                src={activePhase.videoSrc}
                poster={activePhase.posterSrc}
                controls
                playsInline
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>

            {/* Analyst Frame-Step & Speed Bar */}
            <div
              style={{
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                background: '#0B221A',
                color: '#F3EEE4',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button type="button" className="share-btn" onClick={togglePlay}>
                  {playing ? <Pause size={13} /> : <Play size={13} />}
                  <span>{playing ? (lang === 'ar' ? 'إيقاف' : 'Pause') : lang === 'ar' ? 'تشغيل' : 'Play'}</span>
                </button>
                <button type="button" className="share-btn" onClick={() => stepFrame(-1)}>
                  <SkipBack size={13} /> -1f
                </button>
                <button type="button" className="share-btn" onClick={() => stepFrame(1)}>
                  +1f <SkipForward size={13} />
                </button>
              </div>
              <div style={{ display: 'flex', gap: 5 }}>
                {SPEEDS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => applySpeed(s)}
                    className="mono"
                    style={{
                      padding: '4px 9px',
                      borderRadius: 6,
                      border: rate === s ? '1px solid #C28E2C' : '1px solid rgba(255,255,255,0.2)',
                      background: rate === s ? '#C28E2C' : 'transparent',
                      color: rate === s ? '#0B221A' : '#F3EEE4',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                    }}
                  >
                    {s}×
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside
            style={{
              background: '#FBF8F2',
              border: '1.5px solid rgba(11,34,26,0.16)',
              borderRadius: 20,
              padding: 24,
            }}
          >
            <div className="mono" style={{ fontSize: '0.72rem', color: '#C28E2C', fontWeight: 700 }}>
              {activePhase.phaseCode}
            </div>
            <h2 className="display-title" style={{ fontSize: '1.55rem', margin: '6px 0 10px', color: '#0B221A' }}>
              {t(activePhase.phaseTitle)}
            </h2>
            <p style={{ margin: '0 0 16px', fontSize: '0.92rem', color: '#264035' }}>{t(activePhase.summary)}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {activePhase.observations.map((obs) => (
                <div
                  key={obs.ar}
                  style={{
                    display: 'flex',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: '#F3EEE4',
                    fontSize: '0.84rem',
                    color: '#0B221A',
                  }}
                >
                  <CheckCircle2 size={16} color="#0D4A34" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{t(obs)}</span>
                </div>
              ))}
            </div>

            {activePhase.dataImages && activePhase.dataImages.length > 0 && (
              <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10 }}>
                {activePhase.dataImages.map((img) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => onZoomPlate({ src: img.src, caption: t(img.caption) })}
                    style={{
                      padding: 0,
                      borderRadius: 10,
                      overflow: 'hidden',
                      border: '1px solid rgba(11,34,26,0.18)',
                      background: '#0B221A',
                      color: '#F3EEE4',
                      textAlign: 'start',
                    }}
                  >
                    <img src={img.src} alt={t(img.caption)} style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover' }} />
                    <div style={{ padding: '6px 8px', fontSize: '0.7rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>{t(img.caption)}</span>
                      <Maximize2 size={11} />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </aside>
        </section>

        {/* Key Takeaways & Coaching Discussion Points */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, marginBottom: 36 }}>
          <div style={{ background: '#FBF8F2', border: '1.5px solid rgba(11,34,26,0.15)', borderRadius: 20, padding: 24 }}>
            <h3 className="display-title" style={{ fontSize: '1.45rem', marginBottom: 14, color: '#0B221A' }}>
              {lang === 'ar' ? 'الخلاصة التكتيكية الموثقة' : 'Verified Key Takeaways'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {report.keyTakeaways.map((k) => (
                <p key={k.ar} style={{ margin: 0, fontSize: '0.9rem', color: '#264035' }}>
                  • {t(k)}
                </p>
              ))}
            </div>
          </div>

          <div style={{ background: '#0B221A', color: '#F3EEE4', borderRadius: 20, padding: 24 }}>
            <h3 className="display-title" style={{ fontSize: '1.45rem', marginBottom: 14, color: '#DFB256' }}>
              {lang === 'ar' ? 'نقاط للنقاش مع الجهاز الفني' : 'Coaching Staff Discussion Points'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {report.coachingPoints.map((c) => (
                <p key={c.ar} style={{ margin: 0, fontSize: '0.9rem', color: '#DCE5E0' }}>
                  → {t(c)}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Supporting iQStats Gallery */}
        {report.galleryImages.length > 0 && (
          <section style={{ marginBottom: 40 }}>
            <h3 className="display-title" style={{ fontSize: '1.55rem', marginBottom: 16, color: '#0B221A' }}>
              {lang === 'ar' ? 'الخرائط والشبكات الداعمة من التقرير' : 'Supporting Data Maps from Report'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
              {report.galleryImages.map((g) => (
                <button
                  key={g.src}
                  type="button"
                  onClick={() => onZoomPlate({ src: g.src, caption: t(g.caption) })}
                  style={{
                    padding: 0,
                    borderRadius: 14,
                    overflow: 'hidden',
                    border: '1.5px solid rgba(11,34,26,0.16)',
                    background: '#FBF8F2',
                    textAlign: 'start',
                    color: '#0B221A',
                  }}
                >
                  <img src={g.src} alt={t(g.caption)} style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', background: '#0B221A' }} />
                  <div style={{ padding: '10px 12px', fontSize: '0.82rem', fontWeight: 700, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>{t(g.caption)}</span>
                    <Maximize2 size={13} />
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Next Report Navigation */}
        <div style={{ paddingTop: 22, borderTop: '1px solid rgba(11,34,26,0.16)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <Link to="/#coach-reports" className="btn-emerald-outline">
            {lang === 'ar' ? 'جميع تقارير المدرب' : 'All Coach Reports'}
          </Link>
          <Link to={`/coach-reports/${nextReport.slug}`} className="btn-emerald">
            <span>
              {lang === 'ar' ? 'التقرير التالي:' : 'Next Report:'} {t(nextReport.title)}
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
};
