import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Download, Maximize2 } from 'lucide-react';
import { DATA_REPORTS } from '../data/realPortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ShareLinkButton } from '../components/ShareLinkButton';
import { LightboxPlate } from '../components/ImageLightbox';

interface Props {
  onZoomPlate: (plate: LightboxPlate) => void;
}

export const DataReportDetailPage: React.FC<Props> = ({ onZoomPlate }) => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, isRtl, t } = useLanguage();
  const report = DATA_REPORTS.find((d) => d.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (report) {
      document.title = `${report.title.ar} — Ahmed Mahmoud | Football Analyst`;
    }
  }, [slug, report]);

  if (!report) {
    return (
      <main className="world-data" style={{ minHeight: '100vh', paddingTop: 130 }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h1 className="world-h2">{lang === 'ar' ? 'تقرير البيانات غير موجود' : 'Data Report Not Found'}</h1>
          <Link to="/" className="btn-mint" style={{ marginTop: 20 }}>
            {lang === 'ar' ? 'العودة للرئيسية' : 'Return Home'}
          </Link>
        </div>
      </main>
    );
  }

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  return (
    <main className="world-data" style={{ minHeight: '100vh', paddingTop: 'calc(var(--nav-h) + 34px)' }}>
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          <Link to="/#data-reports" className="share-btn" style={{ borderColor: 'rgba(0,229,160,0.45)', color: '#00E5A0' }}>
            <BackIcon size={15} />
            <span>{lang === 'ar' ? 'كل تقارير البيانات' : 'All Data Reports'}</span>
          </Link>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a href={report.pdfSrc} download className="btn-mint">
              <Download size={14} />
              <span>{lang === 'ar' ? `تحميل PDF الأصلي (${report.pagesCount} صفحة)` : `Download Original PDF (${report.pagesCount}p)`}</span>
            </a>
            <ShareLinkButton path={`/data-reports/${report.slug}`} />
          </div>
        </div>

        <header style={{ marginBottom: 26 }}>
          <div className="mono" style={{ fontSize: '0.76rem', color: '#00E5A0', marginBottom: 8 }}>
            DATA REPORT {report.index} · {t(report.competition)} · {report.date} · {t(report.sourceEngine)}
          </div>
          <h1 className="display-title" style={{ fontSize: 'clamp(2rem, 4.4vw, 3.4rem)' }}>
            {t(report.match)}
          </h1>
        </header>

        {/* KPI Board */}
        <div className="data-kpi-strip">
          {report.kpis.map((k) => (
            <div key={k.label.en} className="data-kpi-tile">
              <div className="big">{k.value}</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginTop: 4 }}>{t(k.label)}</div>
              {k.sub && (
                <div className="mono" style={{ fontSize: '0.7rem', color: '#8EA5C8', marginTop: 2 }}>
                  {k.sub}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Full Verified Player Stats Table */}
        <div className="data-atlas-board" style={{ marginBottom: 28 }}>
          <h2 className="display-title" style={{ fontSize: '1.5rem', marginBottom: 16 }}>
            {lang === 'ar' ? 'جدول بيانات اللاعبين الموثق من التقرير' : 'Verified Player Telemetry Table'}
          </h2>
          <div style={{ overflowX: 'auto' }}>
            <table className="telemetry-table">
              <thead>
                <tr>
                  {report.tableHeaders.map((h) => (
                    <th key={h.en}>{t(h)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {report.playerRows.map((row) => (
                  <tr key={row.player}>
                    <td style={{ fontWeight: 700 }}>{row.player}</td>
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
        </div>

        {/* Authentic Spatial Plates */}
        {report.visualPlates.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <h2 className="display-title" style={{ fontSize: '1.5rem', marginBottom: 16 }}>
              {lang === 'ar' ? 'الخرائط والرسوم البيانية الموثقة' : 'Verified Spatial & Statistical Plates'}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
              {report.visualPlates.map((pl) => (
                <button
                  key={pl.src}
                  type="button"
                  onClick={() => onZoomPlate({ src: pl.src, caption: t(pl.title) })}
                  style={{
                    padding: 0,
                    borderRadius: 16,
                    overflow: 'hidden',
                    border: '1px solid var(--w3-line)',
                    background: '#050D1C',
                    color: '#F0F6FF',
                    textAlign: 'start',
                  }}
                >
                  <img src={pl.src} alt={t(pl.title)} style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover' }} />
                  <div style={{ padding: '11px 14px', fontSize: '0.82rem', fontWeight: 700, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>{t(pl.title)}</span>
                    <Maximize2 size={14} color="#00E5A0" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Built-in Original PDF Viewer */}
        <div className="data-atlas-board">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <h2 className="display-title" style={{ fontSize: '1.45rem' }}>
              {lang === 'ar' ? `تصفح ملف الـPDF الأصلي كاملًا (${report.pagesCount} صفحة)` : `Original PDF Report Viewer (${report.pagesCount} Pages)`}
            </h2>
            <a href={report.pdfSrc} target="_blank" rel="noopener noreferrer" className="share-btn" style={{ borderColor: '#00E5A0', color: '#00E5A0' }}>
              {lang === 'ar' ? 'فتح في نافذة جديدة' : 'Open in New Tab'}
            </a>
          </div>
          <iframe
            src={report.pdfSrc}
            title={t(report.title)}
            style={{
              width: '100%',
              height: 'min(78vh, 840px)',
              border: '1px solid var(--w3-line)',
              borderRadius: 14,
              background: '#050C18',
            }}
          />
        </div>
      </div>
    </main>
  );
};
