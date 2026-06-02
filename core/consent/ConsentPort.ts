export interface ConsentState {
  analytics: boolean;
  ads: boolean;
  version: number;
  timestamp: number;
}

export interface ConsentPort {
  // Returns the current saved consent state, or null if not yet given
  getConsent(): ConsentState | null;

  // Saves a new consent state
  saveConsent(state: ConsentState): void;

  // Returns true if the user has already made a consent choice
  hasConsented(): boolean;

  // Returns true if the saved consent version matches the current version
  isConsentCurrent(currentVersion: number): boolean;

  // Clears all saved consent data
  clearConsent(): void;
}