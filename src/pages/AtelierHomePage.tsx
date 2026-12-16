import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Download,
  ExternalLink,
  Film,
  Maximize2,
  Mic,
  Play,
  BarChart3,
  Users,
  FileText,
} from 'lucide-react';
import {
  BRAND,
  COACH_REPORTS,
  DATA_REPORTS,
  PLAYER_ANALYSES,
  PLAYER_MATCH_GROUPS,
  TACTICAL_ANALYSES,
} from '../data/realPortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { LightboxPlate } from '../components/ImageLightbox';
import { PositionalReferencesSection } from '../components/PositionalReferencesSection';
import { AreasOfSpecializationSection } from '../components/AreasOfSpecializationSection';

interface AtelierHomePageProps {
  onZoomPlate: (plate: LightboxPlate) => void;
}

export const AtelierHomePage: React.FC<AtelierHomePageProps> = ({ onZoomPlate }) => {
  const { lang, isRtl, t } = useLanguage();
  const [expandedWing, setExpandedWing] = useState<number>(0);
  const [activeTacticalSlug, setActiveTacticalSlug] = useState<string>(TACTICAL_ANALYSES[0].slug);
  const [activeDataSlug, setActiveDataSlug] = useState<string>(DATA_REPORTS[0].slug);
  const [activePlayerGroup, setActivePlayerGroup] = useState<string>(PLAYER_MATCH_GROUPS[0].id);

  const screeningVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    document.title = 'Ahmed Mahmoud | Football Analyst — Sahib Aldaftar';
  }, []);

  const activeTactical =
    TACTICAL_ANALYSES.find((v) => v.slug === activeTacticalSlug) ?? TACTICAL_ANALYSES[0];
  const activeData = DATA_REPORTS.find((d) => d.slug === activeDataSlug) ?? DATA_REPORTS[0];
  const activePlayers = PLAYER_ANALYSES.filter((p) => p.matchGroupId === activePlayerGroup);

  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const marqueeItems = [
    'الأهلي 2–1 الزمالك · نهائي دوري الأبطال',
    'ليفربول 0–3 مانشستر سيتي · Premier League',
    'ريال مدريد 4–1 لايبزيج · UCL',
    'تشيلسي 4–3 برايتون · Premier League',
    'الألمنيوم 3–2 سوهاج · دوري ممتاز ب',
    'تحليل سامي قمصان مع الأهلي (4 مباريات)',
    'تحليل خروج برايتون بالكرة · صوت صاحب الدفتر',
    'تحليل باريس × برشلونة · صوت صاحب الدفتر',
    'مرجعيات المراكز · 54 حالة فيديو',
    'iQStats + برنامج صاحب الدفتر',
  ];

  const wings = [
    {
      id: 'coach-reports',
      num: '01',
      cls: 'wing-coach',
      ar: 'تقارير المدرب',
      en: 'COACH REPORTS',
      bg: '/media/coach/ahly-zamalek/videos/media-5-1.jpg',
      count: { ar: '6 تقارير كاملة · 40 مقطع فيديو', en: '6 Full Reports · 40 Match Clips' },
      desc: {
        ar: 'ملفات مباريات احترافية موجّهة للجهاز الفني تجمع بين مشاهد الفيديو والحالات التكتيكية وبيانات iQStats.',
        en: 'Match dossiers engineered for coaching staff combining real match video clips, tactical phases, and iQStats data.',
      },
      ctaBg: '#F3EEE4',
      ctaColor: '#0B221A',
    },
    {
      id: 'tactical-analysis',
      num: '02',
      cls: 'wing-tactical',
      ar: 'التحليلات التكتيكية',
      en: 'TACTICAL ANALYSIS',
      bg: '/media/tactical/psg-vs-barcelona.jpg',
      count: { ar: '7 تحليلات فيديو بصوت المحلل', en: '7 Voiced Video Breakdowns' },
      desc: {
        ar: 'قاعة عرض سينمائية لتحليلاتي التكتيكية بصوتي الحقيقي مع الفيديو والرسومات التوضيحية.',
        en: 'Private screening room for original voiced tactical breakdowns across European and Egyptian fixtures.',
      },
      ctaBg: '#D7FF3F',
      ctaColor: '#080B10',
    },
    {
      id: 'data-reports',
      num: '03',
      cls: 'wing-data',
      ar: 'تقارير البيانات',
      en: 'DATA REPORTS',
      bg: '/media/chelsea-brighton/towers-pressure.png',
      count: { ar: '4 تقارير إحصائية · 64 صفحة PDF', en: '4 Data Reports · 64 PDF Pages' },
      desc: {
        ar: 'بيانات خالصة مستخرجة من iQStats وبرنامج صاحب الدفتر والتاج الفردي بدون حشو نظري.',
        en: 'Pure match telemetry extracted from iQStats, Sahib Aldaftar engine, and individual event tagging.',
      },
      ctaBg: '#00E5A0',
      ctaColor: '#071326',
    },
    {
      id: 'player-analysis',
      num: '04',
      cls: 'wing-players',
      ar: 'تحليل اللاعبين',
      en: 'PLAYER ANALYSIS',
      bg: '/media/coach/real-madrid-leipzig/images/image4.jpeg',
      count: { ar: '15 تقريراً فردياً PDF · 5 لاعبين/مباراة', en: '15 Player Report PDFs · 5 / Match' },
      desc: {
        ar: 'معرض فردي لاختيار خمسة لاعبين من كل مباراة مع بياناتهم الموثقة ومؤشر xG المخصص لكل لاعب.',
        en: 'Collector-style individual player showcase featuring 5 selected players per match with verified metrics & xG slots.',
      },
      ctaBg: '#F05A3E',
      ctaColor: '#FFFFFF',
    },
  ];

  const scrollToWorld = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* ====================================================================
          OPENING STAGE — 4-WING KINETIC EXHIBITION (ZERO GENERIC TEMPLATE)
         ==================================================================== */}
      <section className="exhibition-stage">
        <div className="masthead-strip">
          <div className="wrap masthead-flex">
            <div>
              <h1 className="masthead-big">
                {BRAND.ar}
                <span className="gold-slash">/</span>
                <span className="mono" style={{ fontSize: '0.42em', letterSpacing: '0.2em', color: '#DFB256' }}>
                  {BRAND.moniker}
                </span>
              </h1>
            </div>
            <div className="masthead-meta">
              <span style={{ color: '#F3EEE4', fontWeight: 700 }}>
                {lang === 'ar' ? BRAND.analystAr : BRAND.analystEn}
              </span>
              <span>
                {lang === 'ar'
                  ? '6 تقارير مدرب · 101 فيديو حقيقي · 4 تقارير بيانات · 15 تقريراً فردياً'
                  : '6 Coach Reports · 101 Real Videos · 4 Data PDFs · 15 Player Reports'}
              </span>
            </div>
          </div>
        </div>

        {/* Kinetic Real-Matches Marquee */}
        <div className="marquee-bar" aria-hidden="true">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={`${item}-${i}`}>
                <span className="marquee-dot">◆</span>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* 4 Expanding Architectural Blades */}
        <div className="four-wings">
          {wings.map((w, idx) => (
            <div
              key={w.id}
              className={`wing-blade ${w.cls}${expandedWing === idx ? ' is-expanded' : ''}`}
              onMouseEnter={() => setExpandedWing(idx)}
              onClick={() => scrollToWorld(w.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && scrollToWorld(w.id)}
            >
              <img src={w.bg} alt={w.ar} className="wing-bg-img" />
              <div className="wing-scrim" />

              <div className="wing-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                <span className="wing-index">{w.num}</span>
                <span
                  className="mono wing-badge-count"
                  style={{
                    fontSize: '0.68rem',
                    padding: '5px 11px',
                    borderRadius: 999,
                    background: 'rgba(0,0,0,0.52)',
                    border: '1px solid rgba(255,255,255,0.18)',
                  }}
                >
                  {t(w.count)}
                </span>
              </div>

              <div className="wing-content">
                <div className="wing-en">{w.en}</div>
                <h2 className="wing-title">{lang === 'ar' ? w.ar : w.en}</h2>
                <p className="wing-desc">{t(w.desc)}</p>
                <span
                  className="wing-cta"
                  style={{ background: w.ctaBg, color: w.ctaColor }}
                >
                  <span>{lang === 'ar' ? 'ادخل القسم' : 'Enter Section'}</span>
                  <ArrowIcon size={15} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          WORLD 01 — تقارير المدرب | COACH REPORTS (ALABASTER × EMERALD)
         ==================================================================== */}
      <section id="coach-reports" className="world-coach">
        <div className="wrap">
          <div className="world-head">
            <div>
              <div className="world-tag" style={{ color: '#0D4A34' }}>
                <FileText size={15} />
                <span>01 · COACH REPORTS</span>
              </div>
              <h2 className="world-h2">{lang === 'ar' ? 'تقارير المدرب' : 'Coach Reports'}</h2>
            </div>
            <p style={{ maxWidth: '52ch', margin: 0, color: 'var(--w1-muted)', fontSize: '0.96rem' }}>
              {lang === 'ar'
                ? 'تقارير مباريات كاملة موجّهة للأجهزة الفنية تجمع بين مقاطع الفيديو الحقيقية لكل مرحلة، والشرح التكتيكي، وبيانات iQStats.'
                : 'Full match reports built for coaching staff—combining embedded phase footage, tactical breakdowns, and verified iQStats visuals.'}
            </p>
          </div>

          {/* Featured Report 01: Al Ahly vs Zamalek (Monumental Editorial Spread) */}
          {(() => {
            const lead = COACH_REPORTS[0];
            return (
              <motion.article
                className="coach-feature-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="coach-feature-media">
                  <img src={lead.heroPoster} alt={t(lead.title)} />
                  <div className="coach-score-stamp">{lead.score}</div>
                  <span
                    className="mono"
                    style={{
                      position: 'absolute',
                      top: 18,
                      insetInlineStart: 18,
                      padding: '6px 12px',
                      borderRadius: 999,
                      background: 'rgba(11,34,26,0.88)',
                      color: '#F3EEE4',
                      fontSize: '0.7rem',
                    }}
                  >
                    {lead.videosCount} {lang === 'ar' ? 'فيديوهات مراحل · 35 شريحة' : 'Phase Videos · 35 Slides'}
                  </span>
                </div>

                <div className="coach-feature-body">
                  <div>
                    <div className="mono" style={{ fontSize: '0.72rem', color: '#C28E2C', fontWeight: 700, marginBottom: 8 }}>
                      REPORT {lead.index} · {t(lead.competition)} · {lead.date}
                    </div>
                    <h3 className="display-title" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.55rem)', color: '#0B221A', marginBottom: 12 }}>
                      {t(lead.title)}
                    </h3>
                    <p style={{ color: '#4C6259', fontSize: '0.94rem', margin: '0 0 20px' }}>{t(lead.overview)}</p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                      {lead.headlineStats.map((s) => (
                        <div
                          key={s.label.en}
                          style={{
                            padding: '10px 12px',
                            borderRadius: 12,
                            background: '#F3EEE4',
                            border: '1px solid rgba(11,34,26,0.1)',
                          }}
                        >
                          <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0B221A' }}>
                            {s.value}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: '#4C6259' }}>{t(s.label)}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 12 }}>
                    <Link to={`/coach-reports/${lead.slug}`} className="btn-emerald">
                      <Play size={14} />
                      <span>{lang === 'ar' ? 'افتح ملف المباراة (8 فيديوهات)' : 'Open Coach Dossier (8 Videos)'}</span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })()}

          {/* Remaining 4 Real Coach Reports in 2×2 Architectural Spreads */}
          <div className="coach-grid-4">
            {COACH_REPORTS.slice(1).map((rep) => (
              <article key={rep.slug} className="coach-dossier-tile">
                <div className="coach-tile-media">
                  <img src={rep.heroPoster} alt={t(rep.title)} loading="lazy" />
                  <span
                    className="mono"
                    style={{
                      position: 'absolute',
                      bottom: 12,
                      insetInlineStart: 12,
                      background: '#0B221A',
                      color: '#F3EEE4',
                      border: '1px solid #C28E2C',
                      padding: '5px 11px',
                      borderRadius: 8,
                      fontWeight: 700,
                      fontSize: '0.92rem',
                    }}
                  >
                    {rep.score}
                  </span>
                </div>

                <div className="coach-tile-body">
                  <div>
                    <div className="mono" style={{ fontSize: '0.68rem', color: '#C28E2C', fontWeight: 700 }}>
                      REPORT {rep.index} · {rep.date}
                    </div>
                    <h3 className="display-title" style={{ fontSize: '1.42rem', margin: '6px 0 8px', color: '#0B221A' }}>
                      {t(rep.title)}
                    </h3>
                    <p style={{ margin: '0 0 12px', fontSize: '0.84rem', color: '#4C6259', lineHeight: 1.55 }}>
                      {t(rep.overview)}
                    </p>
                    <div className="mono" style={{ fontSize: '0.72rem', color: '#0D4A34', fontWeight: 700 }}>
                      {rep.videosCount} {lang === 'ar' ? 'فيديوهات مراحل' : 'Phase Videos'} · {rep.slidesCount}{' '}
                      {lang === 'ar' ? 'شريحة' : 'Slides'}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid rgba(11,34,26,0.1)' }}>
                    <Link to={`/coach-reports/${rep.slug}`} className="btn-emerald" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
                      <span>{lang === 'ar' ? 'افتح التقرير' : 'Open Report'}</span>
                      <ArrowIcon size={14} />
                    </Link>
                    <span className="mono" style={{ fontSize: '0.68rem', color: '#4C6259' }}>
                      {rep.formation}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          WORLD 02 — التحليلات التكتيكية | TACTICAL ANALYSIS (SCREENING ROOM)
         ==================================================================== */}
      <section id="tactical-analysis" className="world-tactical">
        <div className="wrap">
          <div className="world-head" style={{ borderBottomColor: 'rgba(215, 255, 63, 0.2)' }}>
            <div>
              <div className="world-tag" style={{ color: '#D7FF3F' }}>
                <Mic size={15} />
                <span>02 · TACTICAL ANALYSIS · VOICE & VIDEO</span>
              </div>
              <h2 className="world-h2">{lang === 'ar' ? 'التحليلات التكتيكية' : 'Tactical Analysis'}</h2>
            </div>
            <p style={{ maxWidth: '52ch', margin: 0, color: 'var(--w2-muted)', fontSize: '0.96rem' }}>
              {lang === 'ar'
                ? 'تحليلات تكتيكية أقدمها بصوتي الحقيقي مع الفيديو والرسومات التوضيحية — اختر أي حلقة للمشاهدة الفورية أو افتح رابطها المستقل للمشاركة.'
                : 'Original voiced tactical video breakdowns by Sahib Aldaftar — select any match from the screening deck or open its standalone shareable screening page.'}
            </p>
          </div>

          <div className="screening-deck">
            {/* Active Cinema Screening Stage */}
            <div className="screening-stage">
              <div className={`screening-viewport${activeTactical.aspect === 'vertical' ? ' is-vertical' : ''}`}>
                <video
                  ref={screeningVideoRef}
                  key={activeTactical.videoSrc}
                  src={activeTactical.videoSrc}
                  poster={activeTactical.posterSrc}
                  controls
                  playsInline
                  preload="metadata"
                />
              </div>

              <div
                style={{
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 16,
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: '#D7FF3F', marginBottom: 4 }}>
                    EPISODE {activeTactical.index} · {activeTactical.duration} · {t(activeTactical.formatNote)}
                  </div>
                  <h3 className="display-title" style={{ fontSize: '1.6rem' }}>
                    {t(activeTactical.title)}
                  </h3>
                </div>

                <Link to={`/tactical-analysis/${activeTactical.slug}`} className="btn-lime">
                  <ExternalLink size={14} />
                  <span>{lang === 'ar' ? 'صفحة العرض المستقلة' : 'Standalone Page'}</span>
                </Link>
              </div>
            </div>

            {/* 5 Voiced Video Playlist Selector */}
            <div className="screening-playlist" role="tablist" aria-label="قائمة التحليلات التكتيكية">
              {TACTICAL_ANALYSES.map((item) => {
                const isActive = item.slug === activeTactical.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`screening-reel-btn${isActive ? ' active' : ''}`}
                    onClick={() => setActiveTacticalSlug(item.slug)}
                  >
                    <div className="reel-thumb">
                      <img src={item.posterSrc} alt={t(item.title)} loading="lazy" />
                      <span
                        className="mono"
                        style={{
                          position: 'absolute',
                          bottom: 5,
                          insetInlineEnd: 5,
                          background: 'rgba(0,0,0,0.82)',
                          color: '#D7FF3F',
                          padding: '2px 6px',
                          borderRadius: 4,
                          fontSize: '0.64rem',
                        }}
                      >
                        {item.duration}
                      </span>
                    </div>
                    <div>
                      <div className="mono" style={{ fontSize: '0.66rem', color: isActive ? '#D7FF3F' : '#93A0B4' }}>
                        {item.index} · {item.aspect === 'vertical' ? '9:16 REEL' : '16:9 HD'}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem', marginTop: 3 }}>
                        {t(item.matchLabel)}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#93A0B4', marginTop: 2 }}>
                        {lang === 'ar' ? 'بصوت صاحب الدفتر' : 'Voiced Breakdown'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          WORLD 03 — تقارير البيانات | DATA REPORTS (TELEMETRY ATLAS)
         ==================================================================== */}
      <section id="data-reports" className="world-data">
        <div className="wrap">
          <div className="world-head" style={{ borderBottomColor: 'rgba(0, 229, 160, 0.22)' }}>
            <div>
              <div className="world-tag" style={{ color: '#00E5A0' }}>
                <BarChart3 size={15} />
                <span>03 · DATA REPORTS · iQStats & SAHIB ALDAFTAR</span>
              </div>
              <h2 className="world-h2">{lang === 'ar' ? 'تقارير البيانات' : 'Data Reports'}</h2>
            </div>
            <p style={{ maxWidth: '52ch', margin: 0, color: 'var(--w3-muted)', fontSize: '0.96rem' }}>
              {lang === 'ar'
                ? 'تقارير بيانات خالصة مستخرجة من iQStats وبرنامج صاحب الدفتر والتاج الفردي — تصفح الأرقام والخرائط أو افتح ملف الـPDF الأصلي كاملًا.'
                : 'Pure statistical match datasets generated via iQStats and Sahib Aldaftar tagging engine — explore verified metrics, spatial maps, and full original PDFs.'}
            </p>
          </div>

          {/* 3 Real Data Report Switcher Cards */}
          <div className="data-selector-tabs" role="tablist" aria-label="تقارير البيانات">
            {DATA_REPORTS.map((dr) => {
              const active = dr.slug === activeData.slug;
              return (
                <button
                  key={dr.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`data-tab-card${active ? ' active' : ''}`}
                  onClick={() => setActiveDataSlug(dr.slug)}
                >
                  <div className="mono" style={{ fontSize: '0.7rem', color: '#00E5A0', marginBottom: 6 }}>
                    DATA {dr.index} · {dr.pagesCount} {lang === 'ar' ? 'صفحة PDF' : 'PDF PAGES'} · {dr.date}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 4 }}>{t(dr.title)}</div>
                  <div style={{ fontSize: '0.8rem', color: '#8EA5C8' }}>{t(dr.sourceEngine)}</div>
                </button>
              );
            })}
          </div>

          {/* Active Data Atlas Board */}
          <div className="data-atlas-board">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 22 }}>
              <div>
                <div className="mono" style={{ fontSize: '0.74rem', color: '#00E5A0' }}>
                  {t(activeData.competition)} · {t(activeData.sourceEngine)}
                </div>
                <h3 className="display-title" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)', marginTop: 4 }}>
                  {t(activeData.match)}
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <Link to={`/data-reports/${activeData.slug}`} className="btn-mint">
                  <ExternalLink size={14} />
                  <span>{lang === 'ar' ? 'فتح صفحة البيانات الكاملة والـPDF' : 'Open Full Data & PDF Viewer'}</span>
                </Link>
                <a href={activeData.pdfSrc} target="_blank" rel="noopener noreferrer" className="share-btn" style={{ borderColor: '#3B82F6', color: '#93C5FD' }}>
                  <Download size={14} />
                  <span>PDF ({activeData.pagesCount}p)</span>
                </a>
              </div>
            </div>

            {/* Verified KPI Strip */}
            <div className="data-kpi-strip">
              {activeData.kpis.map((k) => (
                <div key={k.label.en} className="data-kpi-tile">
                  <div className="big">{k.value}</div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, marginTop: 4 }}>{t(k.label)}</div>
                  {k.sub && (
                    <div className="mono" style={{ fontSize: '0.68rem', color: '#8EA5C8', marginTop: 2 }}>
                      {k.sub}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Player Telemetry Table + Authentic Spatial Plates */}
            <div className="data-table-split">
              <div className="table-scroll-wrap" style={{ borderRadius: 14, border: '1px solid var(--w3-line)', background: 'rgba(5,13,28,0.72)', padding: 14 }}>
                <div className="table-scroll-hint">
                  {lang === 'ar' ? '← اسحب الجدول أفقيًا لعرض جميع الأعمدة' : 'Swipe table horizontally to inspect all columns →'}
                </div>
                <table className="telemetry-table">
                  <thead>
                    <tr>
                      {activeData.tableHeaders.map((h) => (
                        <th key={h.en}>{t(h)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {activeData.playerRows.map((row) => (
                      <tr key={row.player}>
                        <td style={{ fontWeight: 700, color: '#F0F6FF' }}>{row.player}</td>
                        <td className="mono" style={{ color: '#00E5A0' }}>{row.col1}</td>
                        <td className="mono">{row.col2}</td>
                        <td className="mono">{row.col3}</td>
                        <td className="mono">{row.col4}</td>
                        <td className="mono" style={{ color: '#93C5FD' }}>{row.col5}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="data-plates-2col">
                {activeData.visualPlates.slice(0, 4).map((pl) => (
                  <button
                    key={pl.src}
                    type="button"
                    onClick={() => onZoomPlate({ src: pl.src, caption: t(pl.title) })}
                    style={{
                      padding: 0,
                      borderRadius: 14,
                      overflow: 'hidden',
                      border: '1px solid var(--w3-line)',
                      background: '#050C18',
                      textAlign: 'start',
                      color: '#F0F6FF',
                    }}
                  >
                    <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', background: '#030812' }}>
                      <img src={pl.src} alt={t(pl.title)} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ padding: '9px 11px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, fontSize: '0.74rem' }}>
                      <span>{t(pl.title)}</span>
                      <Maximize2 size={12} color="#00E5A0" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          WORLD 04 — تحليل اللاعبين | PLAYER ANALYSIS (5 PLAYERS PER MATCH)
         ==================================================================== */}
      <section id="player-analysis" className="world-players">
        <div className="wrap">
          <div className="world-head" style={{ borderBottomColor: 'rgba(240, 90, 62, 0.28)' }}>
            <div>
              <div className="world-tag" style={{ color: '#F05A3E' }}>
                <Users size={15} />
                <span>04 · PLAYER ANALYSIS · 5 PLAYERS PER MATCH</span>
              </div>
              <h2 className="world-h2">{lang === 'ar' ? 'تحليل اللاعبين' : 'Player Analysis'}</h2>
            </div>

            {/* Match Set Selector (5 Players per Match) */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {PLAYER_MATCH_GROUPS.map((grp) => {
                const active = grp.id === activePlayerGroup;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => setActivePlayerGroup(grp.id)}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 999,
                      border: active ? '1px solid #F05A3E' : '1px solid rgba(246,241,233,0.18)',
                      background: active ? '#F05A3E' : 'rgba(255,255,255,0.05)',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                    }}
                  >
                    {t(grp.label)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="players-five-grid">
            {activePlayers.map((player) => (
              <article
                key={player.slug}
                className="player-collector-card"
                style={{ '--card-accent': player.accent } as React.CSSProperties}
              >
                <span className="player-ghost-num" style={{ color: player.accent }}>
                  {player.number}
                </span>

                <div>
                  <div className="mono" style={{ fontSize: '0.68rem', color: player.accent, fontWeight: 700 }}>
                    #{player.number} · {lang === 'ar' ? player.teamAr : player.teamEn}
                  </div>
                  <h3 className="display-title" style={{ fontSize: '1.5rem', margin: '6px 0 4px' }}>
                    {lang === 'ar' ? player.nameAr : player.nameEn}
                  </h3>
                  <div style={{ fontSize: '0.76rem', color: 'var(--w4-muted)', marginBottom: 14 }}>
                    {t(player.matchLabel)}
                  </div>

                  {/* Verified Individual Report Highlight Pill */}
                  <div
                    className="xg-slot-pill"
                    style={{
                      borderStyle: 'solid',
                      borderColor: `${player.accent}66`,
                      background: `${player.accent}18`,
                    }}
                  >
                    <span style={{ color: player.accent, fontWeight: 700 }}>PROG PASS · PASSES</span>
                    <strong style={{ color: '#F6F1E9' }}>
                      {player.progPass} · {player.passesPct.split(' ')[0]}
                    </strong>
                  </div>

                  <div style={{ marginTop: 14 }}>
                    {player.metrics.slice(0, 4).map((m) => (
                      <div key={m.label.en} className="player-metric-row">
                        <span style={{ color: 'var(--w4-muted)' }}>{t(m.label)}</span>
                        <strong className="mono" style={{ color: '#F6F1E9' }}>
                          {m.value}
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <Link
                    to={`/player-analysis/${player.slug}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      borderRadius: 12,
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.16)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: '#F6F1E9',
                    }}
                  >
                    <span>{lang === 'ar' ? 'التقرير الفردي والخرائط' : 'Full Player Report'}</span>
                    <ArrowIcon size={15} />
                  </Link>
                  <a
                    href={player.reportPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      padding: '7px 12px',
                      borderRadius: 10,
                      border: `1px solid ${player.accent}44`,
                      color: player.accent,
                      fontSize: '0.72rem',
                      fontWeight: 600,
                    }}
                  >
                    <Download size={12} />
                    <span>{lang === 'ar' ? 'تقرير اللاعب PDF' : 'Player PDF'}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div
            style={{
              marginTop: 22,
              padding: '14px 18px',
              borderRadius: 14,
              border: '1px solid rgba(223, 178, 86, 0.35)',
              background: 'rgba(223, 178, 86, 0.07)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: '0.84rem',
              color: '#E5DFD3',
            }}
          >
            <span>
              {lang === 'ar'
                ? 'تم دمج التقارير الفردية الكاملة (خريطة اللمسات + خريطة التمرير + خريطة الضغط + الـ PDF الأصلي) لجميع اللاعبين الخمسة عشر من برنامج صاحب الدفتر.'
                : 'Complete Sahib Aldaftar Individual Player Reports (Touch Grid, Pass Map, Pressure Heatmap & Original PDF) are live for all 15 featured players.'}
            </span>
            <span className="mono" style={{ color: '#DFB256', fontSize: '0.72rem' }}>
              <Film size={12} style={{ display: 'inline', marginInlineEnd: 6 }} />
              15 INDIVIDUAL REPORTS LIVE
            </span>
          </div>
        </div>
      </section>

      {/* ====================================================================
          WORLD 05 — مرجعيات المراكز | POSITIONAL REFERENCES (54 VIDEO CLIPS)
         ==================================================================== */}
      <PositionalReferencesSection />

      {/* ====================================================================
          AREAS OF SPECIALIZATION — 14 PERFORMANCE ANALYSIS DISCIPLINES
         ==================================================================== */}
      <AreasOfSpecializationSection />
    </main>
  );
};
