'use client';

import { type ReactNode } from 'react';
import { ConverterProvider } from '../../features/converter/presentation/ConverterContext';
import { ConsentProvider } from '../consent/ConsentContext';
import { ThemeProvider } from '../theme/ThemeContext';

// Single composition root for all React context providers.
// Order matters — providers higher in the tree are available
// to all providers below them.
//
// ThemeProvider    — no dependencies
// ConsentProvider  — no dependencies
// ConverterProvider — no dependencies, but must be inside client boundary

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <ConsentProvider>
        <ConverterProvider>
          {children}
        </ConverterProvider>
      </ConsentProvider>
    </ThemeProvider>
  );
}