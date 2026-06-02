'use client';

import {
    createContext,
    useCallback,
    useContext,
    useState,
    type ReactNode
} from 'react';

import type { ConsentState } from './ConsentPort';
import { LocalStorageConsentImpl } from './LocalStorageConsentImpl';

// Current consent policy version. Increment this when your
// Privacy Policy changes significantly to force re-consent.
const CURRENT_CONSENT_VERSION = 1;

interface ConsentContextValue {
  // null means not yet determined (SSR or before mount)
  consentState: ConsentState | null;
  hasConsented: boolean;
  needsConsent: boolean;
  acceptAll: () => void;
  acceptNecessaryOnly: () => void;
  resetConsent: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

const consentStore = new LocalStorageConsentImpl();

export function ConsentProvider({ children }: { children: ReactNode }) {
const [consentState, setConsentState] = useState<ConsentState | null>(() =>
  consentStore.getConsent()
);
const [mounted, setMounted] = useState(() => typeof window !== 'undefined');

  const acceptAll = useCallback(() => {
    const state: ConsentState = {
      analytics: true,
      ads: true,
      version: CURRENT_CONSENT_VERSION,
      timestamp: Date.now(),
    };
    consentStore.saveConsent(state);
    setConsentState(state);
  }, []);

  const acceptNecessaryOnly = useCallback(() => {
    const state: ConsentState = {
      analytics: false,
      ads: false,
      version: CURRENT_CONSENT_VERSION,
      timestamp: Date.now(),
    };
    consentStore.saveConsent(state);
    setConsentState(state);
  }, []);

  const resetConsent = useCallback(() => {
    consentStore.clearConsent();
    setConsentState(null);
  }, []);

  const hasConsented = consentState !== null;

  // Show the banner if:
  // 1. We have mounted (client side)
  // 2. User has never consented, OR their consent version is outdated
  const needsConsent =
    mounted &&
    (!hasConsented ||
      !consentStore.isConsentCurrent(CURRENT_CONSENT_VERSION));

  return (
    <ConsentContext.Provider
      value={{
        consentState,
        hasConsented,
        needsConsent,
        acceptAll,
        acceptNecessaryOnly,
        resetConsent,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent(): ConsentContextValue {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error('useConsent must be used within a ConsentProvider');
  }
  return context;
}