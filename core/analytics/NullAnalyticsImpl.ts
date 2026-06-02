import type { AnalyticsEvent, AnalyticsPort } from './AnalyticsPort';

// Used in tests and during SSR where Firebase is not available.
// Implements the full interface but does nothing.
export class NullAnalyticsImpl implements AnalyticsPort {
  trackEvent(_event: AnalyticsEvent): void {
    // intentional no-op
  }

  trackError(_error: Error, _context?: Record<string, string | number | boolean>): void {
    // intentional no-op
  }

  setUserProperty(_key: string, _value: string): void {
    // intesntional no-op
  }
}