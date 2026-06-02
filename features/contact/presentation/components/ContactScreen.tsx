'use client';

import React from 'react';
import { useContact } from '../useContact';

export function ContactScreen() {
  const {
    status,
    name,
    email,
    message,
    errorMessage,
    onNameChanged,
    onEmailChanged,
    onMessageChanged,
    onSubmit,
    onReset,
  } = useContact();

  const isSubmitting = status === 'submitting';

  const inputStyle: React.CSSProperties = {
    background: 'var(--sf2)',
    border: '1px solid var(--br2)',
    borderRadius: 'var(--r1)',
    padding: '11px 14px',
    color: 'var(--t1)',
    fontFamily: 'var(--fb)',
    fontSize: '14px',
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = 'var(--ac)';
    e.target.style.boxShadow = '0 0 0 3px var(--acg)';
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = 'var(--br2)';
    e.target.style.boxShadow = 'none';
  };

  if (status === 'success') {
    return (
      <div
        role="alert"
        style={{
          marginTop: '32px',
          padding: '32px 24px',
          background: 'var(--sf)',
          border: '1px solid var(--br2)',
          borderRadius: 'var(--r3)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '52px',
            height: '52px',
            background: 'var(--okg)',
            border: '1px solid rgba(22,163,74,0.3)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
          }}
          aria-hidden="true"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--ok)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <p
          style={{
            fontFamily: 'var(--fh)',
            fontSize: '18px',
            fontWeight: 700,
            color: 'var(--t1)',
            marginBottom: '8px',
            letterSpacing: '-0.3px',
          }}
        >
          Message sent
        </p>

        <p
          style={{
            fontSize: '14px',
            color: 'var(--t2)',
            marginBottom: '20px',
          }}
        >
          Thanks for reaching out. We will get back to you soon.
        </p>

        <button
          onClick={onReset}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--ac)',
            fontSize: '13.5px',
            cursor: 'pointer',
            fontFamily: 'var(--fb)',
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      {/* Name */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <label htmlFor="contact-name" className="fmt-label" style={{ marginBottom: 0 }}>
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => onNameChanged(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="Your name"
          disabled={isSubmitting}
          required
          aria-required="true"
          style={inputStyle}
        />
      </div>

      {/* Email */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <label htmlFor="contact-email" className="fmt-label" style={{ marginBottom: 0 }}>
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => onEmailChanged(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="your@email.com"
          disabled={isSubmitting}
          required
          aria-required="true"
          style={inputStyle}
        />
      </div>

      {/* Message */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <label htmlFor="contact-message" className="fmt-label" style={{ marginBottom: 0 }}>
          Message
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => onMessageChanged(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="Tell us what is on your mind..."
          rows={5}
          disabled={isSubmitting}
          required
          aria-required="true"
          style={{
            ...inputStyle,
            resize: 'vertical',
            minHeight: '120px',
            lineHeight: 1.6,
          }}
        />
      </div>

      {/* Error banner */}
      {status === 'error' && errorMessage && (
        <div
          role="alert"
          style={{
            padding: '11px 14px',
            background: 'rgba(220,38,38,0.08)',
            border: '1px solid rgba(220,38,38,0.2)',
            borderRadius: 'var(--r1)',
            color: '#ef4444',
            fontSize: '13.5px',
          }}
        >
          {errorMessage}
        </div>
      )}

      {/* Submit button */}
      <button
        onClick={onSubmit}
        disabled={isSubmitting}
        className="cvt-btn"
        style={{ marginTop: '4px' }}
        aria-busy={isSubmitting}
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>
    </div>
  );
}