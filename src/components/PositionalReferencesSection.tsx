import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpLeft, ArrowUpRight, Compass, Film, Play } from 'lucide-react';
import { POSITIONAL_REFERENCES } from '../data/realPortfolioData';
import { useLanguage } from '../context/LanguageContext';

export const PositionalReferencesSection: React.FC = () => {
  const { lang, isRtl, t } = useLanguage();
  const [activeSlug, setActiveSlug] = useState<string>(POSITIONAL_REFERENCES[0].slug);
  const [activeClipIndex, setActiveClipIndex] = useState<number>(0);

  const activeCategory =
    POSITIONAL_REFERENCES.find((c) => c.slug === activeSlug) ?? POSITIONAL_REFERENCES[0];
  const activeClip = activeCategory.clips[activeClipIndex] ?? activeCategory.clips[0];
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const handleSelectCategory = (slug: string) => {
    setActiveSlug(slug);
    setActiveClipIndex(0);
  };

  return (
    <section id="positional-references" className="world-positions">
      <div className="wrap">
        <div className="world-head" style={{ borderBottomColor: 'rgba(223, 178, 86, 0.25)' }}>
          <div>
            <div className="world-tag" style={{ color: '#DFB256' }}>
              <Compass size={15} />
              <span>05 · POSITIONAL REFERENCES · 54 VIDEO CASES</span>
            </div>
            <h2 className="world-h2">
              {lang === 'ar' ? 'مرجعيات المراكز' : 'Positional References'}
            </h2>
          </div>
          <p style={{ maxWidth: '52ch', margin: 0, color: '#9BA9BF', fontSize: '0.94rem' }}>
            {lang === 'ar'
              ? 'مكتبة مرجعية مصوّرة توضح المهام التكتيكية المطلوبة من كل مركز داخل الملعب (المدافعين، الأظهرة، وخط الوسط) مع حالات القرار الصحيح والخاطئ ووضعية الجسد.'
              : 'Curated positional reference library detailing what each role must execute on the pitch (Center-Backs, Full-Backs, and Midfielders) through 54 annotated video clips.'}
          </p>
        </div>

        {/* 3 Position Selector Tabs */}
        <div className="pos-tabs">
          {POSITIONAL_REFERENCES.map((cat) => {
            const active = cat.slug === activeCategory.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleSelectCategory(cat.slug)}
                className={`pos-tab-btn${active ? ' active' : ''}`}
                style={{ '--pos-accent': cat.accent } as React.CSSProperties}
              >
                <span className="mono pos-tab-code">{cat.code}</span>
                <span className="pos-tab-title">{t(cat.title)}</span>
                <span className="mono pos-tab-count">
                  {cat.clips.length} {lang === 'ar' ? 'حالة فيديو' : 'VIDEO CLIPS'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Screening Deck for Selected Position */}
        <div
          className="pos-home-deck"
          style={{ '--pos-accent': activeCategory.accent } as React.CSSProperties}
        >
          {/* Main Video Frame */}
          <div>
            <div className="pos-video-shell">
              <video
                key={activeClip.videoSrc}
                src={activeClip.videoSrc}
                poster={activeClip.posterSrc}
                controls
                playsInline
                preload="metadata"
                className="pos-video-el"
              />
            </div>

            <div className="pos-deck-caption">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                  <span className="mono" style={{ color: activeCategory.accent, fontSize: '0.72rem', fontWeight: 700 }}>
                    {activeCategory.code} · #{activeClip.index} / {String(activeCategory.clips.length).padStart(2, '0')} · {activeClip.duration}
                  </span>
                  {activeClip.conceptTag && (
                    <span className="mono pos-concept-pill">{activeClip.conceptTag}</span>
                  )}
                </div>
                <h3 className="display-title" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.7rem)', color: '#F5F2EB', margin: '0 0 6px' }}>
                  {t(activeClip.title)}
                </h3>
                <p style={{ margin: 0, color: '#9BA9BF', fontSize: '0.86rem' }}>
                  {t(activeCategory.description)}
                </p>
              </div>

              <Link
                to={`/positions/${activeCategory.slug}`}
                className="pos-open-archive-btn"
                style={{ background: activeCategory.accent, color: '#080B10' }}
              >
                <span>
                  {lang === 'ar'
                    ? `افتح مكتبة ${activeCategory.title.ar} (${activeCategory.clips.length})`
                    : `Open Full Library (${activeCategory.clips.length})`}
                </span>
                <ArrowIcon size={15} />
              </Link>
            </div>
          </div>

          {/* Scrollable Clip Playlist */}
          <aside className="pos-playlist-panel" aria-label={t(activeCategory.title)}>
            <div className="pos-playlist-head">
              <span className="mono" style={{ color: activeCategory.accent, fontSize: '0.72rem', fontWeight: 700 }}>
                <Film size={13} style={{ display: 'inline', marginInlineEnd: 6 }} />
                {t(activeCategory.subtitle)}
              </span>
            </div>

            <div className="pos-playlist-scroll">
              {activeCategory.clips.map((clip, i) => {
                const isSelected = i === activeClipIndex;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => setActiveClipIndex(i)}
                    className={`pos-playlist-item${isSelected ? ' active' : ''}`}
                  >
                    <div className="pos-playlist-thumb">
                      <img src={clip.posterSrc} alt={t(clip.title)} loading="lazy" />
                      <span className="pos-playlist-play">
                        <Play size={10} fill="currentColor" />
                      </span>
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                        <span className="mono" style={{ fontSize: '0.66rem', color: activeCategory.accent, fontWeight: 700 }}>
                          #{clip.index}
                        </span>
                        <span className="mono" style={{ fontSize: '0.65rem', color: '#8A98AE' }}>
                          {clip.duration}
                        </span>
                      </div>
                      <div className="pos-playlist-title">{t(clip.title)}</div>
                      {clip.conceptTag && (
                        <div className="mono pos-playlist-concept">{clip.conceptTag}</div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
