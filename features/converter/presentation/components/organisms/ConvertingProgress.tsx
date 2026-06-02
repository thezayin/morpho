'use client';

import { strings } from '../../../../../core/strings/en';

export function ConvertingProgress() {
  return (
    <div
      className="conv-state"
      role="status"
      aria-live="polite"
      aria-label={strings.converting.title}
    >
      {/* Animated SVG ring */}
      <div className="prog-wrap" aria-hidden="true">
        <svg width="72" height="72" viewBox="0 0 72 72">
          <circle
            className="p-track"
            cx="36"
            cy="36"
            r="31.5"
          />
          <circle
            className="p-bar"
            cx="36"
            cy="36"
            r="31.5"
            strokeDasharray="197.9"
            strokeDashoffset="60"
          />
        </svg>
        {/* Pulsing center dot */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '10px',
              height: '10px',
              background: 'var(--ac)',
              borderRadius: '50%',
              animation: 'breathe 1.5s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      <h3 className="conv-title">{strings.converting.title}</h3>
      <p className="conv-sub">{strings.converting.subtitle}</p>
    </div>
  );
}