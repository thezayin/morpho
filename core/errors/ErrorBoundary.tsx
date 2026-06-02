
'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';
import { strings } from '../strings/en';

interface ErrorBoundaryProps {
  children: ReactNode;
  // Optional custom fallback UI
  fallback?: ReactNode;
  // Optional callback when an error is caught
  onError?: (error: Error, info: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component
  <ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Log to monitoring if provided via callback
    this.props.onError?.(error, info);

    // Log to console in development only
    if (process.env.NODE_ENV === 'development') {
      console.error('[ErrorBoundary]', error, info);
    }
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      // Use custom fallback if provided
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default fallback UI
      return (
        <div
          role="alert"
          style={{
            padding: '32px 24px',
            textAlign: 'center',
            background: 'var(--sf)',
            border: '1px solid var(--br2)',
            borderRadius: 'var(--r3)',
            maxWidth: '480px',
            margin: '48px auto',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              background: 'rgba(220,38,38,0.1)',
              border: '1px solid rgba(220,38,38,0.25)',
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

          <h2
            style={{
              fontFamily: 'var(--fh)',
              fontSize: '18px',
              fontWeight: 700,
              color: 'var(--t1)',
              marginBottom: '8px',
              letterSpacing: '-0.3px',
            }}
          >
            {strings.error.title}
          </h2>

          <p
            style={{
              fontSize: '14px',
              color: 'var(--t2)',
              marginBottom: '24px',
              lineHeight: 1.6,
            }}
          >
            {strings.error.subtitle}
          </p>

          <button
            onClick={this.handleReset}
            className="cvt-btn"
            style={{
              width: 'auto',
              padding: '11px 24px',
              fontSize: '14px',
            }}
          >
            {strings.error.button}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}