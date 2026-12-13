import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowLeftRight,
  BarChart3,
  ClipboardList,
  Compass,
  Crosshair,
  Film,
  Flag,
  GitBranch,
  LayoutGrid,
  Shield,
  Tag,
  UserCheck,
  Zap,
} from 'lucide-react';
import { SPECIALIZATIONS, SpecializationIconKey } from '../data/realPortfolioData';

const ICON_MAP: Record<SpecializationIconKey, React.FC<{ size?: number; strokeWidth?: number }>> = {
  tactical: Compass,
  match: ClipboardList,
  performance: Activity,
  video: Film,
  opposition: Crosshair,
  player: UserCheck,
  buildup: GitBranch,
  pressing: Zap,
  defense: Shield,
  transition: ArrowLeftRight,
  setpiece: Flag,
  data: BarChart3,
  tagging: Tag,
  structure: LayoutGrid,
};

export const AreasOfSpecializationSection: React.FC = () => {
  return (
    <section
      id="specializations"
      className="world-specializations"
      dir="ltr"
      aria-labelledby="specializations-heading"
    >
      <div className="wrap">
        <div className="spec-header">
          <div>
            <div className="world-tag spec-eyebrow">
              <Compass size={14} />
              <span>CORE DISCIPLINES · FOOTBALL PERFORMANCE ANALYSIS</span>
            </div>
            <h2 id="specializations-heading" className="spec-title">
              AREAS OF SPECIALIZATION
            </h2>
          </div>
          <p className="spec-subtitle">
            Fourteen applied analytical disciplines spanning match video, structural tactics, positional evaluation, and event-level football telemetry.
          </p>
        </div>

        <div className="spec-grid">
          {SPECIALIZATIONS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.article
                key={item.id}
                className="spec-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.36, delay: Math.min((idx % 4) * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="spec-card-top">
                  <div className="spec-icon-box" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.75} />
                  </div>
                  <span className="mono spec-card-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="spec-card-title">{item.title}</h3>
                <p className="spec-card-desc">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
