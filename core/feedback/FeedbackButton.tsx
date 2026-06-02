'use client';

import { useState } from 'react';

// Feedback form URL — replace with your Tally or Formspree URL
// when you have one set up. Until then the button opens a mailto.
const FEEDBACK_URL = 'mailto:feedback@morpho.app?subject=Morpho%20Feedback';

export function FeedbackButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={FEEDBACK_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Send feedback about Morpho"
      title="Send feedback"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        padding: isHovered ? '9px 14px' : '9px 10px',
        background: 'var(--sf)',
        border: '1px solid var(--br2)',
        borderRadius: '100px',
        color: 'var(--t2)',
        fontSize: '12.5px',
        fontFamily: 'var(--fb)',
        fontWeight: 500,
        textDecoration: 'none',
        zIndex: 900,
        transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>

      <span
        style={{
          maxWidth: isHovered ? '80px' : '0px',
          overflow: 'hidden',
          transition: 'max-width 0.25s cubic-bezier(0.34,1.56,0.64,1)',
          display: 'inline-block',
        }}
        aria-hidden={!isHovered}
      >
        Feedback
      </span>
    </a>
  );
}