'use client';

import { strings } from '../../../../core/strings/en';

export function CtaBox() {
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      className="cta-section"
      aria-labelledby="cta-heading"
    >
      <div className="wrap">
        <div className="cta-box">
          <h2 id="cta-heading" className="cta-title">
            {strings.cta.title}
            <br />
            <span style={{ color: 'var(--ac)' }}>
              {strings.cta.titleAccent}
            </span>
          </h2>

          <p>{strings.cta.subtitle}</p>

          <button
            onClick={handleClick}
            className="cta-btn"
            aria-label="Scroll to converter and start converting"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            {strings.cta.button}
          </button>
        </div>
      </div>
    </section>
  );
}