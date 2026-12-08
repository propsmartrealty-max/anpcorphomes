import React, { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ConsentBannerProps {
  onOpenPrivacy: () => void;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const ConsentBanner: React.FC<ConsentBannerProps> = ({ onOpenPrivacy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('anp_consent_v2');
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const handleChoice = (granted: boolean) => {
    const status = granted ? 'granted' : 'denied';
    try {
      localStorage.setItem('anp_consent_v2', status);
    } catch {
      // Ignore
    }
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: status,
        ad_user_data: status,
        ad_personalization: status,
        analytics_storage: status,
      });
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and Privacy Consent"
      style={{
        position: 'fixed',
        bottom: '1rem',
        right: '1rem',
        zIndex: 85,
        maxWidth: '390px',
        backgroundColor: '#FAF6F0',
        border: '1px solid var(--accent-bronze)',
        padding: '1.15rem 1.25rem',
        boxShadow: '0 18px 42px rgba(30, 26, 21, 0.22)',
        color: 'var(--text-alabaster)',
      }}
    >
      <div
        className="font-mono"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.66rem',
          color: 'var(--accent-bronze-light)',
          textTransform: 'uppercase',
          letterSpacing: '0.14em',
          marginBottom: '0.45rem',
        }}
      >
        <ShieldCheck size={13} />
        Privacy &amp; Google Consent
      </div>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-stone)', lineHeight: 1.55, marginBottom: '0.9rem' }}>
        We use essential cookies and privacy-safe analytics to improve your property search. See our{' '}
        <button
          type="button"
          onClick={onOpenPrivacy}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            color: 'var(--accent-bronze-light)',
            textDecoration: 'underline',
            cursor: 'pointer',
            fontSize: 'inherit',
          }}
        >
          Privacy Policy
        </button>
        .
      </p>
      <div style={{ display: 'flex', gap: '0.6rem' }}>
        <button
          type="button"
          onClick={() => handleChoice(false)}
          className="btn-outline-bronze"
          style={{ flex: 1, justifyContent: 'center', padding: '0.5rem 0.75rem', fontSize: '0.68rem' }}
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice(true)}
          className="btn-bronze"
          style={{ flex: 1, justifyContent: 'center', padding: '0.5rem 0.75rem', fontSize: '0.68rem' }}
        >
          Accept All
        </button>
      </div>
    </aside>
  );
};
