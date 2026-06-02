'use client';

import { type ReactNode } from 'react';
import { ErrorBoundary } from './ErrorBoundary';

interface ConversionErrorBoundaryProps {
  children: ReactNode;
}

// Specialized error boundary scoped to the converter feature.
// Wraps only the ConverterScreen so an unexpected crash in the
// converter does not take down the entire page including the
// landing content and navigation.
export function ConversionErrorBoundary({
  children,
}: ConversionErrorBoundaryProps) {
  return (
    <ErrorBoundary
      fallback={
        <div
          role="alert"
          style={{
            padding: '28px',
            textAlign: 'center',
            background: 'var(--sf)',
            border: '1px solid var(--br2)',
            borderRadius: 'var(--r3)',
            maxWidth: '540px',
            margin: '0 auto',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--fh)',
              fontSize: '16px',
              fontWeight: 700,
              color: 'var(--t1)',
              marginBottom: '8px',
            }}
          >
            The converter encountered an error
          </p>
          <p
            style={{
              fontSize: '13.5px',
              color: 'var(--t2)',
              marginBottom: '20px',
            }}
          >
            Please refresh the page to try again. Your files were never
            uploaded anywhere.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="cvt-btn"
            style={{
              width: 'auto',
              padding: '11px 24px',
              fontSize: '14px',
            }}
          >
            Refresh page
          </button>
        </div>
      }
    >
      {children}
    </ErrorBoundary>
  );
}