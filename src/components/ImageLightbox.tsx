import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface LightboxPlate {
  src: string;
  caption: string;
}

interface ImageLightboxProps {
  plate: LightboxPlate | null;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({ plate, onClose }) => {
  useEffect(() => {
    if (!plate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [plate, onClose]);

  if (!plate) return null;

  return (
    <div className="lightbox-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <strong style={{ fontSize: '1.05rem' }}>{plate.caption}</strong>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              borderRadius: 8,
              padding: 7,
            }}
          >
            <X size={18} />
          </button>
        </div>
        <img
          src={plate.src}
          alt={plate.caption}
          style={{ width: '100%', maxHeight: '76vh', objectFit: 'contain', borderRadius: 12, background: '#030508' }}
        />
      </div>
    </div>
  );
};
