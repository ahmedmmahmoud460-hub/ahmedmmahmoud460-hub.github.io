import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Compass, Film, Play, SkipBack, SkipForward } from 'lucide-react';
import { POSITIONAL_REFERENCES } from '../data/realPortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ShareLinkButton } from '../components/ShareLinkButton';

export const PositionalReferenceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, isRtl, t } = useLanguage();
  const category = POSITIONAL_REFERENCES.find((p) => p.slug === slug) ?? POSITIONAL_REFERENCES[0];
  const [clipIndex, setClipIndex] = useState(0);
  const [rate, setRate] = useState(1);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setClipIndex(0);
    setRate(1);
    document.title = `${category.title.ar} — Ahmed Mahmoud | Football Analyst`;
  }, [slug, category]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  }, [rate, clipIndex]);

  const activeClip = category.clips[clipIndex] ?? category.clips[0];
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  const stepFrame = (deltaSeconds: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = Math.max(0, Math.min(v.duration || 0, v.currentTime + deltaSeconds));
  };

  const goPrev = () => setClipIndex((i) => (i > 0 ? i - 1 : category.clips.length - 1));
  const goNext = () => setClipIndex((i) => (i < category.clips.length - 1 ? i + 1 : 0));

  return (
    <main className="world-positions" style={{ minHeight: '100vh', paddingTop: 'calc(var(--nav-h) + 34px)' }}>
      <div className="wrap">
        {/* Top Navigation & Share Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          <Link to="/#positional-references" className="share-btn" style={{ borderColor: 'rgba(223,178,86,0.45)', color: '#F3EEE4' }}>
            <BackIcon size={15} />
            <span>{lang === 'ar' ? 'مرجعيات المراكز' : 'Positional References'}</span>
          </Link>
          <ShareLinkButton path={`/positions/${category.slug}`} />
        </div>

        {/* Position Switcher Tabs */}
        <div className="pos-tabs" style={{ marginBottom: 24 }}>
          {POSITIONAL_REFERENCES.map((cat) => {
            const active = cat.slug === category.slug;
            return (
              <Link
                key={cat.slug}
                to={`/positions/${cat.slug}`}
                className={`pos-tab-btn${active ? ' active' : ''}`}
                style={{ '--pos-accent': cat.accent } as React.CSSProperties}
              >
                <span className="mono pos-tab-code">{cat.code}</span>
                <span className="pos-tab-title">{t(cat.title)}</span>
                <span className="mono pos-tab-count">
                  {cat.clips.length} {lang === 'ar' ? 'حالة' : 'CLIPS'}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Header Info */}
        <header style={{ marginBottom: 24 }}>
          <div className="world-tag" style={{ color: category.accent }}>
            <Compass size={15} />
            <span>POSITIONAL LIBRARY · {category.code}</span>
          </div>
          <h1 className="world-h2" style={{ marginBottom: 10 }}>
            {t(category.title)}
          </h1>
          <p style={{ maxWidth: '68ch', color: '#A5B3C7', margin: 0, fontSize: '0.96rem' }}>
            {t(category.description)}
          </p>
        </header>

        {/* Precision Player Stage */}
        <section className="pos-detail-stage" style={{ '--pos-accent': category.accent } as React.CSSProperties}>
          <div className="pos-video-shell">
            <video
              key={activeClip.videoSrc}
              ref={videoRef}
              src={activeClip.videoSrc}
              poster={activeClip.posterSrc}
              controls
              playsInline
              preload="metadata"
              className="pos-video-el"
            />
          </div>

          <div className="pos-controls-bar">
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                <span className="mono" style={{ color: category.accent, fontSize: '0.74rem', fontWeight: 700 }}>
                  CASE {activeClip.index} / {String(category.clips.length).padStart(2, '0')} · {activeClip.duration}
                </span>
                {activeClip.conceptTag && (
                  <span className="mono pos-concept-pill">{activeClip.conceptTag}</span>
                )}
              </div>
              <h2 className="display-title" style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.65rem)', color: '#F5F2EB', margin: 0 }}>
                {t(activeClip.title)}
              </h2>
            </div>

            <div className="pos-controls-actions">
              <div className="pos-btn-group">
                <button type="button" className="pos-ctrl-btn" onClick={() => stepFrame(-1 / 25)} title="Previous frame">
                  <SkipBack size={14} />
                  <span className="mono">-1f</span>
                </button>
                <button type="button" className="pos-ctrl-btn" onClick={() => stepFrame(1 / 25)} title="Next frame">
                  <span className="mono">+1f</span>
                  <SkipForward size={14} />
                </button>
              </div>

              <div className="pos-btn-group">
                {[0.5, 0.75, 1, 1.25].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`pos-ctrl-btn mono${rate === r ? ' is-on' : ''}`}
                    onClick={() => setRate(r)}
                  >
                    {r}×
                  </button>
                ))}
              </div>

              <div className="pos-btn-group">
                <button type="button" className="pos-ctrl-btn" onClick={goPrev}>
                  <PrevIcon size={15} />
                  <span>{lang === 'ar' ? 'السابق' : 'Prev'}</span>
                </button>
                <button type="button" className="pos-ctrl-btn" onClick={goNext}>
                  <span>{lang === 'ar' ? 'التالي' : 'Next'}</span>
                  <NextIcon size={15} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Full Clip Index Grid */}
        <section style={{ marginTop: 34 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
            <h3 className="display-title" style={{ fontSize: '1.35rem', color: '#F5F2EB', margin: 0 }}>
              {lang === 'ar' ? `جميع حالات ${category.title.ar}` : `All ${category.title.en}`}
            </h3>
            <span className="mono" style={{ fontSize: '0.74rem', color: '#8E9CB2' }}>
              <Film size={13} style={{ display: 'inline', marginInlineEnd: 6 }} />
              {category.clips.length} {lang === 'ar' ? 'مقطع فيديو مرجعي' : 'REFERENCE CLIPS'}
            </span>
          </div>

          <div className="pos-detail-grid">
            {category.clips.map((clip, i) => {
              const active = i === clipIndex;
              return (
                <button
                  key={clip.id}
                  type="button"
                  onClick={() => {
                    setClipIndex(i);
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className={`pos-clip-card${active ? ' active' : ''}`}
                  style={{ '--pos-accent': category.accent } as React.CSSProperties}
                >
                  <div className="pos-clip-thumb">
                    <img src={clip.posterSrc} alt={t(clip.title)} loading="lazy" />
                    <span className="mono pos-clip-dur">{clip.duration}</span>
                    <span className="pos-clip-play-dot" aria-hidden="true">
                      <Play size={13} fill="currentColor" />
                    </span>
                  </div>
                  <div className="pos-clip-meta">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                      <span className="mono" style={{ fontSize: '0.68rem', color: category.accent, fontWeight: 700 }}>
                        #{clip.index}
                      </span>
                      {clip.conceptTag && (
                        <span className="mono pos-mini-tag">{clip.conceptTag}</span>
                      )}
                    </div>
                    <div className="pos-clip-title">{t(clip.title)}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};
