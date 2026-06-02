'use client';

import Link from 'next/link';
import { strings } from '../../strings/en';
import { useConsent } from '../ConsentContext';

export function CookieBanner() {
  const { needsConsent, acceptAll, acceptNecessaryOnly } = useConsent();

  // Do not render until we know consent is needed
  if (!needsConsent) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie consent"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 40px)',
        maxWidth: '560px',
        background: 'var(--sf)',
        border: '1px solid var(--br2)',
        borderRadius: 'var(--r2)',
        padding: '18px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        zIndex: 9999,
        boxShadow: 'var(--shadow)',
      }}
    >
      {/* Message */}
      <p
        style={{
          fontSize: '13.5px',
          color: 'var(--t2)',
          lineHeight: 1.6,
          margin: 0,
        }}
      >
        {strings.cookie.message}{' '}
        <Link
          href="/privacy"
          style={{
            color: 'var(--ac)',
            textDecoration: 'none',
          }}
        >
          {strings.cookie.learnMore}
        </Link>
      </p>

      {/* Action buttons */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <button
          onClick={acceptAll}
          className="cvt-btn"
          style={{
            flex: 1,
            minWidth: '120px',
            padding: '10px 16px',
            fontSize: '13.5px',
            margin: 0,
          }}
          aria-label="Accept all cookies including analytics"
        >
          {strings.cookie.acceptAll}
        </button>

        <button
          onClick={acceptNecessaryOnly}
          style={{
            flex: 1,
            minWidth: '120px',
            padding: '10px 16px',
            fontSize: '13.5px',
            background: 'transparent',
            border: '1px solid var(--br2)',
            borderRadius: 'var(--r1)',
            color: 'var(--t2)',
            cursor: 'pointer',
            fontFamily: 'var(--fb)',
            transition: 'border-color 0.2s, color 0.2s',
          }}
          aria-label="Accept necessary cookies only"
        >
          {strings.cookie.necessaryOnly}
        </button>
      </div>
    </div>
  );
}