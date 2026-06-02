'use client';

import { useEffect } from 'react';
import { strings } from '../core/strings/en';
import { Footer } from '../core/ui/Footer';
import { Header } from '../core/ui/Header';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log to console in development only
    if (process.env.NODE_ENV === 'development') {
      console.error('[ErrorPage]', error);
    }
  }, [error]);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--t1)' }}>
      <Header />

      <main
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 'calc(100vh - 200px)',
          padding: '48px 24px',
          textAlign: 'center',
        }}
      >
        {/* Error icon */}
        <div
          style={{
            width: '64px',
            height: '64px',
            background: 'rgba(220,38,38,0.1)',
            border: '1px solid rgba(220,38,38,0.25)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
          }}
          aria-hidden="true"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ef4444"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h1
          style={{
            fontFamily: 'var(--fh)',
            fontSize: 'clamp(24px, 4vw, 36px)',
            fontWeight: 900,
            color: 'var(--t1)',
            letterSpacing: '-0.5px',
            marginBottom: '12px',
          }}
        >
          {strings.error.title}
        </h1>

        <p
          style={{
            fontSize: '15px',
            color: 'var(--t2)',
            marginBottom: '36px',
            maxWidth: '360px',
          }}
        >
          {strings.error.subtitle}
        </p>

        <button
          onClick={reset}
          className="cvt-btn"
          style={{
            width: 'auto',
            padding: '13px 28px',
            fontSize: '14px',
          }}
        >
          {strings.error.button}
        </button>
      </main>

      <Footer />
    </div>
  );
}