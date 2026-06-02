import type { Analytics } from 'firebase/analytics';
import { getAnalytics, logEvent, setUserProperties } from 'firebase/analytics';
import { app } from '../../config/firebase';
import type { AnalyticsEvent, AnalyticsPort } from './AnalyticsPort';

export class FirebaseAnalyticsImpl implements AnalyticsPort {
  private analytics: Analytics;

  constructor() {
    this.analytics = getAnalytics(app);
  }

  trackEvent(event: AnalyticsEvent): void {
    logEvent(this.analytics, event.name, event.params);
  }

  trackError(error: Error, context?: Record<string, string | number | boolean>): void {
    logEvent(this.analytics, 'app_error', {
      error_message: error.message,
      error_name: error.name,
      ...context,
    });
  }

  setUserProperty(key: string, value: string): void {
    setUserProperties(this.analytics, { [key]: value });
  }
}