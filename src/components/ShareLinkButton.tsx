import React, { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ShareLinkButtonProps {
  path?: string;
}

export const ShareLinkButton: React.FC<ShareLinkButtonProps> = ({ path }) => {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = path ? `${window.location.origin}${path}` : window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(lang === 'ar' ? 'انسخ الرابط:' : 'Copy link:', url);
    }
  };

  return (
    <button type="button" className="share-btn" onClick={handleCopy}>
      {copied ? <Check size={14} /> : <Share2 size={14} />}
      <span>
        {copied
          ? lang === 'ar'
            ? 'تم نسخ الرابط'
            : 'Link Copied'
          : lang === 'ar'
            ? 'نسخ رابط مباشر'
            : 'Copy Share Link'}
      </span>
    </button>
  );
};
