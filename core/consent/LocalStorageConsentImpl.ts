import type { ConsentPort, ConsentState } from './ConsentPort';

const STORAGE_KEY = 'morpho_consent';

export class LocalStorageConsentImpl implements ConsentPort {
  getConsent(): ConsentState | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as ConsentState;
      // Validate shape before returning
      if (
        typeof parsed.analytics === 'boolean' &&
        typeof parsed.ads === 'boolean' &&
        typeof parsed.version === 'number' &&
        typeof parsed.timestamp === 'number'
      ) {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  }

  saveConsent(state: ConsentState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage blocked — not critical
    }
  }

  hasConsented(): boolean {
    return this.getConsent() !== null;
  }

  isConsentCurrent(currentVersion: number): boolean {
    const consent = this.getConsent();
    if (!consent) return false;
    return consent.version >= currentVersion;
  }

  clearConsent(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // localStorage blocked — not critical
    }
  }
}